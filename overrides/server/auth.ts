import type express from 'express';
import {
  cert,
  getApps,
  initializeApp,
  type App,
  type ServiceAccount,
} from 'firebase-admin/app';
import { getAuth, type DecodedIdToken } from 'firebase-admin/auth';

export interface AuthenticatedRequest extends express.Request {
  firebaseUser?: DecodedIdToken;
}

let cachedAdminApp: App | null = null;
let adminInitAttempted = false;

function getFirebaseProjectId(): string | null {
  const id = process.env.FIREBASE_PROJECT_ID?.trim();
  return id || null;
}

function getFirebaseAdminApp(): App | null {
  if (cachedAdminApp) return cachedAdminApp;
  if (adminInitAttempted) return null;
  adminInitAttempted = true;

  const projectId = getFirebaseProjectId();
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON?.trim();
  if (!projectId || !raw) return null;

  try {
    const parsed = JSON.parse(raw) as {
      project_id?: string;
      client_email?: string;
      private_key?: string;
    };
    if (
      parsed.project_id !== projectId ||
      typeof parsed.client_email !== 'string' ||
      typeof parsed.private_key !== 'string'
    ) {
      return null;
    }

    const serviceAccount: ServiceAccount = {
      projectId: parsed.project_id,
      clientEmail: parsed.client_email,
      privateKey: parsed.private_key,
    };
    const existing = getApps().find((app) => app.name === '[DEFAULT]');
    cachedAdminApp = existing ?? initializeApp({
      credential: cert(serviceAccount),
      projectId,
    });
    return cachedAdminApp;
  } catch {
    return null;
  }
}

function getAllowedStaffEmailSet(): Set<string> | null {
  const raw = process.env.ALLOWED_STAFF_EMAILS?.trim();
  if (!raw) return null;
  const list = raw
    .split(',')
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
  if (list.length === 0) return null;
  return new Set(list);
}

export async function requireFirebaseAuth(
  req: AuthenticatedRequest,
  res: express.Response,
  next: express.NextFunction
): Promise<void> {
  const adminApp = getFirebaseAdminApp();
  if (!adminApp) {
    res.status(503).json({
      error: 'Server Firebase credentials are not configured. Set FIREBASE_PROJECT_ID and FIREBASE_SERVICE_ACCOUNT_JSON in the hosting environment.',
    });
    return;
  }

  const authorization = req.headers.authorization;
  if (!authorization || !authorization.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Gmail Sign-In required to access this service.' });
    return;
  }

  const token = authorization.slice('Bearer '.length).trim();
  if (!token) {
    res.status(401).json({ error: 'Missing authentication token.' });
    return;
  }

  try {
    const decoded = await getAuth(adminApp).verifyIdToken(token);
    if (!decoded.email_verified) {
      res.status(403).json({ error: 'Verified Google email is required.' });
      return;
    }

    const allowlist = getAllowedStaffEmailSet();
    if (!allowlist) {
      res.status(503).json({
        error: 'Staff access is not configured. Set ALLOWED_STAFF_EMAILS before enabling API access.',
      });
      return;
    }

    const userEmail = (decoded.email || '').trim().toLowerCase();
    if (!userEmail || !allowlist.has(userEmail)) {
      res.status(403).json({
        error: 'သင့် Gmail အကောင့်သည် ခွင့်ပြုဝန်ထမ်းစာရင်း (ALLOWED_STAFF_EMAILS) ထဲတွင် မပါဝင်ပါ။',
      });
      return;
    }

    req.firebaseUser = decoded;
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired sign-in session. Please sign in again.' });
  }
}
