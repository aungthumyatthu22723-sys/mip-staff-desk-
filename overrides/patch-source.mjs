import fs from 'node:fs';
import path from 'node:path';

const appRoot = path.resolve(process.argv[2] || 'app');
const replacements = [
  ['src/components/LawsTab.tsx', [
    ['တရားဝင် ဥပဒေနှင့် ရင်းမြစ် (၂၁) ခု (${filteredSources.length})', 'ဥပဒေစာတမ်းနှင့် ကိုးကားရင်းမြစ် (${filteredSources.length})'],
    ['21 Official Legal & Notice Sources (${filteredSources.length})', 'Legal Texts & Reference Sources (${filteredSources.length})'],
  ]],
  ['src/components/KnowledgeTab.tsx', [
    ['မြန်မာ လဝက ဝန်ထမ်း ရာထူးအဆင့်ဆင့်', 'HR အတည်ပြု ရာထူးအမည်များ'],
    ['Official Myanmar MIP Rank Hierarchy', 'HR-Confirmed MIP Post Titles'],
    ['Object.keys(FUNCTIONAL_ROLES).map((rId) => {', '(Object.keys(FUNCTIONAL_ROLES) as FunctionalRoleId[]).map((rId) => {'],
    ['လူဝင်မှုကြီးကြပ်ရေးနှင့် ပြည်သူ့အင်အားဝန်ကြီးဌာန၏ တရားဝင် အမှုထမ်း (၄) ဆင့်နှင့် အရာထမ်း (၆) ဆင့် ရာထူးအခေါ်အဝေါ်များ ဖြစ်ပါသည်။', 'တရားဝင် ရာထူးအမည်များကို HR အတည်ပြု ခန့်အပ်စာနှင့် ဝန်ထမ်းမှတ်တမ်းအတိုင်းသာ ထည့်သွင်းပါ။ ဤအက်ပ်တွင် အတည်ပြုထားသော ရာထူးအဆင့်စာရင်း မပါဝင်ပါ။'],
    ['Authentic Non-Gazetted (Staff) and Gazetted (Officer) civil service ranks of the Ministry of Immigration & Population.', 'Enter the exact post title from the HR-confirmed appointment record; this app does not publish an official rank list.'],
    ['၀၃။ လူဝင်မှုကြီးကြပ်ရေးနှင့် ပြည်သူ့အင်အားဝန်ကြီးဌာန — ဦးစီးဌာန (၄) ခု', '၀၃။ လုပ်ငန်းဆိုင်ရာ အဓိကကဏ္ဍ (၄) ခု'],
    ['03. The Four Core Departments of the Ministry', '03. Four Core Service Areas'],
    ['၀၄။ ဝန်ကြီးဌာန သမိုင်းမှတ်တမ်း (၁၉၄၁ – ၂၀၂၆) နှင့် တရားဝင် ဝက်ဘ်ဆိုက်များ', '၀၄။ အဓိက ဥပဒေနှင့် ဝန်ဆောင်မှု သမိုင်းမှတ်တမ်း (၁၉၄၇ – ၂၀၂၆) နှင့် ကိုးကားဝက်ဘ်ဆိုက်များ'],
    ['04. Ministry Historical Timeline (1941–2026) & Official Portals', '04. Key Legal & Service Timeline (1947–2026) & Reference Portals'],
    ['ဝန်ကြီးဌာန သမိုင်းမှတ်တမ်း (၁၉၄၁ – ၂၀၂၆)', 'အဓိက ဥပဒေနှင့် ဝန်ဆောင်မှု သမိုင်းမှတ်တမ်း (၁၉၄၇ – ၂၀၂၆)'],
    ['Ministry Historical Timeline (1941–2026)', 'Key Legal & Service Timeline (1947–2026)'],
  ]],
  ['src/components/LearningHubTab.tsx', [
    ['ဒုတိယ ဦးစီးမှူး / ဦးစီးအရာရှိ (အဆင့်မြင့် ဥပဒေစိစစ်ရေးအဆင့်)', 'အဆင့်မြင့် လေ့လာသူ (ဥပဒေနှင့် လုပ်ငန်းကျွမ်းကျင်မှု)'],
    ['Deputy Staff Officer / Staff Officer (Mastery)', 'Advanced Learner'],
    ['လက်ထောက် လဝကမှူး (ကျွမ်းကျင် စိစစ်ရေးအဆင့်)', 'အလယ်အလတ် လေ့လာသူ (ကျွမ်းကျင်မှု)'],
    ['Assistant Immigration Officer (Proficient)', 'Intermediate Learner'],
    ['ဒုတိယ လဝကမှူး (အခြေခံ စိစစ်ရေးအဆင့်)', 'အခြေခံ လေ့လာသူ'],
    ['Deputy Immigration Officer (Foundation)', 'Foundation Learner'],
  ]],
  ['src/services/firestoreData.ts', [
    ['const allowlistEnabled = Boolean(cfgSnap.exists() && cfgSnap.data()?.allowlistEnabled === true);', 'const allowlistEnabled = !cfgSnap.exists() || cfgSnap.data()?.allowlistEnabled === true;'],
    ['allowlistEnabled: Boolean(snap.exists() && snap.data()?.allowlistEnabled === true),', 'allowlistEnabled: !snap.exists() || snap.data()?.allowlistEnabled === true,'],
  ]],
  ['server/ai.ts', [
    ["  const key = process.env.GEMINI_API_KEY?.trim();", "  if (process.env.ENABLE_GEMINI_AI !== 'true') return null;\\n  const key = process.env.GEMINI_API_KEY?.trim();"],
    ['   - Residents of Burma Registration Act 1949 & 1951 Rules (Form 66/6 Household List, CSC 10/18/Duplicate/Transfer)', '   - Historical Residents of Burma Registration materials are archival references only. Never assume current effect or current Form 66/6 / CSC procedure without an authenticated current Gazette and signed departmental instructions.'],
    ['Exact relevant Myanmar laws, rules, or sections (e.g. Law 19/2026 s.7)', 'Only provide a law/section number if directly confirmed in supplied source or authoritative reference. Never infer section numbers; otherwise explicitly say not verified.'],
    ['5. Write clear, respectful, natural Myanmar Unicode (မြန်မာစာ) suitable for official township, border, airport, and HQ staff use. Do not output raw personal PII (if user accidentally mentions NRC/phone/passport numbers, redact them as [REDACTED] in your output).', '5. Write clear, respectful, natural Myanmar Unicode (မြန်မာစာ) suitable for staff reference. Do not output raw personal PII; redact it as [REDACTED].\\n6. Historical copies and unofficial translations are research aids only. Do not assume they remain in force. Never present forms, deadlines, service steps or SOPs as current unless verified against current signed instructions. Never invent statutory section numbers.'],
  ]],
];

for (const [relative, pairs] of replacements) {
  const fullPath = path.join(appRoot, relative);
  let source = fs.readFileSync(fullPath, 'utf8');
  for (const [before, after] of pairs) {
    if (!source.includes(before)) {
      throw new Error(`Expected source text not found in ${relative}: ${before}`);
    }
    source = source.replace(before, after);
  }
  fs.writeFileSync(fullPath, source);
}
