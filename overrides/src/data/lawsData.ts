import type { LawCompendiumItem, LegalSourceEntry } from '../types.ts';

/**
 * Source-grounded Myanmar immigration / citizenship reference set.
 *
 * IMPORTANT:
 * - This is a reconstructed reference dataset because the original uploaded ZIP
 *   refers to this module but does not contain it.
 * - "chk" means the current legal effect must be checked against the latest
 *   Gazette, amendments, notifications and departmental instructions.
 * - Translations and archival scans are explicitly identified below.
 * - This module is not a substitute for an authenticated Myanmar Gazette text
 *   or legal advice.
 */

export const CITIZENSHIP_GUIDE_AI_NOTE = {
  title: 'နိုင်ငံသားရေးရာနှင့် လူဝင်မှုကြီးကြပ်ရေး ဥပဒေ လမ်းညွှန်',
  titleEn: 'Citizenship & Immigration Law Reference Guide',
  subtitle: 'မြန်မာနိုင်ငံ၏ နိုင်ငံသား၊ နိုင်ငံခြားသား၊ နေထိုင်သူမှတ်ပုံတင်နှင့် နိုင်ငံကူးလက်မှတ်ဆိုင်ရာ ဥပဒေစာတမ်းများကို ခုနှစ်အလိုက် ရှာဖွေလေ့လာရန်',
  subtitleEn: 'A historical, source-linked index of Myanmar citizenship, foreigner registration, residence and passport instruments.',
  disclaimer: 'သတိပြုရန် — ဤစာမျက်နှာသည် လေ့လာရေးနှင့် အတွင်းပိုင်း ကိုးကားရန်အတွက်သာ ဖြစ်သည်။ အချို့စာတမ်းများသည် သမိုင်းဝင်မိတ္တူ သို့မဟုတ် တရားဝင်မဟုတ်သော အင်္ဂလိပ်ဘာသာပြန်များ ဖြစ်နိုင်သည်။ “လက်ရှိအာဏာစစ်ရန်” ဟု ဖော်ပြထားသည့် ဥပဒေများ၏ လက်ရှိသက်ရောက်မှု၊ ပြင်ဆင်ချက်နှင့် လုပ်ထုံးလုပ်နည်းများကို နောက်ဆုံးထုတ်ပြန်သော ပြန်တမ်း၊ သက်ဆိုင်ရာဌာန၏ ညွှန်ကြားချက်နှင့် အထက်အရာရှိထံမှ အတည်ပြုပြီးမှ လုပ်ငန်းတွင် အသုံးပြုပါ။ AI အဖြေကို တရားဝင်ဆုံးဖြတ်ချက်အဖြစ် မယူဆပါနှင့်။',
  disclaimerEn: 'Caution: This is a study and internal-reference index, not an authenticated legal opinion. Some links are archival copies or unofficial translations. For every item marked “Verify Current Effect”, confirm current amendments, repeal status, Gazette text and departmental instructions with the competent authority before operational use. AI-generated answers are not legal determinations.',
};

export const COMPENDIUM_SOURCES: [string, string][] = [
  ['Verma, The Law Relating to Foreigners and Citizenship in Burma (1961 scan)', 'https://networkmyanmar.org/ESW/Files/Verma-Foreigners-ocr-600-tu-bal.pdf'],
  ['Burma Library — nationality, citizenship and immigration legislation index', 'https://www.burmalibrary.org/en/category/laws-decrees-bills-and-regulations-relating-to-nationality-citizenship-and-immigration'],
  ['Registration of Foreigners Act, 1940 — archival English text', 'https://www.burmalibrary.org/sites/burmalibrary.org/files/obl/1940-03-28-GB-No.7-en.pdf'],
  ['Myanmar Immigration (Emergency Provisions) Act, 1947 — archival English text', 'https://www.burmalibrary.org/sites/burmalibrary.org/files/obl/docs15/1947-BURMA_IMMIGRATION_%28EMERGENCY_PROVISIONS%29_ACT-BC-Vol-I-en.pdf'],
  ['Residents of Burma Registration Act, 1949 — unofficial translation', 'https://www.burmalibrary.org/docs25/1949-Residents_of_Burma_Registration_Act-en.pdf'],
  ['Residents of Burma Registration Rules, 1951 — unofficial translation', 'https://www.burmalibrary.org/sites/burmalibrary.org/files/obl/docs12/Residents_of_Burma_Registration_Rules-1951.pdf'],
  ['Burma Citizenship Law, 1982 — Refworld English text', 'https://www.refworld.org/legal/legislation/natlegbod/1982/en/49622'],
  ['Myanmar Citizenship Rules, 1983 — Network Myanmar copy', 'https://www.networkmyanmar.org/ESW/Files/Citizenship_Rules_1983.pdf'],
  ['Permanent Residence of a Foreigner Rules, 2014 — Notification No. 1/2014', 'https://mecanberra.org/wp-content/uploads/2020/03/PR-Law-Book-English.pdf'],
  ['The Extradition Law, 2017 — MFIU English text', 'https://mfiu.gov.mm/sites/default/files/document/files/The%20Extradition%20Law%20%282017%29%20%28English%20Version%29.pdf'],
  ['Myanmar Passport Law, Law No. 19/2026 — official Ministry of Information publication', 'https://www.moi.gov.mm/nlm/file-download/download/public/4967'],
  ['Transfer of Immovable Property Restriction Law, 1987 — convenience translation', 'https://www.lincolnmyanmar.com/wp-content/uploads/2023/06/Transfer-of-Immovable-Property-Restriction-Law.pdf'],
  ['Union Citizenship Act, 1948 — Burma Library archival text', 'https://www.burmalibrary.org/sites/burmalibrary.org/files/obl/docs25/1948_12_31_Government_of_the_Union_of_Burma_Act_No.%2866%29_en.pdf'],
];

export const LAWS_COMPENDIUM: LawCompendiumItem[] = [
  {
    index: 0, category: 'frn', year: 1864,
    title: 'The Foreigners Act',
    titleMy: 'နိုင်ငံခြားသားများ အက်ဥပဒေ',
    status: 'chk',
    summaryMy: 'နိုင်ငံခြားသားနှင့် သက်ဆိုင်သည့် သမိုင်းဝင် အခြေခံဥပဒေစာတမ်းဖြစ်သည်။ ၁၉၆၁ ခုနှစ် စုစည်းစာအုပ်တွင် ပါဝင်ကြောင်း တွေ့ရသည်။ လက်ရှိအာဏာသက်ရောက်မှုနှင့် နောက်ဆက်တွဲပြင်ဆင်ချက်များကို မူရင်းပြန်တမ်းဖြင့် ထပ်မံစစ်ဆေးရန်။',
    sourceIndices: [0,  1],
  },
  {
    index: 1, category: 'rel', year: 1903,
    title: 'The Burma Extradition Act (1903/1904)',
    titleMy: 'မြန်မာနိုင်ငံ လွှဲပြောင်းပေးရေး အက်ဥပဒေ (၁၉၀၃/၁၉၀၄)',
    status: 'rep',
    summaryMy: 'ဗြိတိသျှအိန္ဒိယ ဥပဒေ XV of 1903 အဖြစ် ဖော်ပြထားပြီး ၁၉၀၄ ခုနှစ် ဇွန် ၁ ရက်တွင် ရက်စွဲတပ်ထားသော သမိုင်းဝင်စာတမ်းဖြစ်သည်။ ၂၀၁၇ Extradition Law ပုဒ်မ ၄၂ ဖြင့် ရုပ်သိမ်းထားကြောင်း ၂၀၁၇ ဥပဒေစာသားတွင် ဖော်ပြထားသည်။',
    sourceIndices: [0, 9],
  },
  {
    index: 2, category: 'pas', year: 1920,
    title: 'The Burma Passport Act, 1920',
    titleMy: 'မြန်မာနိုင်ငံကူးလက်မှတ် အက်ဥပဒေ၊ ၁၉၂၀',
    status: 'rep',
    summaryMy: 'နိုင်ငံကူးလက်မှတ်ဆိုင်ရာ သမိုင်းဝင် ဥပဒေဖြစ်သည်။ ၂၀၂၆ ခုနှစ် နိုင်ငံကူးလက်မှတ်ဥပဒေ ပုဒ်မ ၄၇ တွင် ၁၉၂၀ အက်ဥပဒေကို ရုပ်သိမ်းကြောင်း ဖော်ပြထားသည်။',
    sourceIndices: [0, 10],
  },
  {
    index: 3, category: 'frn', year: 1940,
    title: 'The Registration of Foreigners Act',
    titleMy: 'နိုင်ငံခြားသားများ မှတ်ပုံတင်ခြင်း အက်ဥပဒေ၊ ၁၉၄၀',
    status: 'chk',
    summaryMy: '၁၉၄၀ မတ် ၂၈ ရက်တွင် စတင်အသက်ဝင်ခဲ့သော Burma Act VII ဖြစ်သည်။ ဥပဒေစာသားတွင် ဝင်ရောက်လာခြင်း၊ နေရာပြောင်းရွှေ့ခြင်း၊ ထွက်ခွာခြင်းနှင့် အထောက်အထားပြသခြင်းဆိုင်ရာ သတ်မှတ်ချက်များကို စည်းမျဉ်းဖြင့် ပြဋ္ဌာန်းနိုင်ကြောင်း ဖော်ပြထားသည်။ လက်ရှိလုပ်ထုံးလုပ်နည်းကို သီးခြားအတည်ပြုရန်။',
    sourceIndices: [2, 0],
  },
  {
    index: 4, category: 'frn', year: 1947,
    title: 'The Burma Immigration (Emergency Provisions) Act',
    titleMy: 'လူဝင်မှုကြီးကြပ်ရေး (အရေးပေါ်ပြဋ္ဌာန်းချက်များ) အက်ဥပဒေ၊ ၁၉၄၇',
    status: 'chk',
    summaryMy: 'လူဝင်မှုကြီးကြပ်ရေးနှင့် သက်ဆိုင်သည့် အရေးပေါ်ပြဋ္ဌာန်းချက်ဆိုင်ရာ သမိုင်းဝင်ဥပဒေဖြစ်သည်။ ၂၀၁၄ အမြဲတမ်းနေထိုင်ခွင့် စည်းမျဉ်းကို ဤဥပဒေပုဒ်မ ၁၆ အရ ထုတ်ပြန်ထားကြောင်း ၂၀၁၄ စာတမ်းတွင် ဖော်ပြသည်။ လက်ရှိပြင်ဆင်ချက်များနှင့် လုပ်ငန်းအသုံးချမှုကို စစ်ဆေးရန်။',
    sourceIndices: [3, 8],
  },
  {
    index: 5, category: 'rel', year: 1947,
    title: 'The Transfer of Immovable Property Restriction Act, 1947',
    titleMy: 'မရွှေ့မပြောင်းနိုင်သော ပစ္စည်း လွှဲပြောင်းခြင်း ကန့်သတ်ရေး အက်ဥပဒေ၊ ၁၉၄၇',
    status: 'rep',
    summaryMy: 'မရွှေ့မပြောင်းနိုင်သော ပစ္စည်းလွှဲပြောင်းခြင်းကို ကန့်သတ်သည့် သမိုင်းဝင်ဥပဒေဖြစ်သည်။ ၁၉၈၇ Transfer of Immovable Property Restriction Law ပုဒ်မ ၁၉ တွင် ၁၉၄၇ ဥပဒေနှင့် ၁၉၅၆ စည်းမျဉ်းများကို ရုပ်သိမ်းထားကြောင်း ဖော်ပြထားသည်။',
    sourceIndices: [0, 11],
  },
  {
    index: 6, category: 'cit', year: 1948,
    title: 'The Union Citizenship Act, 1948',
    titleMy: 'ပြည်ထောင်စုနိုင်ငံသား အက်ဥပဒေ၊ ၁၉၄၈',
    status: 'rep',
    summaryMy: '၁၉၄၈ ခုနှစ် ပြည်ထောင်စုနိုင်ငံသားဆိုင်ရာ ဥပဒေဟောင်းဖြစ်သည်။ ၁၉၈၂ မြန်မာနိုင်ငံသားဥပဒေ ပုဒ်မ ၇၆ တွင် ဤအက်ဥပဒေကို ရုပ်သိမ်းထားကြောင်း ဖော်ပြထားသည်။',
    sourceIndices: [12, 6],
  },
  {
    index: 7, category: 'cit', year: 1948,
    title: 'The Union Citizenship (Election) Act, 1948',
    titleMy: 'ပြည်ထောင်စုနိုင်ငံသား ရွေးချယ်မှု အက်ဥပဒေ၊ ၁၉၄၈',
    status: 'rep',
    summaryMy: '၁၉၄၈ ခုနှစ် နိုင်ငံသားရွေးချယ်မှုဆိုင်ရာ သမိုင်းဝင် အက်ဥပဒေဖြစ်သည်။ ၁၉၈၂ မြန်မာနိုင်ငံသားဥပဒေ ပုဒ်မ ၇၆ ဖြင့် ရုပ်သိမ်းထားကြောင်း ဖော်ပြထားသည်။',
    sourceIndices: [0, 6],
  },
  {
    index: 8, category: 'frn', year: 1948,
    title: 'The Registration of Foreigners Rules, 1948',
    titleMy: 'နိုင်ငံခြားသား မှတ်ပုံတင်ခြင်း နည်းဥပဒေများ၊ ၁၉၄၈',
    status: 'chk',
    summaryMy: '၁၉၄၀ Registration of Foreigners Act အောက်တွင် ထုတ်ပြန်ခဲ့သော နည်းဥပဒေများအဖြစ် ၁၉၆၁ စုစည်းစာအုပ်၌ စာရင်းသွင်းထားသည်။ လက်ရှိစည်းမျဉ်း၊ ပြင်ဆင်ချက်နှင့် အစားထိုးထုတ်ပြန်ချက်ရှိမရှိကို စစ်ဆေးရန်။',
    sourceIndices: [0, 1],
  },
  {
    index: 9, category: 'pas', year: 1948,
    title: 'The Burma Passport Rules, 1948',
    titleMy: 'မြန်မာနိုင်ငံကူးလက်မှတ် နည်းဥပဒေများ၊ ၁၉၄၈',
    status: 'chk',
    summaryMy: '၁၉၆၁ ခုနှစ် ဥပဒေစုစည်းစာအုပ်တွင် ပါဝင်သည့် နိုင်ငံကူးလက်မှတ်ဆိုင်ရာ နည်းဥပဒေဟောင်းဖြစ်သည်။ ၂၀၂၆ Passport Law အသစ်နှင့် နောက်ဆက်တွဲနည်းဥပဒေများအောက်တွင် လက်ရှိသက်ရောက်မှုကို စစ်ဆေးရန်။',
    sourceIndices: [0, 10],
  },
  {
    index: 10, category: 'cit', year: 1949,
    title: 'The Union Citizenship Regulations, 1949',
    titleMy: 'ပြည်ထောင်စုနိုင်ငံသား စည်းမျဉ်းများ၊ ၁၉၄၉',
    status: 'chk',
    summaryMy: '၁၉၄၈ နိုင်ငံသားဥပဒေများနှင့် ဆက်စပ်၍ ၁၉၆၁ စုစည်းစာအုပ်တွင် ဖော်ပြထားသော စည်းမျဉ်းများဖြစ်သည်။ နောက်ပိုင်းနိုင်ငံသားဥပဒေများကြောင့် လက်ရှိသက်ရောက်မှုကို မယူဆဘဲ သက်ဆိုင်ရာပြန်တမ်းဖြင့် စစ်ဆေးရန်။',
    sourceIndices: [0, 6],
  },
  {
    index: 11, category: 'res', year: 1949,
    title: 'The Residents of Burma Registration Act, 1949',
    titleMy: 'မြန်မာနိုင်ငံ နေထိုင်သူများ မှတ်ပုံတင်ရေး အက်ဥပဒေ၊ ၁၉၄၉',
    status: 'chk',
    summaryMy: 'နေထိုင်သူမှတ်ပုံတင်ခြင်းဆိုင်ရာ သမိုင်းဝင်ဥပဒေစာသား မိတ္တူဖြစ်ပြီး Burma Library တွင် unofficial translation ဟု အတိအလင်း ဖော်ပြထားသည်။ လက်ရှိမှတ်ပုံတင်စနစ်နှင့် ဥပဒေအာဏာသက်ရောက်မှုကို နောက်ဆုံးညွှန်ကြားချက်ဖြင့် စစ်ဆေးရန်။',
    sourceIndices: [4, 0],
  },
  {
    index: 12, category: 'frn', year: 1951,
    title: 'The Burma Immigration (Detention) Rules, 1951',
    titleMy: 'လူဝင်မှုကြီးကြပ်ရေး ထိန်းသိမ်းခြင်း နည်းဥပဒေများ၊ ၁၉၅၁',
    status: 'chk',
    summaryMy: 'လူဝင်မှုကြီးကြပ်ရေးဆိုင်ရာ ထိန်းသိမ်းခြင်းလုပ်ငန်းနှင့် ဆက်စပ်သည့် သမိုင်းဝင်နည်းဥပဒေဖြစ်သည်။ လက်ရှိပြဋ္ဌာန်းချက်၊ လုပ်ပိုင်ခွင့်နှင့် လူ့အခွင့်အရေးဆိုင်ရာ စည်းကမ်းများကို သက်ဆိုင်ရာနောက်ဆုံးဥပဒေဖြင့် စစ်ဆေးရန်။',
    sourceIndices: [0, 3],
  },
  {
    index: 13, category: 'res', year: 1951,
    title: 'The Residents of Burma Registration Rules, 1951',
    titleMy: 'မြန်မာနိုင်ငံ နေထိုင်သူများ မှတ်ပုံတင်ရေး နည်းဥပဒေများ၊ ၁၉၅၁',
    status: 'chk',
    summaryMy: '၁၉၄၉ Resident Registration Act နှင့် ဆက်စပ်သည့် နည်းဥပဒေစာတမ်းဖြစ်သည်။ ရရှိနိုင်သော အင်္ဂလိပ်စာသားသည် unofficial translation ဖြစ်သည်။ မှတ်ပုံတင်စာရင်း၊ ကတ်နှင့် တာဝန်ရှိသူဆိုင်ရာ အကြောင်းအရာများကို ဖော်ပြထားသော်လည်း လက်ရှိအာဏာသက်ရောက်မှုကို သီးခြားအတည်ပြုရန်။',
    sourceIndices: [5, 0],
  },
  {
    index: 14, category: 'rel', year: 1956,
    title: 'The Transfer of Immovable Property Restriction Rules, 1956',
    titleMy: 'မရွှေ့မပြောင်းနိုင်သော ပစ္စည်း လွှဲပြောင်းခြင်း ကန့်သတ်ရေး နည်းဥပဒေများ၊ ၁၉၅၆',
    status: 'rep',
    summaryMy: '၁၉၄၇ ပစ္စည်းလွှဲပြောင်းမှု ကန့်သတ်ရေး ဥပဒေနှင့် ဆက်စပ်သည့် သမိုင်းဝင်နည်းဥပဒေဖြစ်သည်။ ၁၉၈၇ Transfer of Immovable Property Restriction Law ပုဒ်မ ၁၉ တွင် ရုပ်သိမ်းထားကြောင်း ဖော်ပြထားသည်။',
    sourceIndices: [0, 11],
  },
  {
    index: 15, category: 'cit', year: 1982,
    title: 'The Burma Citizenship Law, 1982',
    titleMy: 'မြန်မာနိုင်ငံသားဥပဒေ၊ ၁၉၈၂',
    status: 'chk',
    summaryMy: 'Pyithu Hluttaw Law No. 4 of 1982 ဖြစ်သည်။ ဥပဒေစာသားတွင် နိုင်ငံသားအမျိုးအစားများနှင့် နိုင်ငံသားဆိုင်ရာ စည်းမျဉ်းများကို ပြဋ္ဌာန်းထားပြီး ပုဒ်မ ၇၆ ဖြင့် ၁၉၄၈ ပြည်ထောင်စုနိုင်ငံသားဆိုင်ရာ အက်ဥပဒေဟောင်းနှစ်ရပ်ကို ရုပ်သိမ်းထားသည်။ ရရှိနိုင်သော Refworld အင်္ဂလိပ်စာသားသည် ဘာသာပြန်မိတ္တူဖြစ်သောကြောင့် မြန်မာမူရင်းပြန်တမ်းကို အတည်ပြုရန်။',
    sourceIndices: [6, 1],
  },
  {
    index: 16, category: 'cit', year: 1983,
    title: 'The Myanmar Citizenship Rules, 1983',
    titleMy: 'မြန်မာနိုင်ငံသား နည်းဥပဒေများ၊ ၁၉၈၃',
    status: 'chk',
    summaryMy: '၁၉၈၂ နိုင်ငံသားဥပဒေနှင့် ဆက်စပ်သည့် နည်းဥပဒေစာတမ်းအဖြစ် ကိုးကားထားသည်။ ရရှိနိုင်သည့် မိတ္တူကို သုတေသန/ကိုးကားရန်သာ အသုံးပြုပြီး နောက်ဆုံးပြင်ဆင်ချက်၊ ပုံစံနှင့် လုပ်ထုံးလုပ်နည်းကို မူရင်းပြန်တမ်းဖြင့် အတည်ပြုရန်။',
    sourceIndices: [7, 6],
  },
  {
    index: 17, category: 'frn', year: 2014,
    title: 'The Permanent Residence of a Foreigner Rules, 2014',
    titleMy: 'နိုင်ငံခြားသား အမြဲတမ်းနေထိုင်ခွင့် နည်းဥပဒေများ၊ ၂၀၁၄',
    status: 'chk',
    summaryMy: 'Ministry of Immigration and Population Notification No. 1/2014၊ ၂၀၁၄ နိုဝင်ဘာ ၁၈ ရက်တွင် ထုတ်ပြန်ခဲ့ပြီး ၁၉၄၇ Immigration (Emergency Provisions) Act ပုဒ်မ ၁၆ ကို အခြေခံထားသည်။ အမြဲတမ်းနေထိုင်ခွင့် လျှောက်ထားမှုအတွက် အမျိုးအစားနှင့် လိုအပ်ချက်များကို ဖော်ပြထားသော်လည်း လက်ရှိပြင်ဆင်ချက်များကို အတည်ပြုရန်။',
    sourceIndices: [8, 3],
  },
  {
    index: 18, category: 'pas', year: 2026,
    title: 'The Myanmar Passport Law, 2026 (Law No. 19/2026)',
    titleMy: 'မြန်မာနိုင်ငံကူးလက်မှတ်ဥပဒေ၊ ၂၀၂၆ (ဥပဒေအမှတ် ၁၉/၂၀၂၆)',
    status: 'new',
    summaryMy: '၂၀၂၆ မတ် ၁၇ ရက်တွင် ပြဋ္ဌာန်းခဲ့သော နိုင်ငံကူးလက်မှတ်ဥပဒေသစ်ဖြစ်သည်။ အခန်း ၈ ခန်း၊ ပုဒ်မ ၄၇ ခု ပါဝင်ကြောင်း သမ္မတရုံးဝန်ကြီးဌာန သတင်းထုတ်ပြန်ချက်တွင် ဖော်ပြပြီး ပုဒ်မ ၄၇ ဖြင့် Burma Passport Act, 1920 ကို ရုပ်သိမ်းထားသည်။ နောက်ဆုံးနည်းဥပဒေ၊ ကြေညာချက်များကိုလည်း တွဲဖက်စစ်ဆေးရန်။',
    sourceIndices: [10],
  },
];

const source = (
  title: string,
  titleMy: string,
  kind: string,
  kindMy: string,
  date: string,
  dateMy: string,
  url: string,
  note: string,
  noteMy: string
): LegalSourceEntry => ({ title, titleMy, kind, kindMy, date, dateMy, url, note, noteMy });

export const OFFICIAL_SOURCES: LegalSourceEntry[] = [
  source('The Foreigners Act, 1864', 'နိုင်ငံခြားသားများ အက်ဥပဒေ၊ ၁၈၆၄', 'Archival legal index', 'သမိုင်းဝင် ဥပဒေစာရင်း', '1864', '၁၈၆၄', COMPENDIUM_SOURCES[1][1], 'Use the linked Burma Library legislation index to locate the archival act text; current effect has not been established here.', 'Burma Library ဥပဒေစာရင်းမှ သမိုင်းဝင်စာသားကို ရှာဖွေရန်။ လက်ရှိအာဏာသက်ရောက်မှုကို ဤစာရင်းဖြင့် မအတည်ပြုထားပါ။'),
  source('The Burma Extradition Act, 1903/1904', 'မြန်မာနိုင်ငံ လွှဲပြောင်းပေးရေး အက်ဥပဒေ၊ ၁၉၀၃/၁၉၀၄', 'Historical text / repealed', 'သမိုင်းဝင်စာသား / ရုပ်သိမ်းပြီး', '1903–1904', '၁၉၀၃–၁၉၀၄', COMPENDIUM_SOURCES[0][1], 'Listed in the 1961 compendium; repealed by section 42 of the Extradition Law, 2017.', '၁၉၆၁ စုစည်းစာအုပ်တွင် ပါဝင်သည်။ ၂၀၁၇ Extradition Law ပုဒ်မ ၄၂ ဖြင့် ရုပ်သိမ်းထားသည်။'),
  source('The Burma Passport Act, 1920', 'မြန်မာနိုင်ငံကူးလက်မှတ် အက်ဥပဒေ၊ ၁၉၂၀', 'Historical text / repealed', 'သမိုင်းဝင်စာသား / ရုပ်သိမ်းပြီး', '1920', '၁၉၂၀', COMPENDIUM_SOURCES[0][1], 'Historical instrument; section 47 of Myanmar Passport Law 19/2026 repeals the 1920 Act.', 'သမိုင်းဝင်ဥပဒေဖြစ်သည်။ ၂၀၂၆ နိုင်ငံကူးလက်မှတ်ဥပဒေ ပုဒ်မ ၄၇ ဖြင့် ရုပ်သိမ်းထားသည်။'),
  source('The Registration of Foreigners Act, 1940', 'နိုင်ငံခြားသားများ မှတ်ပုံတင်ခြင်း အက်ဥပဒေ၊ ၁၉၄၀', 'Archival English legal text', 'သမိုင်းဝင် အင်္ဂလိပ်ဥပဒေစာသား', '28 Mar 1940', '၁၉၄၀ မတ် ၂၈', COMPENDIUM_SOURCES[2][1], 'Burma Act VII, 1940. Archival copy; check later amendments and current rules.', 'Burma Act VII, 1940 ဖြစ်သည်။ သမိုင်းဝင်မိတ္တူဖြစ်၍ နောက်ပိုင်းပြင်ဆင်ချက်နှင့် လက်ရှိနည်းဥပဒေများကို စစ်ဆေးရန်။'),
  source('The Burma Immigration (Emergency Provisions) Act, 1947', 'လူဝင်မှုကြီးကြပ်ရေး (အရေးပေါ်ပြဋ္ဌာန်းချက်များ) အက်ဥပဒေ၊ ၁၉၄၇', 'Archival English legal text', 'သမိုင်းဝင် အင်္ဂလိပ်ဥပဒေစာသား', '1947', '၁၉၄၇', COMPENDIUM_SOURCES[3][1], 'Historical text copy. The 2014 Permanent Residence Rules cite section 16 as their enabling provision.', 'သမိုင်းဝင်စာသားမိတ္တူဖြစ်သည်။ ၂၀၁၄ အမြဲတမ်းနေထိုင်ခွင့်စည်းမျဉ်းက ပုဒ်မ ၁၆ ကို အခြေခံထားသည်။'),
  source('The Transfer of Immovable Property Restriction Act, 1947', 'မရွှေ့မပြောင်းနိုင်သော ပစ္စည်း လွှဲပြောင်းခြင်း ကန့်သတ်ရေး အက်ဥပဒေ၊ ၁၉၄၇', 'Historical text / repealed', 'သမိုင်းဝင်စာသား / ရုပ်သိမ်းပြီး', '1947', '၁၉၄၇', COMPENDIUM_SOURCES[11][1], 'Section 19 of the 1987 Law repeals the 1947 Act; source is a convenience translation.', '၁၉၈၇ ဥပဒေ ပုဒ်မ ၁၉ ဖြင့် ရုပ်သိမ်းထားကြောင်း ဖော်ပြသည်။ လင့်ခ်သည် အာမခံမပေးထားသော အဆင်ပြေဘာသာပြန်မိတ္တူဖြစ်သည်။'),
  source('The Union Citizenship Act, 1948', 'ပြည်ထောင်စုနိုင်ငံသား အက်ဥပဒေ၊ ၁၉၄၈', 'Archival legal text / repealed', 'သမိုင်းဝင်ဥပဒေစာသား / ရုပ်သိမ်းပြီး', '31 Dec 1948', '၁၉၄၈ ဒီဇင်ဘာ ၃၁', COMPENDIUM_SOURCES[12][1], 'Government of the Union of Burma Act No. 66 of 1948; repealed by section 76 of the 1982 Citizenship Law.', 'ပြည်ထောင်စုမြန်မာနိုင်ငံအစိုးရ အက်ဥပဒေအမှတ် ၆၆/၁၉၄၈ ဖြစ်သည်။ ၁၉၈၂ ဥပဒေ ပုဒ်မ ၇၆ ဖြင့် ရုပ်သိမ်းထားသည်။'),
  source('The Union Citizenship (Election) Act, 1948', 'ပြည်ထောင်စုနိုင်ငံသား ရွေးချယ်မှု အက်ဥပဒေ၊ ၁၉၄၈', 'Historical legal reference / repealed', 'သမိုင်းဝင်ဥပဒေ / ရုပ်သိမ်းပြီး', '1948', '၁၉၄၈', COMPENDIUM_SOURCES[0][1], 'Listed in the 1961 compendium; repealed by section 76 of the 1982 Citizenship Law.', '၁၉၆၁ စုစည်းစာအုပ်တွင် စာရင်းသွင်းထားသည်။ ၁၉၈၂ ဥပဒေ ပုဒ်မ ၇၆ ဖြင့် ရုပ်သိမ်းထားသည်။'),
  source('The Registration of Foreigners Rules, 1948', 'နိုင်ငံခြားသား မှတ်ပုံတင်ခြင်း နည်းဥပဒေများ၊ ၁၉၄၈', 'Historical rule reference', 'သမိုင်းဝင် နည်းဥပဒေစာရင်း', '1948', '၁၉၄၈', COMPENDIUM_SOURCES[0][1], 'Referenced in the 1961 compendium and as rules under the 1940 Act; verify current validity.', '၁၉၆၁ စုစည်းစာအုပ်တွင် ဖော်ပြထားသည်။ လက်ရှိအာဏာသက်ရောက်မှုကို စစ်ဆေးရန်။'),
  source('The Burma Passport Rules, 1948', 'မြန်မာနိုင်ငံကူးလက်မှတ် နည်းဥပဒေများ၊ ၁၉၄၈', 'Historical rule reference', 'သမိုင်းဝင် နည်းဥပဒေစာရင်း', '1948', '၁၉၄၈', COMPENDIUM_SOURCES[0][1], 'Listed in the 1961 compendium; check whether replaced under the 2026 Passport Law and later notifications.', '၁၉၆၁ စုစည်းစာအုပ်တွင် ပါဝင်သည်။ ၂၀၂၆ ဥပဒေနှင့် နောက်ဆက်တွဲကြေညာချက်များအရ အစားထိုးထားခြင်းရှိမရှိ စစ်ဆေးရန်။'),
  source('The Union Citizenship Regulations, 1949', 'ပြည်ထောင်စုနိုင်ငံသား စည်းမျဉ်းများ၊ ၁၉၄၉', 'Historical rule reference', 'သမိုင်းဝင် စည်းမျဉ်းစာရင်း', '1949', '၁၉၄၉', COMPENDIUM_SOURCES[0][1], 'Listed in the 1961 compendium; do not assume continuing effect after subsequent citizenship legislation.', '၁၉၆၁ စုစည်းစာအုပ်တွင် ပါဝင်သည်။ နောက်ပိုင်းနိုင်ငံသားဥပဒေများကြောင့် ဆက်လက်အာဏာရှိသည်ဟု မယူဆရန်။'),
  source('The Residents of Burma Registration Act, 1949', 'မြန်မာနိုင်ငံ နေထိုင်သူများ မှတ်ပုံတင်ရေး အက်ဥပဒေ၊ ၁၉၄၉', 'Unofficial English translation', 'တရားဝင်မဟုတ်သော အင်္ဂလိပ်ဘာသာပြန်', '1949', '၁၉၄၉', COMPENDIUM_SOURCES[4][1], 'Burma Library labels this an unofficial translation. Check the original Gazette and subsequent legislation.', 'Burma Library က unofficial translation ဟု ဖော်ပြထားသည်။ မူရင်းပြန်တမ်းနှင့် နောက်ပိုင်းဥပဒေများကို စစ်ဆေးရန်။'),
  source('The Burma Immigration (Detention) Rules, 1951', 'လူဝင်မှုကြီးကြပ်ရေး ထိန်းသိမ်းခြင်း နည်းဥပဒေများ၊ ၁၉၅၁', 'Historical rule reference', 'သမိုင်းဝင် နည်းဥပဒေစာရင်း', '1951', '၁၉၅၁', COMPENDIUM_SOURCES[0][1], 'Listed in the 1961 compendium. Current effect and safeguards must be checked against later laws and instructions.', '၁၉၆၁ စုစည်းစာအုပ်တွင် ပါဝင်သည်။ နောက်ပိုင်းဥပဒေနှင့် ညွှန်ကြားချက်များအရ လက်ရှိအာဏာနှင့် အကာအကွယ်များကို စစ်ဆေးရန်။'),
  source('The Residents of Burma Registration Rules, 1951', 'မြန်မာနိုင်ငံ နေထိုင်သူများ မှတ်ပုံတင်ရေး နည်းဥပဒေများ၊ ၁၉၅၁', 'Unofficial English translation', 'တရားဝင်မဟုတ်သော အင်္ဂလိပ်ဘာသာပြန်', '1951', '၁၉၅၁', COMPENDIUM_SOURCES[5][1], 'Burma Library labels this an unofficial translation. Archival text only; verify current rules.', 'Burma Library က unofficial translation ဟု ဖော်ပြထားသည်။ သမိုင်းဝင်စာသားအဖြစ်သာ အသုံးပြုပြီး လက်ရှိနည်းဥပဒေကို စစ်ဆေးရန်။'),
  source('The Transfer of Immovable Property Restriction Rules, 1956', 'မရွှေ့မပြောင်းနိုင်သော ပစ္စည်း လွှဲပြောင်းခြင်း ကန့်သတ်ရေး နည်းဥပဒေများ၊ ၁၉၅၆', 'Historical rule reference / repealed', 'သမိုင်းဝင်နည်းဥပဒေ / ရုပ်သိမ်းပြီး', '1956', '၁၉၅၆', COMPENDIUM_SOURCES[11][1], 'Section 19 of the 1987 Law expressly repeals the 1956 Rules.', '၁၉၈၇ ဥပဒေ ပုဒ်မ ၁၉ တွင် ၁၉၅၆ နည်းဥပဒေများကို ရုပ်သိမ်းထားသည်။'),
  source('The Burma Citizenship Law, 1982', 'မြန်မာနိုင်ငံသားဥပဒေ၊ ၁၉၈၂', 'English translation / Refworld', 'အင်္ဂလိပ်ဘာသာပြန် / Refworld', '15 Oct 1982', '၁၉၈၂ အောက်တိုဘာ ၁၅', COMPENDIUM_SOURCES[6][1], 'Pyithu Hluttaw Law No. 4 of 1982. The linked English text is a translation; consult the authenticated Myanmar text.', 'ပြည်သူ့လွှတ်တော် ဥပဒေအမှတ် ၄/၁၉၈၂ ဖြစ်သည်။ လင့်ခ်ရှိ အင်္ဂလိပ်စာသားသည် ဘာသာပြန်ဖြစ်၍ မြန်မာမူရင်းကို အသုံးပြုရန်။'),
  source('The Myanmar Citizenship Rules, 1983', 'မြန်မာနိုင်ငံသား နည်းဥပဒေများ၊ ၁၉၈၃', 'Archival English copy', 'သမိုင်းဝင် အင်္ဂလိပ်မိတ္တူ', '1983', '၁၉၈၃', COMPENDIUM_SOURCES[7][1], 'Network Myanmar archival copy. Confirm authenticity and later amendments from the Gazette.', 'Network Myanmar သမိုင်းဝင်မိတ္တူဖြစ်သည်။ ပြန်တမ်းမှ မူရင်းနှင့် ပြင်ဆင်ချက်များကို အတည်ပြုရန်။'),
  source('The Permanent Residence of a Foreigner Rules, 2014', 'နိုင်ငံခြားသား အမြဲတမ်းနေထိုင်ခွင့် နည်းဥပဒေများ၊ ၂၀၁၄', 'Ministry notification text copy', 'ဝန်ကြီးဌာနကြေညာချက် စာသားမိတ္တူ', '18 Nov 2014', '၂၀၁၄ နိုဝင်ဘာ ၁၈', COMPENDIUM_SOURCES[8][1], 'Ministry of Immigration and Population Notification No. 1/2014, issued under section 16 of the 1947 Act. Verify amendments and operational notices.', 'လူဝင်မှုကြီးကြပ်ရေးနှင့် ပြည်သူ့အင်အားဝန်ကြီးဌာန ကြေညာချက် ၁/၂၀၁၄၊ ၁၉၄၇ ဥပဒေပုဒ်မ ၁၆ အရ ထုတ်ပြန်သည်။ ပြင်ဆင်ချက်နှင့် လုပ်ငန်းညွှန်ကြားချက်များကို စစ်ဆေးရန်။'),
  source('The Extradition Law, 2017', 'လွှဲပြောင်းပေးရေး ဥပဒေ၊ ၂၀၁၇', 'MFIU English legal text', 'MFIU အင်္ဂလိပ်ဥပဒေစာသား', '21 Jul 2017', '၂၀၁၇ ဇူလိုင် ၂၁', COMPENDIUM_SOURCES[9][1], 'Pyidaungsu Hluttaw Law No. 16 of 2017. Section 42 repeals the Burma Extradition Act, 1903/1904.', 'ပြည်ထောင်စုလွှတ်တော် ဥပဒေအမှတ် ၁၆/၂၀၁၇ ဖြစ်သည်။ ပုဒ်မ ၄၂ ဖြင့် Burma Extradition Act ကို ရုပ်သိမ်းထားသည်။'),
  source('The Myanmar Passport Law, 2026 (Law No. 19/2026)', 'မြန်မာနိုင်ငံကူးလက်မှတ်ဥပဒေ၊ ၂၀၂၆ (ဥပဒေအမှတ် ၁၉/၂၀၂၆)', 'Official Ministry publication', 'ဝန်ကြီးဌာန တရားဝင်ထုတ်ဝေမှု', '17 Mar 2026', '၂၀၂၆ မတ် ၁၇', COMPENDIUM_SOURCES[10][1], 'Published in the Global New Light of Myanmar; the Ministry of the President’s Office reported eight chapters, 47 sections and repeal of the 1920 Act under section 47.', 'Global New Light of Myanmar တွင် ထုတ်ဝေခဲ့သည်။ သမ္မတရုံးဝန်ကြီးဌာနက အခန်း ၈ ခန်း၊ ပုဒ်မ ၄၇ ခုနှင့် ပုဒ်မ ၄၇ ဖြင့် ၁၉၂၀ အက်ဥပဒေ ရုပ်သိမ်းမှုကို အတည်ပြုဖော်ပြထားသည်။'),
  source('The Transfer of Immovable Property Restriction Law, 1987', 'မရွှေ့မပြောင်းနိုင်သော ပစ္စည်း လွှဲပြောင်းခြင်း ကန့်သတ်ရေး ဥပဒေ၊ ၁၉၈၇', 'Convenience translation', 'အဆင်ပြေဘာသာပြန်မိတ္တူ', '16 Mar 1987', '၁၉၈၇ မတ် ၁၆', COMPENDIUM_SOURCES[11][1], 'Pyithu Hluttaw Law No. 1/1987. The publisher warns that translation accuracy is not guaranteed. Section 19 repeals the 1947 Act and 1956 Rules.', 'ပြည်သူ့လွှတ်တော် ဥပဒေအမှတ် ၁/၁၉၈၇ ဖြစ်သည်။ ဘာသာပြန်မှန်ကန်မှု အာမခံမရှိကြောင်း ထုတ်ဝေသူက သတိပေးထားသည်။ ပုဒ်မ ၁၉ ဖြင့် ၁၉၄၇ ဥပဒေနှင့် ၁၉၅၆ နည်းဥပဒေ ရုပ်သိမ်းထားသည်။'),
  source('The Law Relating to Foreigners and Citizenship in Burma (1961)', 'မြန်မာနိုင်ငံရှိ နိုင်ငံခြားသားနှင့် နိုင်ငံသားရေးရာ ဥပဒေစုစည်းစာအုပ် (၁၉၆၁)', 'Historical secondary compilation', 'သမိုင်းဝင် ဥပဒေစုစည်းစာအုပ်', '1961', '၁၉၆၁', COMPENDIUM_SOURCES[0][1], 'A historical compilation and research aid, not a current consolidated code.', 'သမိုင်းဝင်စုစည်းစာအုပ်ဖြစ်ပြီး လက်ရှိဥပဒေကို ပေါင်းစည်းဖော်ပြထားသော မူရင်းပြန်တမ်းမဟုတ်ပါ။'),
  source('Burma Library — Laws relating to nationality, citizenship and immigration', 'Burma Library — နိုင်ငံသားနှင့် လူဝင်မှုကြီးကြပ်ရေး ဥပဒေစာရင်း', 'Archival research catalogue', 'သမိုင်းဝင် သုတေသနစာရင်း', 'Accessed for this index', 'ဤစာရင်းပြုစုရာတွင် ကိုးကား', COMPENDIUM_SOURCES[1][1], 'An archival catalogue for locating scans and historical legal documents; individual documents must be checked separately.', 'သမိုင်းဝင်စာရွက်စာတမ်းများ ရှာဖွေရန် စာရင်းဖြစ်သည်။ စာတမ်းတစ်ခုချင်းစီ၏ မူရင်းနှင့် လက်ရှိအာဏာကို သီးခြားစစ်ဆေးရန်။'),
];

export const LEGAL_TERMS_GLOSSARY: [string, string][] = [
  ['နိုင်ငံသား (Citizen)', 'ဥပဒေအရ နိုင်ငံတစ်နိုင်ငံ၏ နိုင်ငံသားအဖြစ် အသိအမှတ်ပြုခံရသူ။ သက်ဆိုင်ရာနိုင်ငံသားဥပဒေနှင့် အာဏာပိုင်အဖွဲ့၏ ဆုံးဖြတ်ချက်ကို အခြေခံရသည်။'],
  ['ဧည့်နိုင်ငံသား (Associate Citizen)', '၁၉၈၂ နိုင်ငံသားဥပဒေတွင် သီးခြားဖော်ပြထားသော နိုင်ငံသားအမျိုးအစားတစ်ခု။ အခြေအနေတစ်ခုချင်းစီကို မူရင်းဥပဒေနှင့် အတည်ပြုရမည်။'],
  ['နိုင်ငံသားပြုခွင့်ရသူ (Naturalized Citizen)', 'ဥပဒေတွင် သတ်မှတ်ထားသော အရည်အချင်းနှင့် လုပ်ထုံးလုပ်နည်းအရ နိုင်ငံသားပြုခွင့် ရရှိထားသူ။'],
  ['နိုင်ငံခြားသား (Foreigner)', 'သက်ဆိုင်ရာဥပဒေက နိုင်ငံသားမဟုတ်သူအဖြစ် သတ်မှတ်ထားသည့် ပုဂ္ဂိုလ်။ အဓိပ္ပာယ်ဖွင့်ဆိုချက်သည် ဥပဒေအလိုက် ကွဲပြားနိုင်သည်။'],
  ['နေထိုင်သူ မှတ်ပုံတင် (Resident Registration)', 'သက်ဆိုင်ရာဥပဒေနှင့် စည်းမျဉ်းအရ နေထိုင်သူ၏ အချက်အလက်ကို စာရင်းသွင်းသည့် လုပ်ငန်းစဉ်။ လက်ရှိကတ်/စနစ်အမည်ကို မူရင်းညွှန်ကြားချက်ဖြင့် စစ်ဆေးရန်။'],
  ['နိုင်ငံကူးလက်မှတ် (Passport)', 'နိုင်ငံတကာခရီးသွားရာတွင် အသုံးပြုသည့် အစိုးရထုတ် ခရီးသွားအထောက်အထားစာတမ်း။ ထုတ်ပေးမှုနှင့် အသုံးပြုမှုကို လက်ရှိ Passport Law နှင့် နည်းဥပဒေများက သတ်မှတ်သည်။'],
  ['အမြဲတမ်းနေထိုင်ခွင့် (Permanent Residence)', 'သတ်မှတ်ထားသော အရည်အချင်းနှင့် ခွင့်ပြုချက်အရ နိုင်ငံတစ်နိုင်ငံတွင် အမြဲတမ်းနေထိုင်ခွင့်ရသည့် အခြေအနေ။ အလိုအလျောက် နိုင်ငံသားဖြစ်ခြင်းနှင့် မတူပါ။'],
  ['ရုပ်သိမ်းခြင်း (Repeal)', 'ဥပဒေသစ် သို့မဟုတ် ပြဋ္ဌာန်းချက်တစ်ခုက ယခင်ဥပဒေ/နည်းဥပဒေကို အာဏာမရှိတော့စေရန် တိတိကျကျ ပြဋ္ဌာန်းခြင်း။'],
  ['ပြင်ဆင်ခြင်း (Amendment)', 'လက်ရှိဥပဒေ၏ ပုဒ်မ၊ စာသား သို့မဟုတ် အကျိုးသက်ရောက်မှုကို နောက်ထပ်ဥပဒေ/ပြင်ဆင်ချက်ဖြင့် ပြောင်းလဲခြင်း။'],
  ['ပြန်တမ်း (Gazette)', 'ဥပဒေ၊ နည်းဥပဒေ၊ အမိန့်နှင့် အစိုးရကြေညာချက်များကို တရားဝင်ထုတ်ပြန်သည့် အစိုးရစာစောင်။'],
  ['တရားဝင်မဟုတ်သော ဘာသာပြန် (Unofficial Translation)', 'တရားဝင်အတည်ပြုမထားသော ဘာသာပြန်စာသား။ အဓိပ္ပာယ်ဖွင့်ဆိုရာတွင် မူရင်းဘာသာဖြင့် ထုတ်ပြန်ထားသည့် စာတမ်းကို ဦးစားပေးရန်။'],
  ['အာဏာသက်ရောက်မှု စစ်ဆေးရန် (Verify Current Effect)', 'လက်ရှိအာဏာရှိမရှိကို ဤအက်ပ်တွင် အပြီးသတ်မဆုံးဖြတ်ထားခြင်းဖြစ်ပြီး ပြန်တမ်း၊ ပြင်ဆင်ချက်နှင့် သက်ဆိုင်ရာဌာနထံမှ အတည်ပြုရန် လိုအပ်သည်။'],
];
