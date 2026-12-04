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
    ['လူဝင်မှုကြီးကြပ်ရေးနှင့် ပြည်သူ့အင်အားဝန်ကြီးဌာန၏ တရားဝင် အမှုထမ်း (၄) ဆင့်နှင့် အရာထမ်း (၆) ဆင့် ရာထူးအခေါ်အဝေါ်များ ဖြစ်ပါသည်။', 'တရားဝင် ရာထူးအမည်များကို HR အတည်ပြု ခန့်အပ်စာနှင့် ဝန်ထမ်းမှတ်တမ်းအတိုင်းသာ ထည့်သွင်းပါ။ ဤအက်ပ်တွင် အတည်ပြုထားသော ရာထူးအဆင့်စာရင်း မပါဝင်ပါ။'],
    ['Authentic Non-Gazetted (Staff) and Gazetted (Officer) civil service ranks of the Ministry of Immigration & Population.', 'Enter the exact post title from the HR-confirmed appointment record; this app does not publish an official rank list.'],
    ['<div className="max-h-64 overflow-y-auto space-y-1.5 pr-1">\\n                  {OFFICIAL_MIP_RANKS.map', '<div className="max-h-64 overflow-y-auto space-y-1.5 pr-1">\\n                  {OFFICIAL_MIP_RANKS.length === 0 && (\\n                    <p className="rounded-lg border border-dashed border-[#d1a64b] bg-[#fdf8ec] p-3 text-xs leading-relaxed text-slate-700">\\n                      {language === \'my\' ? \'အတည်ပြုထားသော ရာထူးစာရင်းကို မရရှိသေးပါ။ HR မှတ်တမ်းဖြင့် စစ်ဆေးပါ။\' : \'No verified official post list is available in this app. Confirm titles against HR records.\'}\\n                    </p>\\n                  )}\\n                  {OFFICIAL_MIP_RANKS.map'],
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
