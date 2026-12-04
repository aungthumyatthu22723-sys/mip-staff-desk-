import type { BlueprintModule, FlashcardItem, KnowledgeArticle, PracticalScenario, QuizItem } from '../types.ts';

/**
 * Reconstructed learning content: the source ZIP imports this file but does
 * not include it. Content is an internal training aid, not official HR rules,
 * departmental structure, legal advice or a substitute for current SOPs.
 */

export const BLUEPRINT_MODULES: BlueprintModule[] = [
  { id:'mod-01', moduleNumber:1, titleMy:'လူဝင်မှုကြီးကြပ်ရေး အခြေခံ', titleEn:'Immigration Service Foundations', descriptionMy:'ဝန်ဆောင်မှုအမျိုးအစား၊ တာဝန်ခွဲဝေမှုနှင့် လုပ်ငန်းစဉ်အခြေခံ။', descriptionEn:'Service categories, functional roles and workflow foundations.', icon:'Globe', topicsMy:['ဝန်ဆောင်မှုအမျိုးအစား ခွဲခြားခြင်း','လျှောက်ထားသူဆက်ဆံရေး','အမှုအညွှန်းနှင့် လုပ်ငန်းမှတ်တမ်း'] },
  { id:'mod-02', moduleNumber:2, titleMy:'နိုင်ငံသားရေးရာ ကိုးကားမှု', titleEn:'Citizenship Law Reference', descriptionMy:'ဥပဒေစာတမ်းများကို ခုနှစ်၊ ပုဒ်မနှင့် ရင်းမြစ်အလိုက် ဖတ်ရှုခြင်း။', descriptionEn:'Read legal instruments by date, section and source.', icon:'Scale', topicsMy:['ဥပဒေစာသားနှင့် ဘာသာပြန်ခွဲခြားခြင်း','ပြင်ဆင်ချက်နှင့် ရုပ်သိမ်းမှု စစ်ဆေးခြင်း','အတည်ပြုမထားသော အချက်ကို ခွဲမှတ်ခြင်း'] },
  { id:'mod-03', moduleNumber:3, titleMy:'နိုင်ငံခြားသား မှတ်ပုံတင်ရေး', titleEn:'Foreigner Registration', descriptionMy:'နိုင်ငံခြားသားဆိုင်ရာ သမိုင်းဝင်ဥပဒေ၊ လက်ရှိစည်းမျဉ်းနှင့် အတည်ပြုရင်းမြစ်များ။', descriptionEn:'Historical laws, current rules and verification sources for foreigner registration.', icon:'Fingerprint', topicsMy:['နိုင်ငံခြားသား အဓိပ္ပာယ်ဖွင့်ဆိုချက်','မှတ်ပုံတင်/နေထိုင်ခွင့် စိစစ်မှု','လက်ရှိညွှန်ကြားချက် အတည်ပြုခြင်း'] },
  { id:'mod-04', moduleNumber:4, titleMy:'အိမ်ထောင်စုနှင့် လူဦးရေစာရင်း', titleEn:'Household & Population Records', descriptionMy:'လူဦးရေစာရင်း၊ အိမ်ထောင်စုအချက်အလက်နှင့် ကိန်းဂဏန်းဖတ်ရှုမှု။', descriptionEn:'Household records, population data and statistical interpretation.', icon:'BarChart3', topicsMy:['စာရင်းအချက်အလက် တိကျမှု','အိမ်ထောင်စု ပြောင်းလဲမှု မှတ်တမ်း','တိုက်ရိုက်ရေတွက်မှုနှင့် ခန့်မှန်းမှု'] },
  { id:'mod-05', moduleNumber:5, titleMy:'နိုင်ငံကူးလက်မှတ် ဝန်ဆောင်မှု', titleEn:'Passport Services', descriptionMy:'နိုင်ငံကူးလက်မှတ်ဥပဒေနှင့် ထုတ်ပြန်ချက်များကို အတည်ပြုဖတ်ရှုခြင်း။', descriptionEn:'Verify passport legislation, notifications and service instructions.', icon:'Globe', topicsMy:['၂၀၂၆ Passport Law ကိုးကားခြင်း','ခရီးသွားအထောက်အထား စိစစ်ခြင်း','အာဏာပိုင်အတည်ပြုချက်'] },
  { id:'mod-06', moduleNumber:6, titleMy:'Case Desk နှင့် စာရွက်စာတမ်းစိစစ်ရေး', titleEn:'Case Desk & Document Verification', descriptionMy:'အမှုမှတ်တမ်း၊ စာရွက်စာတမ်းစာရင်းနှင့် ကွဲလွဲချက်မှတ်တမ်း။', descriptionEn:'Case references, document checklists and discrepancy records.', icon:'FileText', topicsMy:['အမည်မဖော်ပြသော Case ID','မူရင်း/မိတ္တူ နှိုင်းယှဉ်ခြင်း','မပြည့်စုံမှုနှင့် လွှဲပြောင်းတင်ပြမှု'] },
  { id:'mod-07', moduleNumber:7, titleMy:'နယ်စပ်နှင့် ဝင်ထွက်စစ်ဆေးရေး', titleEn:'Border & Port Operations', descriptionMy:'လေဆိပ်၊ နယ်စပ်နှင့် ဆိပ်ကမ်းလုပ်ငန်းများတွင် အခွင့်အာဏာနှင့် စည်းကမ်းလိုက်နာမှု။', descriptionEn:'Authority, safety and process controls at ports of entry.', icon:'ShieldCheck', topicsMy:['ခရီးသွားစာရွက်စာတမ်းစစ်ဆေးမှု','တာဝန်အပ်နှင်းချက်','အန္တရာယ်နှင့် ခြွင်းချက်တင်ပြခြင်း'] },
  { id:'mod-08', moduleNumber:8, titleMy:'ဒစ်ဂျစ်တယ်ဒေတာနှင့် UID', titleEn:'Digital Data & UID', descriptionMy:'ဒေတာအရည်အသွေး၊ အထောက်အထားကိုက်ညီမှုနှင့် လုံခြုံရေး။', descriptionEn:'Data quality, identity matching and security controls.', icon:'Fingerprint', topicsMy:['ဒေတာကွဲလွဲမှု','ဝင်ရောက်ခွင့်နှင့် audit trail','အချက်အလက်အနည်းဆုံးအသုံးပြုမှု'] },
  { id:'mod-09', moduleNumber:9, titleMy:'ဝန်ထမ်းကျင့်ဝတ်နှင့် ကိုယ်ရေးအချက်အလက်', titleEn:'Professional Ethics & Privacy', descriptionMy:'လျှို့ဝှက်ချက်ထိန်းသိမ်းမှု၊ ခွဲခြားဆက်ဆံမှုကင်းရေးနှင့် PII ကာကွယ်ရေး။', descriptionEn:'Confidentiality, non-discrimination and personal-data safeguards.', icon:'ShieldCheck', topicsMy:['ကိုယ်ရေးအချက်အလက် မဖြန့်ဝေခြင်း','အကျိုးစီးပွားပဋိပက္ခ','လုံခြုံရေးဖြစ်ရပ် တင်ပြခြင်း'] },
  { id:'mod-10', moduleNumber:10, titleMy:'အတည်ပြုရင်းမြစ်နှင့် အထက်တင်ပြမှု', titleEn:'Source Verification & Escalation', descriptionMy:'ပြန်တမ်း၊ အမိန့်၊ SOP နှင့် အထက်အရာရှိထံ တင်ပြနည်း။', descriptionEn:'Gazettes, orders, SOPs and structured escalation.', icon:'Landmark', topicsMy:['တရားဝင်ပြန်တမ်း ရှာဖွေခြင်း','အာဏာသက်ရောက်မှု စစ်ဆေးခြင်း','အတည်မပြုနိုင်သည့်ကိစ္စ တင်ပြခြင်း'] },
];

export const KNOWLEDGE_ARTICLES: KnowledgeArticle[] = BLUEPRINT_MODULES.map((m) => ({
  id: `article-${m.id}`,
  moduleId: m.id,
  titleMy: m.titleMy,
  titleEn: m.titleEn,
  summaryMy: m.descriptionMy,
  summaryEn: m.descriptionEn,
  contentMy: [
    `ဤအခန်းသည် ${m.titleMy} ကို လေ့လာရန် အခြေခံမှတ်စုဖြစ်သည်။`,
    '',
    'လုပ်ငန်းဆောင်ရွက်ရာတွင် အောက်ပါအချက်များကို အခြေခံပါ။',
    ...m.topicsMy.map((t, i) => `${i + 1}. ${t}`),
    '',
    'အက်ပ်တွင် ဖော်ပြထားသည့် checklist များသည် လေ့ကျင့်ရေးအထောက်အကူသာ ဖြစ်သည်။ သက်ဆိုင်ရာဥပဒေ၊ နောက်ဆုံးပြန်တမ်း၊ ညွှန်ကြားချက်နှင့် ရုံး SOP ကို အတည်ပြုပြီးမှ လက်တွေ့အသုံးပြုပါ။',
  ].join('\n'),
  contentEn: [
    `This module is a foundational learning note for ${m.titleEn}.`,
    '',
    'Use these topics as a study checklist:',
    ...m.topicsMy.map((t, i) => `${i + 1}. ${t}`),
    '',
    'The in-app checklists are training aids only. Confirm current legislation, Gazette notices, departmental instructions and approved SOPs before operational use.',
  ].join('\n'),
  verificationStatus: 'NEEDS REVIEW',
  sourceOrg: 'Internal training draft — verify with competent MIP authority',
  documentRef: 'Module topics / non-official learning aid',
  publicationDate: 'Training draft 2026',
  lastReviewedDate: '2026-12-04',
}));

export const MINISTRY_DEPARTMENTS = [
  { nameMy:'လူဝင်မှုကြီးကြပ်ရေး ဝန်ဆောင်မှုကဏ္ဍ', nameEn:'Immigration Services', scopeMy:'ဝင်ထွက်ခွင့်၊ နေထိုင်ခွင့်နှင့် နိုင်ငံခြားသားဆိုင်ရာ လုပ်ငန်းများကို ကိုးကားလေ့လာရန် အုပ်စုဖွဲ့ထားသည့် ကဏ္ဍ။', scopeEn:'A learning category for entry/exit, stay and foreigner-related services.' },
  { nameMy:'နိုင်ငံသားနှင့် မှတ်ပုံတင်ကဏ္ဍ', nameEn:'Citizenship & Registration', scopeMy:'နိုင်ငံသားရေးရာ၊ မှတ်ပုံတင်နှင့် ကိုယ်ရေးအထောက်အထားများကို လေ့လာရန်။', scopeEn:'A learning category for citizenship, registration and identity records.' },
  { nameMy:'လူဦးရေနှင့် သန်းခေါင်စာရင်းကဏ္ဍ', nameEn:'Population & Census', scopeMy:'လူဦးရေစာရင်း၊ အိမ်ထောင်စုမှတ်တမ်းနှင့် စာရင်းအင်းအချက်အလက်များကို လေ့လာရန်။', scopeEn:'A learning category for population records, household data and census statistics.' },
  { nameMy:'နိုင်ငံကူးလက်မှတ်နှင့် နယ်စပ်ကဏ္ဍ', nameEn:'Passport & Border Services', scopeMy:'နိုင်ငံကူးလက်မှတ်၊ လေဆိပ်၊ နယ်စပ်နှင့် ဆိပ်ကမ်းဝန်ဆောင်မှုများကို လေ့လာရန်။', scopeEn:'A learning category for passport, airport, border and seaport services.' },
];

export const HISTORY_TIMELINE = [
  { year:'1947', yearEn:'1947', event:'လူဝင်မှုကြီးကြပ်ရေး (အရေးပေါ်ပြဋ္ဌာန်းချက်များ) အက်ဥပဒေ ထုတ်ပြန်ခဲ့သည့် သမိုင်းမှတ်တမ်း။', eventEn:'The Myanmar Immigration (Emergency Provisions) Act was enacted.' },
  { year:'1949', yearEn:'1949', event:'နေထိုင်သူ မှတ်ပုံတင်ရေး အက်ဥပဒေကို သမိုင်းဝင်စာတမ်းများတွင် တွေ့ရသည်။', eventEn:'The Residents of Burma Registration Act appears in the historical legal record.' },
  { year:'1982', yearEn:'1982', event:'မြန်မာနိုင်ငံသားဥပဒေ (Pyithu Hluttaw Law No. 4/1982) ပြဋ္ဌာန်းခဲ့သည်။', eventEn:'The Burma Citizenship Law (Pyithu Hluttaw Law No. 4/1982) was enacted.' },
  { year:'1983', yearEn:'1983', event:'၁၉၈၂ နိုင်ငံသားဥပဒေနှင့် ဆက်စပ်သည့် နိုင်ငံသားနည်းဥပဒေများ ထုတ်ပြန်ခဲ့သည်။', eventEn:'Citizenship Rules associated with the 1982 law were issued.' },
  { year:'2014', yearEn:'2014', event:'အမြဲတမ်းနေထိုင်ခွင့် နည်းဥပဒေများကို Notification No. 1/2014 ဖြင့် ထုတ်ပြန်ခဲ့သည်။', eventEn:'Permanent Residence of a Foreigner Rules were issued by Notification No. 1/2014.' },
  { year:'2017', yearEn:'2017', event:'Extradition Law No. 16/2017 တွင် ယခင် Burma Extradition Act ကို ရုပ်သိမ်းကြောင်း ပြဋ္ဌာန်းခဲ့သည်။', eventEn:'Extradition Law No. 16/2017 repealed the older Burma Extradition Act.' },
  { year:'2024', yearEn:'2024', event:'၂၀၂၄ လူဦးရေနှင့် အိမ်အကြောင်းအရာ သန်းခေါင်စာရင်းကို စက်တင်ဘာ ၃၀ ရက် census reference date ဖြင့် ဆောင်ရွက်ခဲ့သည်။', eventEn:'The 2024 Population and Housing Census used 30 September 2024 as its reference date.' },
  { year:'2025', yearEn:'2025', event:'၂၀၂၄ သန်းခေါင်စာရင်း ပြည်ထောင်စုအစီရင်ခံစာကို ၂၀၂၅ အောက်တိုဘာ ၁၄ ရက်တွင် ထုတ်ပြန်ခဲ့သည်။', eventEn:'The 2024 Census Union Report was published on 14 October 2025.' },
  { year:'2026', yearEn:'2026', event:'မြန်မာနိုင်ငံကူးလက်မှတ်ဥပဒေ အမှတ် ၁၉/၂၀၂၆ ကို မတ် ၁၇ ရက်တွင် ပြဋ္ဌာန်းခဲ့သည်။', eventEn:'Myanmar Passport Law No. 19/2026 was enacted on 17 March 2026.' },
];

export const CORE_COMPETENCY_PILLARS = [
  { id:'law', icon:'Scale', titleMy:'ဥပဒေနှင့် ရင်းမြစ်ဖတ်ရှုနိုင်မှု', titleEn:'Legal & Source Literacy', pointsMy:['မူရင်းဥပဒေနှင့် ဘာသာပြန်ကို ခွဲခြားနိုင်ခြင်း','ပြင်ဆင်ချက်၊ ရုပ်သိမ်းချက်နှင့် စတင်အသက်ဝင်သည့်နေ့ကို စစ်ဆေးခြင်း','အတည်မပြုထားသည့် အချက်ကို သေချာစွာ မှတ်သားခြင်း'] },
  { id:'records', icon:'FileCheck', titleMy:'အမှုတွဲနှင့် ဒေတာအရည်အသွေး', titleEn:'Case & Data Quality', pointsMy:['အမည်မဖော်ပြသော အမှုအညွှန်း အသုံးပြုခြင်း','မူရင်းနှင့် မိတ္တူ ကွဲလွဲချက် မှတ်တမ်းတင်ခြင်း','အချက်အလက်ကို ပြန်လည်စစ်ဆေးနိုင်အောင် ထိန်းသိမ်းခြင်း'] },
  { id:'identity', icon:'Fingerprint', titleMy:'အထောက်အထားစိစစ်နိုင်မှု', titleEn:'Identity Verification', pointsMy:['ခွင့်ပြုထားသော စနစ်နှင့် စာရွက်စာတမ်းကို အသုံးပြုခြင်း','မသေချာမှုကို ကိုယ်တိုင်ဆုံးဖြတ်မည့်အစား တင်ပြခြင်း','အချက်အလက်အလွန်အကျွံ မစုဆောင်းခြင်း'] },
  { id:'ethics', icon:'ShieldCheck', titleMy:'ကျင့်ဝတ်နှင့် လုံခြုံရေး', titleEn:'Ethics & Privacy', pointsMy:['လျှို့ဝှက်အချက်အလက်ကို မမျှဝေခြင်း','ခွဲခြားဆက်ဆံမှုကင်းပြီး လေးစားစွာ ဆက်ဆံခြင်း','ဝင်ရောက်ခွင့်နှင့် audit trail ကို ထိန်းသိမ်းခြင်း'] },
];

export const STUDY_PLAN_WEEKS = [
  { week:1, titleMy:'အခြေခံ ဝန်ဆောင်မှုနှင့် တာဝန်ခွဲဝေမှု', titleEn:'Service Foundations & Roles', summaryMy:'ဝန်ဆောင်မှုအမျိုးအစား၊ ရုံးတာဝန်နှင့် အမှုအညွှန်းကို လေ့လာရန်။', topics:['Service categories','Functional roles','Anonymous case references'] },
  { week:2, titleMy:'ဥပဒေစာသားနှင့် ရင်းမြစ်ကိုးကားမှု', titleEn:'Legal Texts & Citations', summaryMy:'ဥပဒေ၊ နည်းဥပဒေ၊ ပြန်တမ်းနှင့် ဘာသာပြန်စာသားကို ခွဲခြားရန်။', topics:['Acts and rules','Gazettes','Translation caveats'] },
  { week:3, titleMy:'နိုင်ငံသားနှင့် မှတ်ပုံတင်အချက်အလက်', titleEn:'Citizenship & Registration Records', summaryMy:'မှတ်တမ်းတစ်ခုချင်းစီ၏ မူရင်း၊ အချက်အလက်နှင့် အတည်ပြုချက်ကို စစ်ရန်။', topics:['Identity records','Data matching','Escalation'] },
  { week:4, titleMy:'နိုင်ငံခြားသားနှင့် နေထိုင်ခွင့်', titleEn:'Foreigner & Residence Services', summaryMy:'သက်ဆိုင်ရာဥပဒေ၊ လက်ရှိညွှန်ကြားချက်နှင့် ခွင့်ပြုချက်ကို စစ်ရန်။', topics:['Foreigner registration','Residence rules','Current-effect checks'] },
  { week:5, titleMy:'နိုင်ငံကူးလက်မှတ်နှင့် ခရီးသွားစာရွက်စာတမ်း', titleEn:'Passport & Travel Documents', summaryMy:'၂၀၂၆ ဥပဒေနှင့် အကောင်အထည်ဖော်ညွှန်ကြားချက်များကို ကိုးကားရန်။', topics:['Passport Law 19/2026','Travel-document checks','Authorized approval'] },
  { week:6, titleMy:'Case Desk နှင့် အမှုတွဲအရည်အသွေး', titleEn:'Case Desk & File Quality', summaryMy:'အမှုမှတ်တမ်း၊ စာရွက်စာတမ်းစာရင်းနှင့် referral မူကြမ်းများကို လေ့ကျင့်ရန်။', topics:['Case checklist','Discrepancy notes','Referral drafts'] },
  { week:7, titleMy:'လူဦးရေစာရင်းနှင့် ကိန်းဂဏန်းဖတ်ရှုမှု', titleEn:'Population Data & Census Literacy', summaryMy:'တိုက်ရိုက်ရေတွက်မှုနှင့် ခန့်မှန်းကိန်းများကို မရောထွေးစေရန်။', topics:['Census coverage','Estimates vs counts','Data caveats'] },
  { week:8, titleMy:'ကျင့်ဝတ်၊ ကိုယ်ရေးအချက်အလက်နှင့် အထက်တင်ပြမှု', titleEn:'Ethics, Privacy & Escalation', summaryMy:'PII ကာကွယ်ရေး၊ ဝင်ရောက်ခွင့်နှင့် အတည်မပြုနိုင်သည့်ကိစ္စများ တင်ပြခြင်း။', topics:['Privacy safeguards','Audit trail','Supervisor escalation'] },
];

export const PROMOTION_CHECKLIST_ITEMS = [
  'လက်ရှိဥပဒေ၊ နည်းဥပဒေနှင့် ပြန်တမ်းရင်းမြစ်များကို ရှာဖွေဖတ်ရှုနိုင်ခြင်း',
  'အမှုတွဲနှင့် စာရွက်စာတမ်းများကို စနစ်တကျ စစ်ဆေးမှတ်တမ်းတင်နိုင်ခြင်း',
  'ဒေတာကွဲလွဲမှုနှင့် မသေချာမှုများကို အထက်တင်ပြနိုင်ခြင်း',
  'ကိုယ်ရေးအချက်အလက်နှင့် လျှို့ဝှက်ချက်ကို ထိန်းသိမ်းနိုင်ခြင်း',
  'သက်ဆိုင်ရာဌာန၏ အတည်ပြုထားသော SOP ကို လိုက်နာနိုင်ခြင်း',
  'ဝန်ဆောင်မှုခံယူသူများကို မျှတပြီး လေးစားစွာ ဆက်ဆံနိုင်ခြင်း',
  'တာဝန်အပ်နှင်းထားသည့် အတိုင်းအတာအတွင်းသာ ဆောင်ရွက်နိုင်ခြင်း',
  'သင်ယူမှုနှင့် အလုပ်ရလဒ်ကို ပြန်လည်သုံးသပ်နိုင်ခြင်း',
];

export const FLASHCARDS: FlashcardItem[] = [
  { id:1, questionMy:'ဥပဒေတစ်ရပ်၏ လက်ရှိသက်ရောက်မှုကို ဘာကြောင့်စစ်ဆေးရသနည်း။', questionEn:'Why verify the current effect of a law?', answerMy:'နောက်ပိုင်း ပြင်ဆင်ချက်၊ ရုပ်သိမ်းချက်၊ အစားထိုးနည်းဥပဒေ သို့မဟုတ် အမိန့်ရှိနိုင်သောကြောင့် ဖြစ်သည်။', answerEn:'Because later amendments, repeals, replacement rules or orders may affect its current operation.' },
  { id:2, questionMy:'မူရင်းစာရွက်စာတမ်းနှင့် မိတ္တူကွဲလွဲပါက ဘာလုပ်သင့်သနည်း။', questionEn:'What should you do when an original and copy differ?', answerMy:'ကွဲလွဲချက်ကို မှတ်တမ်းတင်ပြီး အတည်ပြုနိုင်သော အရာရှိထံ တင်ပြရမည်။', answerEn:'Record the discrepancy and refer it to an authorized verifier.' },
  { id:3, questionMy:'တရားဝင်မဟုတ်သော ဘာသာပြန်ကို ဘယ်လိုအသုံးပြုရမည်နည်း။', questionEn:'How should an unofficial translation be used?', answerMy:'သုတေသနအထောက်အကူအဖြစ်သာ အသုံးပြုပြီး မူရင်းပြန်တမ်းကို ဦးစားပေးရမည်။', answerEn:'Use it as a research aid only and prefer the authenticated original Gazette text.' },
  { id:4, questionMy:'Case Reference တွင် ဘယ်လိုအချက်အလက်မျိုး မထည့်သင့်သနည်း။', questionEn:'What should not be placed in a case reference?', answerMy:'မှတ်ပုံတင်နံပါတ်၊ ဖုန်းနံပါတ်၊ နိုင်ငံကူးလက်မှတ်နံပါတ်ကဲ့သို့ တိုက်ရိုက်သိရှိနိုင်သော PII များ။', answerEn:'Direct identifiers such as NRC, phone or passport numbers.' },
  { id:5, questionMy:'သန်းခေါင်စာရင်းတွင် enumerated နှင့် estimated ဘာကွာသနည်း။', questionEn:'What is the difference between enumerated and estimated census figures?', answerMy:'Enumerated သည် တိုက်ရိုက်ကောက်ယူရေတွက်ထားခြင်း၊ estimated သည် မကောက်ယူနိုင်သောနေရာများအတွက် နည်းလမ်းဖြင့် ခန့်မှန်းထားခြင်းဖြစ်သည်။', answerEn:'Enumerated means directly counted; estimated figures are statistically derived for areas not directly enumerated.' },
  { id:6, questionMy:'အရာရှိ၏ လုပ်ပိုင်ခွင့်ကို ဘယ်က အတည်ပြုသင့်သနည်း။', questionEn:'Where should an officer’s authority be verified?', answerMy:'ခန့်အပ်စာ၊ တာဝန်အပ်နှင်းစာနှင့် လက်ရှိရုံးအမိန့်/HR မှတ်တမ်းများမှ အတည်ပြုရမည်။', answerEn:'From the appointment, delegation instrument and current HR/office records.' },
  { id:7, questionMy:'AI အကြံပြုချက်ကို နောက်ဆုံးဆုံးဖြတ်ချက်အဖြစ် သုံးနိုင်သလား။', questionEn:'Can an AI suggestion be treated as a final decision?', answerMy:'မရပါ။ ရင်းမြစ်၊ ဥပဒေနှင့် အာဏာပိုင်အတည်ပြုချက်ကို လူက ပြန်စစ်ရမည်။', answerEn:'No. A person must verify sources, law and authorized approval.' },
  { id:8, questionMy:'မသေချာသည့် ဥပဒေကိစ္စကို ဘယ်လိုဆောင်ရွက်သင့်သနည်း။', questionEn:'How should an uncertain legal issue be handled?', answerMy:'ကိုယ်တိုင် မခန့်မှန်းဘဲ မသေချာသည့်အချက်ကို ရှင်းလင်းမှတ်တမ်းတင်ပြီး အထက်သို့တင်ပြရမည်။', answerEn:'Do not guess; record the uncertainty and escalate it.' },
];

export const COMBINED_QUIZZES: QuizItem[] = [
  { id:'q1', category:'jia', question:'သန်းခေါင်စာရင်းတွင် တိုက်ရိုက်ကောက်ယူမရသော ဒေသ၏ လူဦးရေကို မည်သို့ဖော်ပြသင့်သနည်း။', options:['တိုက်ရိုက်ရေတွက်ထားသည်ဟု ဖော်ပြရန်','ခန့်မှန်းထားသော ကိန်းဂဏန်းဟု သီးခြားဖော်ပြရန်','မဖော်ပြရန်','အလိုအလျောက် ပယ်ဖျက်ရန်'], correctIndex:1, explanation:'တိုက်ရိုက်ရေတွက်မှုနှင့် ခန့်မှန်းမှုကို ခွဲခြားဖော်ပြရသည်။' },
  { id:'q2', category:'jia', question:'၂၀၂၄ သန်းခေါင်စာရင်း ပြည်ထောင်စုအစီရင်ခံစာကို ဘယ်နေ့ထုတ်ပြန်ခဲ့သနည်း။', options:['2024-09-30','2025-01-01','2025-10-14','2026-03-17'], correctIndex:2, explanation:'Department of Population မှ ၂၀၂၅ အောက်တိုဘာ ၁၄ ရက်တွင် ထုတ်ပြန်ထားသည်။' },
  { id:'q3', category:'jia', question:'စုစုပေါင်းလူဦးရေကိန်းဂဏန်းတွင် estimated population ကို ဘာကြောင့် သီးခြားဖော်ပြရသနည်း။', options:['တွက်ချက်မှုနည်းလမ်း မတူသောကြောင့်','အမည်စာရင်းများ ပျောက်သောကြောင့်သာ','စစ်ဆေးမှုမလိုသောကြောင့်','လူဦးရေကို နှစ်ဆတွက်ရန်'], correctIndex:0, explanation:'တိုက်ရိုက်ကောက်ယူရေတွက်ထားသောအချက်နှင့် ခန့်မှန်းချက်တို့၏ အချက်အလက်အခြေခံ မတူညီပါ။' },
  { id:'q4', category:'jia', question:'သန်းခေါင်စာရင်းအစီရင်ခံစာကို ကိုးကားရာတွင် မည်သည့်အရာကို ဖော်ပြသင့်သနည်း။', options:['ခန့်မှန်းချက်ကို ဖျောက်ရန်','အစီရင်ခံစာအမည်၊ ထုတ်ပြန်ရက်နှင့် ဇယား/စာမျက်နှာ','ကိုယ်ပိုင်ထင်မြင်ချက်','ရင်းမြစ်မလို'], correctIndex:1, explanation:'ပြန်လည်စစ်ဆေးနိုင်ရန် ရင်းမြစ်အသေးစိတ်ကို ထည့်သွင်းရသည်။' },
  { id:'q5', category:'jia', question:'လူဦးရေကိန်းဂဏန်းနှစ်ခု မတူပါက ပထမဆုံးဘာစစ်မည်နည်း။', options:['တစ်ခုကို ခန့်မှန်းရွေးရန်','ကိုးကားသည့် အစီရင်ခံစာ၊ ထုတ်ပြန်ရက်နှင့် methodology','အကြီးဆုံးတန်ဖိုးကိုရွေးရန်','မေးခွန်းကို ပယ်ဖျက်ရန်'], correctIndex:1, explanation:'တန်ဖိုးကွာခြားရသည့်အကြောင်းရင်းသည် provisional/final report သို့မဟုတ် methodology ကွာခြားမှု ဖြစ်နိုင်သည်။' },
  { id:'q6', category:'jia', question:'၂၀၂၄ Census Union Report တွင် အချက်အလက်အသေးစိတ်အတွက် မည်သည့်ကန့်သတ်ချက်ကို မှတ်သားသင့်သနည်း။', options:['အားလုံးသည် တိုက်ရိုက်ရေတွက်မှုသာ','အချို့အသေးစိတ်ခွဲခြမ်းစိတ်ဖြာမှုသည် တိုက်ရိုက်ရေတွက်ထားသူများအပေါ် အခြေခံသည်','ခန့်မှန်းချက်မပါ','စာမျက်နှာနံပါတ်မလို'], correctIndex:1, explanation:'အသေးစိတ်အချို့သည် directly enumerated population ပေါ်တွင်သာ အခြေခံကြောင်း အစီရင်ခံစာတွင် ဖော်ပြထားသည်။' },
  { id:'q7', category:'jia', question:'စာရင်းအင်းအတွက် နောက်ဆုံးအတည်ပြုရင်းမြစ်မှာ ဘာဖြစ်သင့်သနည်း။', options:['လူမှုကွန်ရက်ပို့စ်','Department of Population ၏ မူရင်းအစီရင်ခံစာ','အမည်မသိ screenshot','AI အဖြေ'], correctIndex:1, explanation:'မူရင်းထုတ်ဝေသူ၏ အစီရင်ခံစာကို ဦးစားပေးရသည်။' },
  { id:'q8', category:'sop', question:'မူရင်းစာရွက်စာတမ်းနှင့် စနစ်မှတ်တမ်း ကွဲလွဲလျှင် ဘာလုပ်သင့်သနည်း။', options:['ကိုယ်တိုင်ပြင်ဆင်ရန်','ကွဲလွဲချက်မှတ်တမ်းတင်ပြီး အထက်တင်ပြရန်','တစ်ခုကို ဖျက်ရန်','လျစ်လျူရှုရန်'], correctIndex:1, explanation:'ကွဲလွဲချက်ကို ထိန်းသိမ်းမှတ်တမ်းတင်ပြီး ခွင့်ပြုထားသော အတည်ပြုသူထံ တင်ပြရသည်။' },
  { id:'q9', category:'sop', question:'စာရွက်စာတမ်းအတုအမှန်ကို အတည်မပြုနိုင်သေးပါက ဘာလုပ်သင့်သနည်း။', options:['အတုဟု ချက်ချင်းသတ်မှတ်ရန်','စစ်ဆေးမှုရပ်ပြီး အတည်ပြုနိုင်သော အရာရှိထံ လွှဲရန်','ပယ်ဖျက်ပြီး သိမ်းထားရန်','လျှောက်ထားသူကို အပြစ်တင်ရန်'], correctIndex:1, explanation:'အတည်မပြုနိုင်သေးသော အချက်ကို ခန့်မှန်းမဆုံးဖြတ်ဘဲ တင်ပြရသည်။' },
  { id:'q10', category:'sop', question:'Case reference တွင် ဘယ်လို format ကို ဦးစားပေးသင့်သနည်း။', options:['မှတ်ပုံတင်နံပါတ်','ဖုန်းနံပါတ်','အမည်မဖော်ပြသော ထူးခြားသည့် အမှုအညွှန်း','နိုင်ငံကူးလက်မှတ်နံပါတ်'], correctIndex:2, explanation:'တိုက်ရိုက်သတ်မှတ်နိုင်သော ကိုယ်ရေးအချက်အလက် မထည့်ဘဲ anonymous reference သုံးရသည်။' },
  { id:'q11', category:'sop', question:'AI ဖြင့် ရေးထားသော referral draft ကို ဘယ်လိုအသုံးပြုမည်နည်း။', options:['မစစ်ဆေးဘဲ ထုတ်ပေးရန်','အချက်အလက်၊ ရင်းမြစ်နှင့် လုပ်ပိုင်ခွင့်ကို လူက ပြန်စစ်ပြီးမှ အသုံးပြုရန်','အရာရှိလက်မှတ်အစားသုံးရန်','အလိုအလျောက်ဆုံးဖြတ်ရန်'], correctIndex:1, explanation:'AI draft သည် အကြမ်းဖျဉ်းသာဖြစ်ပြီး တာဝန်ရှိသူက အတည်ပြုရသည်။' },
  { id:'q12', category:'sop', question:'ကိုယ်ရေးအချက်အလက်ကို မည်မျှစုဆောင်းသင့်သနည်း။', options:['အရာရာကို','လုပ်ငန်းအတွက် လိုအပ်သော အနည်းဆုံးအချက်အလက်သာ','အခြားလူများ၏ အချက်အလက်ပါ','လိုအပ်ချက်မရှိဘဲ'], correctIndex:1, explanation:'Data minimization သည် privacy နှင့် security အတွက် အခြေခံကျသည်။' },
  { id:'q13', category:'sop', question:'အရာရှိ၏ တရားဝင်ရာထူး/တာဝန်ကို ဘယ်နေရာမှ အတည်ပြုသင့်သနည်း။', options:['အက်ပ်ထဲက အကြံပြုစာရင်း','HR ခန့်အပ်စာနှင့် တာဝန်အပ်နှင်းစာ','မိမိခန့်မှန်းချက်','အွန်လိုင်း comment'], correctIndex:1, explanation:'အက်ပ်သည် တရားဝင်ရာထူး သို့မဟုတ် လုပ်ပိုင်ခွင့်ကို မဖန်တီးပေးနိုင်ပါ။' },
  { id:'q14', category:'sop', question:'မသေချာသော ဥပဒေစာသားတွင် အရင်ဆုံးဘာလုပ်မည်နည်း။', options:['တစ်စိတ်တစ်ပိုင်းမှတ်မိသည့်အတိုင်း ဆုံးဖြတ်ရန်','မူရင်းပြန်တမ်း၊ ပြင်ဆင်ချက်နှင့် အာဏာသက်ရောက်မှု စစ်ရန်','AI ကရေးသည့်အတိုင်း လိုက်ရန်','အဟောင်းကို အမြဲသုံးရန်'], correctIndex:1, explanation:'မူရင်းနှင့် နောက်ဆုံးပြင်ဆင်ချက်ကို စစ်ဆေးရသည်။' },
  { id:'q15', category:'sop', question:'လုပ်ပိုင်ခွင့်အတိုင်းအတာ ကျော်လွန်သည့်ကိစ္စတွင် ဘာလုပ်သင့်သနည်း။', options:['ကိုယ်တိုင်ခွင့်ပြုရန်','အထက်အရာရှိ/ခွင့်ပြုသူထံ တင်ပြရန်','လျှောက်ထားသူကို ဆုံးဖြတ်ခိုင်းရန်','အမှုကို အပြီးသတ်ရန်'], correctIndex:1, explanation:'တာဝန်အပ်နှင်းထားသည့် အတိုင်းအတာအတွင်းသာ ဆောင်ရွက်ရသည်။' },
];

export const PRACTICAL_SCENARIOS: PracticalScenario[] = [
  {
    id:'scenario-document-mismatch', categoryMy:'စာရွက်စာတမ်းကွဲလွဲမှု', categoryEn:'Document Mismatch',
    titleMy:'မူရင်းနှင့် စနစ်မှတ်တမ်း ကွဲလွဲခြင်း', titleEn:'Original Document and System Record Differ',
    situationMy:'လျှောက်ထားသူတစ်ဦး၏ မွေးသက္ကရာဇ်သည် မူရင်းစာရွက်စာတမ်းနှင့် စနစ်မှတ်တမ်းတွင် မတူညီနေသည်။',
    situationEn:'An applicant’s date of birth differs between the original document and the system record.',
    applicantDocs:['မူရင်းစာရွက်စာတမ်း','စနစ်မှတ်တမ်း printout','ပြင်ဆင်ခွင့်ဆိုင်ရာ အထောက်အထား'],
    dilemmaMy:'ဝန်ထမ်းသည် မည်သည့်နည်းလမ်းကို ရွေးချယ်သင့်သနည်း။',
    dilemmaEn:'What is the safest next action?',
    legalBasis:'အတည်ပြုထားသော လက်ရှိမှတ်ပုံတင်ညွှန်ကြားချက် / Current authorized registration instruction',
    options:[
      {textMy:'စနစ်ထဲရှိရက်စွဲကို ချက်ချင်းပြောင်းရန်',textEn:'Immediately change the system date',isCorrect:false,explanationMy:'ပြောင်းလဲရန် အာဏာနှင့် အထောက်အထားမစစ်ရသေးပါ။',explanationEn:'No authority or supporting evidence has been verified.'},
      {textMy:'ကွဲလွဲချက်မှတ်တမ်းတင်ပြီး အတည်ပြုသူထံ တင်ပြရန်',textEn:'Record the discrepancy and refer it for authorized verification',isCorrect:true,explanationMy:'မူရင်း၊ စနစ်နှင့် ပြင်ဆင်ခွင့်ကို တာဝန်ရှိသူက စစ်ဆေးရမည်။',explanationEn:'An authorized verifier must check the original, system record and correction authority.'},
      {textMy:'စာရွက်စာတမ်းတစ်ခုကို ဖျက်သိမ်းရန်',textEn:'Discard one of the documents',isCorrect:false,explanationMy:'သက်သေမှတ်တမ်းကို မဖယ်ရှားသင့်ပါ။',explanationEn:'Evidence must not be discarded.'},
    ],
  },
  {
    id:'scenario-passport-law', categoryMy:'နိုင်ငံကူးလက်မှတ်ဥပဒေ', categoryEn:'Passport Law Reference',
    titleMy:'၂၀၂၆ ဥပဒေနှင့် အဟောင်းရင်းမြစ်', titleEn:'2026 Law and an Older Reference',
    situationMy:'ဝန်ထမ်းတစ်ဦးသည် ၁၉၂၀ Passport Act ကို လုပ်ငန်းလမ်းညွှန်ဟောင်းတစ်ခုတွင် တွေ့ရှိသော်လည်း ၂၀၂၆ Passport Law အသစ်ရှိကြောင်း သိရှိလာသည်။',
    situationEn:'An old desk guide cites the 1920 Passport Act, but the 2026 Passport Law has since been enacted.',
    applicantDocs:['အဟောင်းလုပ်ငန်းလမ်းညွှန်','Myanmar Passport Law 19/2026','နောက်ဆုံးဌာနဆိုင်ရာကြေညာချက်'],
    dilemmaMy:'မည်သည့်ရင်းမြစ်ကို ဦးစားပေးစစ်ဆေးသင့်သနည်း။',
    dilemmaEn:'Which source should be checked first?',
    legalBasis:'Myanmar Passport Law No. 19/2026, section 47',
    options:[
      {textMy:'အဟောင်းလမ်းညွှန်ကို အမြဲအသုံးပြုရန်',textEn:'Always follow the old desk guide',isCorrect:false,explanationMy:'ဥပဒေသစ်က အဟောင်းဥပဒေကို ရုပ်သိမ်းထားကြောင်း ဖော်ပြထားသည်။',explanationEn:'The new law states that the older Act is repealed.'},
      {textMy:'ဥပဒေသစ်နှင့် လက်ရှိကြေညာချက်ကို အတည်ပြုရန်',textEn:'Verify the new law and current notices',isCorrect:true,explanationMy:'လက်ရှိမူရင်းစာသားနှင့် အကောင်အထည်ဖော်ညွှန်ကြားချက်ကို အရင်စစ်ရသည်။',explanationEn:'The current primary law and implementing notices should be verified.'},
      {textMy:'AI အဖြေကိုသာ လိုက်နာရန်',textEn:'Rely only on an AI response',isCorrect:false,explanationMy:'AI သည် တရားဝင်အတည်ပြုချက်မဟုတ်ပါ။',explanationEn:'AI output is not an authoritative legal source.'},
    ],
  },
  {
    id:'scenario-privacy', categoryMy:'ကိုယ်ရေးအချက်အလက်', categoryEn:'Personal Data Protection',
    titleMy:'ဖုန်းနံပါတ်ပါသော screenshot', titleEn:'Screenshot Contains a Phone Number',
    situationMy:'Case note ထဲသို့ ထည့်မည့် screenshot တွင် လျှောက်ထားသူ၏ ဖုန်းနံပါတ်နှင့် မှတ်ပုံတင်အချက်အလက် ပါဝင်နေသည်။',
    situationEn:'A screenshot intended for a case note contains an applicant’s phone and identity number.',
    applicantDocs:['မူရင်း screenshot','အမည်မဖော်ပြသော Case Reference'],
    dilemmaMy:'မှတ်တမ်းသိမ်းဆည်းမီ ဘာလုပ်သင့်သနည်း။',
    dilemmaEn:'What should happen before saving?',
    legalBasis:'သက်ဆိုင်ရာ data-protection policy and minimum-necessary-data practice',
    options:[
      {textMy:'အချက်အလက်အပြည့်အစုံကို အားလုံးသိမ်းရန်',textEn:'Save all personal data',isCorrect:false,explanationMy:'မလိုအပ်သော ကိုယ်ရေးအချက်အလက်ကို မသိမ်းသင့်ပါ။',explanationEn:'Unnecessary personal data should not be retained.'},
      {textMy:'မလိုအပ်သည့် PII ကို ဖုံးကွယ်ပြီး ခွင့်ပြုချက်စစ်ရန်',textEn:'Redact unnecessary PII and confirm authorization',isCorrect:true,explanationMy:'လိုအပ်သည့်အချက်အလက်သာ သိမ်းဆည်းပြီး ဝင်ရောက်ခွင့်ကန့်သတ်ရမည်။',explanationEn:'Keep only necessary data and restrict access.'},
      {textMy:'အများသုံး chat ထဲသို့ ပို့ရန်',textEn:'Send it to a public chat',isCorrect:false,explanationMy:'လျှို့ဝှက်အချက်အလက် ပေါက်ကြားနိုင်သည်။',explanationEn:'This risks disclosure of confidential information.'},
    ],
  },
  {
    id:'scenario-authority', categoryMy:'လုပ်ပိုင်ခွင့်', categoryEn:'Delegated Authority',
    titleMy:'ခွင့်ပြုချက်လက်မှတ် မရှင်းလင်းခြင်း', titleEn:'Unclear Approval Authority',
    situationMy:'ဝန်ထမ်းတစ်ဦးအား ခွင့်ပြုချက်ပေးရန် တောင်းဆိုလာသော်လည်း မိမိ၏ တာဝန်အပ်နှင်းစာတွင် ထိုအာဏာ ပါဝင်မပါဝင် မသေချာပါ။',
    situationEn:'A staff member is asked to approve a case but is unsure whether their delegation includes that power.',
    applicantDocs:['ခန့်အပ်စာ','တာဝန်အပ်နှင်းစာ','အမှုတွဲ'],
    dilemmaMy:'တာဝန်ရှိသူ၏ လုပ်ပိုင်ခွင့်ကို မည်သို့စစ်မည်နည်း။',
    dilemmaEn:'How should authority be confirmed?',
    legalBasis:'Appointment and written delegation instruments',
    options:[
      {textMy:'အတွေ့အကြုံအရ လက်မှတ်ထိုးရန်',textEn:'Sign based on experience',isCorrect:false,explanationMy:'အတွေ့အကြုံသည် တရားဝင်လုပ်ပိုင်ခွင့်အစား မရပါ။',explanationEn:'Experience does not replace formal delegation.'},
      {textMy:'HR/အထက်အရာရှိထံ အတည်ပြုရန်',textEn:'Confirm with HR or the supervisor',isCorrect:true,explanationMy:'လုပ်ပိုင်ခွင့်ကို စာဖြင့်အတည်ပြုပြီးမှ ဆောင်ရွက်ရမည်။',explanationEn:'Confirm delegated authority in writing before acting.'},
      {textMy:'အခြားဝန်ထမ်းကို လက်မှတ်ထိုးခိုင်းရန်',textEn:'Ask another staff member to sign',isCorrect:false,explanationMy:'အာဏာရှိမရှိကို ထိုသူ၏ တာဝန်အပ်နှင်းချက်ဖြင့် စစ်ရမည်။',explanationEn:'The other person’s authority must also be verified.'},
    ],
  },
  {
    id:'scenario-uncertain-law', categoryMy:'ဥပဒေအတည်ပြုမှု', categoryEn:'Legal Verification',
    titleMy:'ဘာသာပြန်စာသားသာ ရရှိခြင်း', titleEn:'Only an Unofficial Translation Is Available',
    situationMy:'သက်ဆိုင်ရာဥပဒေ၏ အင်္ဂလိပ်ဘာသာပြန်မိတ္တူတစ်ခုသာ ရရှိပြီး မြန်မာမူရင်းပြန်တမ်းကို မတွေ့ရသေးပါ။',
    situationEn:'Only an English translation is available; the authenticated Myanmar Gazette text has not yet been located.',
    applicantDocs:['English translation','Burma Gazette / official source search note'],
    dilemmaMy:'အမှုဆုံးဖြတ်ချက်ချရာတွင် ဘာလုပ်သင့်သနည်း။',
    dilemmaEn:'What should be done before an operational decision?',
    legalBasis:'Authenticated original legislation and amendments',
    options:[
      {textMy:'ဘာသာပြန်ကို မူရင်းဟု သတ်မှတ်ရန်',textEn:'Treat the translation as the original',isCorrect:false,explanationMy:'ဘာသာပြန်အမှား သို့မဟုတ် စာသားကွာခြားမှု ရှိနိုင်သည်။',explanationEn:'A translation may contain omissions or differences.'},
      {textMy:'မူရင်းပြန်တမ်းကို ရှာပြီး ဥပဒေအကြံပြုချက်တောင်းရန်',textEn:'Locate the original Gazette and request legal review',isCorrect:true,explanationMy:'မူရင်းနှင့် ပြင်ဆင်ချက်ကို မစစ်မီ အပြီးသတ်မဆုံးဖြတ်သင့်ပါ။',explanationEn:'Do not make a final decision before checking the original and amendments.'},
      {textMy:'မည်သည့်ရင်းမြစ်မှမဆို ခန့်မှန်းရန်',textEn:'Guess from any available source',isCorrect:false,explanationMy:'ခန့်မှန်းချက်သည် တရားဝင်အတည်ပြုမှု မဟုတ်ပါ။',explanationEn:'Guesswork is not legal verification.'},
    ],
  },
];

export const CENSUS_2024_DATA = {
  totalPopulation: '51,375,327',
  totalPopulationMy: '၅၁,၃၇၅,၃၂၇ ဦး',
  enumeratedCount: '32,183,599',
  enumeratedCountMy: '၃၂,၁၈၃,၅၉၉ ဦး',
  enumeratedShare: '62.6%',
  enumeratedShareMy: '၆၂.၆%',
  estimatedCount: '19,191,728',
  estimatedCountMy: '၁၉,၁၉၁,၇၂၈ ဦး',
  estimatedShare: '37.4%',
  estimatedShareMy: '၃၇.၄%',
  caveatEn: 'The final Union Report distinguishes the population directly enumerated in accessible areas from estimates for areas that could not be fully enumerated. The detailed analysis uses the enumerated population for some indicators; consult the report table and methodology for the correct denominator.',
  caveatMy: 'နောက်ဆုံး ပြည်ထောင်စုအစီရင်ခံစာတွင် တိုက်ရိုက်ကောက်ယူရေတွက်ထားသော လူဦးရေနှင့် အပြည့်အဝ မကောက်ယူနိုင်သောဒေသများအတွက် ခန့်မှန်းထားသော လူဦးရေကို ခွဲခြားဖော်ပြထားသည်။ အသေးစိတ်ညွှန်းကိန်းအချို့တွင် တိုက်ရိုက်ရေတွက်ထားသူများကိုသာ denominator အဖြစ် သုံးထားနိုင်သဖြင့် ဇယားနှင့် methodology ကို ပြန်စစ်ပါ။',
  links: [
    { label:'2024 Union Report (English)', labelMy:'၂၀၂၄ ပြည်ထောင်စုအစီရင်ခံစာ (အင်္ဂလိပ်)', url:'https://www.dop.gov.mm/sites/dop.gov.mm/files/publication_docs/2024mphc_unionreport_en_26nov.pdf' },
    { label:'Department of Population — 2024 Main Report', labelMy:'လူဦးရေဦးစီးဌာန — ၂၀၂၄ အစီရင်ခံစာ', url:'https://dop.gov.mm/en/publication-category/2024-main-report' },
  ],
  topics: [
    { title:'Population total', titleEn:'Union population', detail:'51.38 million total (enumerated + estimated).', detailMy:'တိုက်ရိုက်ရေတွက်မှုနှင့် ခန့်မှန်းမှု ပေါင်းစပ်စုစုပေါင်း ၅၁.၃၈ သန်း။' },
    { title:'Direct enumeration', titleEn:'Direct enumeration', detail:'32.18 million people were enumerated in the field.', detailMy:'ကွင်းဆင်းတိုက်ရိုက် ကောက်ယူရေတွက်ခဲ့သူ ၃၂.၁၈ သန်း။' },
    { title:'Statistical estimates', titleEn:'Estimated population', detail:'19.19 million people were estimated for areas not fully enumerated.', detailMy:'အပြည့်အဝ မကောက်ယူနိုင်သောဒေသများအတွက် ခန့်မှန်းသူ ၁၉.၁၉ သန်း။' },
    { title:'Coverage', titleEn:'Coverage', detail:'62.6% enumerated and 37.4% estimated at Union level.', detailMy:'ပြည်ထောင်စုအဆင့်တွင် ၆၂.၆% တိုက်ရိုက်ရေတွက်၊ ၃၇.၄% ခန့်မှန်းထားသည်။' },
  ],
};

export const DEPARTMENT_GLOSSARY = [
  { term:'Case Reference', definition:'An anonymous unique identifier used to track a case without placing direct personal identifiers in the reference.', definitionMy:'အမှုကို ခြေရာခံရန် အသုံးပြုသည့် အမည်မဖော်ပြသော သီးခြားအညွှန်းနံပါတ်။' },
  { term:'Delegated Authority', definition:'A written assignment of decision-making or approval power within a defined scope.', definitionMy:'သတ်မှတ်ထားသော အတိုင်းအတာအတွင်း ဆုံးဖြတ်/ခွင့်ပြုနိုင်သည့် စာဖြင့်အပ်နှင်းထားသော လုပ်ပိုင်ခွင့်။' },
  { term:'Source of Truth', definition:'The authoritative original record or publication against which other copies are checked.', definitionMy:'အခြားမိတ္တူများကို တိုက်ဆိုင်စစ်ဆေးရာတွင် အခြေခံသည့် မူရင်းအတည်ပြုမှတ်တမ်း။' },
  { term:'Audit Trail', definition:'A time-ordered record of who accessed or changed information and what action occurred.', definitionMy:'မည်သူက ဘယ်အချိန်တွင် ဘယ်အချက်အလက်ကို ကြည့်ရှု/ပြင်ဆင်ခဲ့သည်ကို အစဉ်လိုက်မှတ်တမ်းတင်ထားခြင်း။' },
  { term:'Data Minimization', definition:'Collecting and retaining only personal information necessary for the stated purpose.', definitionMy:'သတ်မှတ်လုပ်ငန်းအတွက် လိုအပ်သော ကိုယ်ရေးအချက်အလက် အနည်းဆုံးကိုသာ စုဆောင်းထိန်းသိမ်းခြင်း။' },
  { term:'Discrepancy', definition:'A difference between records or documents that requires investigation before action.', definitionMy:'မှတ်တမ်း သို့မဟုတ် စာရွက်စာတမ်းများအကြား စိစစ်အတည်ပြုရန် လိုအပ်သည့် ကွဲလွဲချက်။' },
  { term:'Escalation', definition:'Referring a matter to a supervisor or competent authority when it exceeds one’s role or certainty.', definitionMy:'မိမိ၏ လုပ်ပိုင်ခွင့် သို့မဟုတ် သိရှိမှုအတိုင်းအတာ ကျော်လွန်သည့်ကိစ္စကို အထက်အရာရှိထံ တင်ပြခြင်း။' },
  { term:'SOP', definition:'A Standard Operating Procedure approved by the responsible authority.', definitionMy:'သက်ဆိုင်ရာအာဏာပိုင်က အတည်ပြုထုတ်ပြန်ထားသော စံလုပ်ငန်းဆောင်ရွက်မှု လုပ်ထုံးလုပ်နည်း။' },
];
