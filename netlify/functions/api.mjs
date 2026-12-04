import { requireFirebaseAuth } from "../../app/server/auth.ts";
import {
  getConfiguredApiKey,
  runAiAudioTranscribe,
  runAiCaseTriage,
  runAiCounterTranslate,
  runAiDocumentScan,
  runAiTts,
  runLawAskAi,
} from "../../app/server/ai.ts";

const rateBuckets = new Map();
const RATE_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_MINUTE = 25;

function json(statusCode, payload) {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
    },
    body: JSON.stringify(payload),
  };
}

function parseBody(event) {
  if (!event.body) return {};
  const raw = event.isBase64Encoded
    ? Buffer.from(event.body, "base64").toString("utf8")
    : event.body;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function routePath(event) {
  const raw = event.path || new URL(event.rawUrl).pathname;
  const prefix = "/.netlify/functions/api";
  if (raw.startsWith(prefix)) {
    const rest = raw.slice(prefix.length);
    return rest.startsWith("/api/") ? rest : `/api${rest || "/"}`;
  }
  return raw.startsWith("/api/") ? raw : `/api${raw.startsWith("/") ? raw : `/${raw}`}`;
}

async function authenticate(event) {
  const headers = event.headers || {};
  const authorization = headers.authorization || headers.Authorization || "";
  const req = {
    headers: { authorization },
    ip: headers["x-nf-client-connection-ip"] || headers["x-forwarded-for"] || "netlify",
    firebaseUser: undefined,
  };
  let authStatus = 401;
  let authBody = { error: "Gmail Sign-In required to access this service." };
  let allowed = false;
  const res = {
    status(code) {
      authStatus = code;
      return this;
    },
    json(body) {
      authBody = body;
      return this;
    },
  };
  await requireFirebaseAuth(req, res, () => {
    allowed = true;
  });
  return allowed ? { req } : { response: json(authStatus, authBody) };
}

function checkRateLimit(uid) {
  const now = Date.now();
  const cutoff = now - RATE_WINDOW_MS;
  const recent = (rateBuckets.get(uid) || []).filter((timestamp) => timestamp > cutoff);
  if (recent.length >= MAX_REQUESTS_PER_MINUTE) return false;
  recent.push(now);
  rateBuckets.set(uid, recent);
  if (rateBuckets.size > 5000) {
    for (const [key, timestamps] of rateBuckets.entries()) {
      if (timestamps.every((timestamp) => timestamp <= cutoff)) rateBuckets.delete(key);
    }
  }
  return true;
}

function routeError(error, fallback) {
  const status = typeof error?.statusCode === "number" ? error.statusCode : 502;
  const message = error instanceof Error && error.message ? error.message : fallback;
  return json(status, { error: message });
}

export const handler = async (event) => {
  const method = (event.httpMethod || "GET").toUpperCase();
  const path = routePath(event);
  const body = method === "GET" ? {} : parseBody(event);

  if (method !== "GET" && body === null) {
    return json(400, { error: "တောင်းဆိုမှုဒေတာသည် JSON ပုံစံမမှန်ပါ။" });
  }

  const auth = await authenticate(event);
  if (auth.response) return auth.response;
  const uid = auth.req.firebaseUser?.uid || "unknown";

  if (method === "GET" && path === "/api/ai/status") {
    return json(200, { configured: Boolean(getConfiguredApiKey()), authRequired: true });
  }

  if (!checkRateLimit(uid)) {
    return json(429, {
      error: "AI တောင်းဆိုမှု အကြိမ်ရေ များပြားနေပါသဖြင့် ၁ မိနစ်ခန့် စောင့်ဆိုင်းပြီး ထပ်မံကြိုးစားပါ။",
    });
  }

  if (method === "POST" && path === "/api/ai/triage") {
    const { caseDescription, officeContext, preferredServiceId, language } = body || {};
    if (typeof caseDescription !== "string" || caseDescription.trim().length < 5) {
      return json(400, { error: "စိစစ်လိုသော အမှုအခြေအနေ (သို့မဟုတ် မေးခွန်း) ကို အနည်းဆုံး စာလုံး ၅ လုံး ထည့်သွင်းပါ။" });
    }
    try {
      const result = await runAiCaseTriage({
        caseDescription,
        officeContext: typeof officeContext === "string" ? officeContext.slice(0, 120) : undefined,
        preferredServiceId: typeof preferredServiceId === "string" ? preferredServiceId.slice(0, 30) : undefined,
        language: typeof language === "string" ? language : "my",
      });
      return json(200, { result });
    } catch (error) {
      return routeError(error, "AI အမှုစိစစ်ခြင်း မအောင်မြင်ပါ။ ထပ်မံကြိုးစားပါ။");
    }
  }

  if (method === "POST" && path === "/api/ai/scan-document") {
    const { imageBase64, mimeType, serviceHint, staffQuestion } = body || {};
    if (typeof imageBase64 !== "string" || typeof mimeType !== "string") {
      return json(400, { error: "စာရွက်စာတမ်း ပုံဖိုင် လိုအပ်ပါသည်။" });
    }
    try {
      const result = await runAiDocumentScan({
        imageBase64,
        mimeType,
        serviceHint: typeof serviceHint === "string" ? serviceHint.slice(0, 100) : undefined,
        staffQuestion: typeof staffQuestion === "string" ? staffQuestion.slice(0, 500) : undefined,
      });
      return json(200, { result });
    } catch (error) {
      return routeError(error, "စာရွက်စာတမ်း ဓာတ်ပုံစစ်ဆေးခြင်း မအောင်မြင်ပါ။");
    }
  }

  if (method === "POST" && path === "/api/ai/translate-counter") {
    const { phrase, targetLanguage, counterContext } = body || {};
    if (typeof phrase !== "string" || !phrase.trim()) {
      return json(400, { error: "ဘာသာပြန်လိုသော စကားစု ထည့်သွင်းပါ။" });
    }
    try {
      const result = await runAiCounterTranslate({
        phrase,
        targetLanguage: typeof targetLanguage === "string" ? targetLanguage.slice(0, 40) : "English",
        counterContext: typeof counterContext === "string" ? counterContext.slice(0, 120) : undefined,
      });
      return json(200, { result });
    } catch (error) {
      return routeError(error, "ကောင်တာ ဘာသာပြန်ခြင်း မအောင်မြင်ပါ။");
    }
  }

  if (method === "POST" && path === "/api/ai/transcribe") {
    const { audioBase64, mimeType } = body || {};
    if (typeof audioBase64 !== "string" || typeof mimeType !== "string") {
      return json(400, { error: "အသံဖိုင် ဒေတာ လိုအပ်ပါသည်။" });
    }
    try {
      return json(200, await runAiAudioTranscribe({ audioBase64, mimeType }));
    } catch (error) {
      return routeError(error, "အသံမှ စာသားပြောင်းလဲခြင်း မအောင်မြင်ပါ။");
    }
  }

  if (method === "POST" && path === "/api/ai/tts") {
    const { text, languageHint } = body || {};
    if (typeof text !== "string" || !text.trim()) {
      return json(400, { error: "အသံဖတ်ရန် စာသား လိုအပ်ပါသည်။" });
    }
    try {
      return json(200, await runAiTts({
        text,
        languageHint: typeof languageHint === "string" ? languageHint : "my",
      }));
    } catch (error) {
      return routeError(error, "အသံထုတ်လုပ်မှု မအောင်မြင်ပါ။");
    }
  }

  if (method === "POST" && path === "/api/ask-law") {
    const { question, contextItems } = body || {};
    if (typeof question !== "string" || !question.trim()) {
      return json(400, { error: "Question required." });
    }
    if (!getConfiguredApiKey()) return json(200, { mode: "local", answer: null });
    try {
      const safeContext = Array.isArray(contextItems)
        ? contextItems.slice(0, 5).map((item) => String(item).slice(0, 1200)).join("\n")
        : "";
      const answer = await runLawAskAi({ question, contextText: safeContext });
      return json(200, { mode: "ai", answer });
    } catch {
      return json(200, { mode: "local", answer: null });
    }
  }

  return json(404, { error: "API route not found." });
};
