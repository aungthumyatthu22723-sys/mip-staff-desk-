import type { CaseServiceDef, FunctionalRoleDef, FunctionalRoleId, ServiceId } from '../types.ts';

/**
 * Operational desk templates, reconstructed because this module is absent
 * from the source ZIP. These are generic training/checklist prompts, not
 * authenticated government SOPs or an official staff-rank schedule.
 */

export const CASE_STATUS_OPTIONS: string[] = ['မစစ်ဆေးရသေး', 'စိစစ်ဆဲ', 'အထက်တင်ပြရန်', 'ပြီးစီး', 'ပယ်ဖျက်'];
export const DOC_STATUS_OPTIONS: string[] = ['မစစ်ဆေးရသေး', 'ပြည့်စုံ', 'မပြည့်စုံ', 'အတည်ပြုရန်လို', 'မသက်ဆိုင်'];
export const QUESTION_ANSWERS = ['မစစ်ဆေးရသေး', 'ဟုတ်ကဲ့', 'မဟုတ်ပါ', 'အတည်ပြုရန်လို', 'မသက်ဆိုင်'] as const;

export const OFFICE_TYPES = [
  'မြို့နယ်ရုံး / Township Office',
  'ခရိုင်ရုံး / District Office',
  'တိုင်းဒေသကြီး / ပြည်နယ်ရုံး',
  'ရုံးချုပ် / Head Office',
  'လေဆိပ် / Airport',
  'နယ်စပ်ဂိတ် / Border Post',
  'ဆိပ်ကမ်း / Seaport',
  'အခြား / Other',
];

export const OFFICIAL_MIP_RANKS: {
  id: string; titleMy: string; titleEn: string; tierMy: string; tierEn: string; scopeMy: string;
}[] = [];

const role = (
  id: FunctionalRoleId, titleMy: string, titleEn: string,
  summaryMy: string, summaryEn: string, boundaryMy: string, boundaryEn: string,
  tasksMy: string[], tasksEn: string[]
): FunctionalRoleDef => ({ id, titleMy, titleEn, summaryMy, summaryEn, boundaryMy, boundaryEn, tasksMy, tasksEn });

export const FUNCTIONAL_ROLES: Record<FunctionalRoleId, FunctionalRoleDef> = {
  reception: role('reception','ဧည့်ကြိုနှင့် လက်ခံရေး','Reception & Intake','လျှောက်ထားသူ၏ မေးမြန်းချက်ကို နားထောင်ပြီး လုပ်ငန်းအမျိုးအစား ခွဲခြားရန်။','Receive enquiries and identify the service category.','မူရင်းအထောက်အထားကို မဆုံးဖြတ်ဘဲ သက်ဆိုင်ရာစိစစ်သူထံ လွှဲပေးရန်။','Do not make final identity or eligibility decisions.',['အမည်မပါသော အမှုအညွှန်းဖန်တီးရန်','လိုအပ်သည့် ဝန်ဆောင်မှုကို ရွေးချယ်ရန်','ကိုယ်ရေးအချက်အလက်ကို အနည်းဆုံးသာ မှတ်တမ်းတင်ရန်'],['Create an anonymous case reference','Select the relevant service','Collect only necessary information']),
  case: role('case','အမှုတွဲစီမံရေး','Case Officer','အမှုမှတ်တမ်း၊ မေးမြန်းချက်နှင့် စာရွက်စာတမ်းစာရင်းကို စနစ်တကျ စုစည်းရန်။','Organize case records, intake answers and document checklists.','ဥပဒေအရ အရည်အချင်းပြည့်မီမှုကို ကိုယ်တိုင် အပြီးသတ်မဆုံးဖြတ်ရန်။','Do not make final legal eligibility decisions.',['စာရွက်စာတမ်းစာရင်း စစ်ဆေးရန်','ကွဲလွဲချက်နှင့် မပြည့်စုံမှု မှတ်တမ်းတင်ရန်','နောက်တစ်ဆင့်ဆောင်ရွက်ချက် ရေးသားရန်'],['Check the document checklist','Record discrepancies and missing items','Draft the next action']),
  verifier: role('verifier','အထောက်အထားစိစစ်ရေး','Document Verifier','အထောက်အထားများ၏ ဖတ်ရှုနိုင်မှု၊ တူညီမှုနှင့် အတည်ပြုနိုင်မှုကို စစ်ဆေးရန်။','Review legibility, consistency and verifiability of documents.','မူရင်းအတုအမှန်ကို နည်းပညာ/အာဏာပိုင်အတည်ပြုချက်မရှိဘဲ မကြေညာရန်။','Do not declare a document genuine or forged without authorized verification.',['မူရင်းနှင့် မိတ္တူ နှိုင်းယှဉ်ရန်','ထုတ်ပေးသည့်အာဏာပိုင်ကို စစ်ဆေးရန်','မသေချာလျှင် အထက်တင်ပြရန်'],['Compare original and copy','Check issuing authority','Escalate uncertain documents']),
  supervisor: role('supervisor','ကြီးကြပ်ရေး','Supervisor','လုပ်ငန်းအရည်အသွေး၊ အလုပ်တာဝန်ခွဲဝေမှုနှင့် အထက်တင်ပြချက်များကို ကြီးကြပ်ရန်။','Supervise workflow quality, task allocation and escalations.','တရားဝင်လက်မှတ်ထိုးခွင့်/ဆုံးဖြတ်ခွင့်ကို ခန့်အပ်စာနှင့် လုပ်ပိုင်ခွင့်အမိန့်အတိုင်းသာ အသုံးပြုရန်။','Use approval authority only within formally delegated powers.',['စိစစ်ချက် ပြည့်စုံမှုကြည့်ရန်','လွှဲပြောင်းတင်ပြမှုကို စစ်ရန်','လုံခြုံရေးနှင့် ကိုယ်ရေးအချက်အလက်ကို ကြီးကြပ်ရန်'],['Review completeness','Review referrals','Oversee security and privacy']),
  senior: role('senior','အကြီးတန်း အကြံပေး','Senior Reviewer','ရှုပ်ထွေးသည့်ကိစ္စများတွင် ဥပဒေ/လုပ်ထုံးလုပ်နည်းကို ပြန်လည်စစ်ဆေးရန်။','Review complex matters against authoritative law and procedure.','ကိုးကားချက်မရှိသော အလေ့အထကို ဥပဒေအဖြစ် မတင်ပြရန်။','Do not present undocumented practice as law.',['ကိုးကားရင်းမြစ်နှင့် ပုဒ်မရှာရန်','ပြင်ဆင်ချက်/ရုပ်သိမ်းမှု စစ်ရန်','အမြင်မတူမှုကို စာဖြင့်တင်ပြရန်'],['Locate the applicable legal source','Check amendments and repeals','Document conflicting interpretations']),
  approver: role('approver','ခွင့်ပြုချက်စိစစ်ရေး','Authorized Approver','သတ်မှတ်ထားသော လုပ်ပိုင်ခွင့်အတွင်း အမှုစာရွက်စာတမ်းများကို စစ်ဆေးရန်။','Review case files within delegated authority.','အက်ပ်က အတည်ပြုသူ၏ ဥပဒေ/ရာထူးအာဏာကို မဖန်တီးပေးပါ။','The app does not grant legal or official approval authority.',['လုပ်ပိုင်ခွင့်ကို အတည်ပြုရန်','စိစစ်မှတ်တမ်းဖတ်ရန်','ဆုံးဖြတ်ချက်အကြောင်းပြချက် မှတ်တမ်းတင်ရန်'],['Confirm delegated authority','Review verification notes','Record the decision and reasons']),
  records: role('records','မှတ်တမ်းထိန်းသိမ်းရေး','Records Officer','စာရွက်စာတမ်းနှင့် အီလက်ထရွန်နစ်မှတ်တမ်းများကို စနစ်တကျ ထိန်းသိမ်းရန်။','Maintain organized paper and electronic records.','ထိန်းသိမ်းကာလနှင့် ဖျက်ဆီးမှုကို သက်ဆိုင်ရာမူဝါဒမရှိဘဲ မဆုံးဖြတ်ရန်။','Do not set retention or destruction rules without policy authority.',['ဖိုင်အမည်/အညွှန်းသတ်မှတ်ရန်','ဝင်ထွက်မှတ်တမ်းထားရန်','ဝင်ရောက်ခွင့် ကန့်သတ်ရန်'],['Index records','Maintain access logs','Restrict access appropriately']),
  port: role('port','ဝင်ထွက်စစ်ဆေးရေး','Port / Border Operations','နယ်စပ်၊ လေဆိပ်နှင့် ဆိပ်ကမ်းရှိ စိစစ်ရေးလုပ်ငန်းများကို ပံ့ပိုးရန်။','Support checks at border, airport and seaport locations.','ဝင်ထွက်ခွင့်ဆုံးဖြတ်ချက်ကို တာဝန်အပ်နှင်းထားသောအရာရှိကသာ ဆောင်ရွက်ရန်။','Only duly authorized officers may make entry/exit decisions.',['ခရီးသွားအထောက်အထား စစ်ရန်','စနစ်မှတ်တမ်းနှင့် တိုက်ဆိုင်ရန်','မသေချာပါက တာဝန်ရှိသူထံ တင်ပြရန်'],['Review travel documents','Check system records','Refer exceptions to an authorized officer']),
  hr: role('hr','ဝန်ထမ်းရေးရာ','Human Resources','ဝန်ထမ်းရာထူးအမည်၊ ခန့်အပ်စာနှင့် လုပ်ပိုင်ခွင့်အထောက်အထားကို စီမံရန်။','Manage staff titles, appointment records and delegated authority records.','အတည်မပြုထားသော ရာထူးစာရင်းကို အက်ပ်တွင် တရားဝင်ဟု မသတ်မှတ်ရန်။','Do not treat an unverified rank list in the app as official.',['HR မှတ်တမ်းဖြင့် ရာထူးစစ်ရန်','တာဝန်အပ်နှင်းစာကို စစ်ရန်','ခွင့်ပြုချက်အခန်းကဏ္ဍကို အတည်ပြုရန်'],['Verify titles against HR records','Check delegated-authority documents','Confirm access roles']),
  field: role('field','ကွင်းဆင်းစိစစ်ရေး','Field Verification','ကွင်းဆင်းအချက်အလက်များကို ခွင့်ပြုချက်နှင့် ကိုယ်ရေးအချက်အလက်ကာကွယ်မှုအတိုင်း စုဆောင်းရန်။','Collect field information under authorization and privacy safeguards.','လူပုဂ္ဂိုလ်ကို အန္တရာယ်ဖြစ်စေသည့် စစ်ဆေးမှုကို မပြုလုပ်ရန်။','Do not conduct checks that expose people to harm.',['တာဝန်စာနှင့် စစ်ဆေးမည့်အတိုင်းအတာ စစ်ရန်','လိုအပ်သည့် အချက်အလက်သာ စုဆောင်းရန်','တွေ့ရှိချက်ကို သက်သေပြနိုင်သည့်ပုံစံဖြင့် မှတ်တမ်းတင်ရန်'],['Confirm assignment and scope','Collect only necessary data','Record verifiable observations']),
};

const commonQuestions = [
  'လျှောက်ထားသူ၏ တောင်းဆိုချက်နှင့် ဝန်ဆောင်မှုအမျိုးအစား ကိုက်ညီပါသလား။',
  'မူရင်းအထောက်အထားနှင့် မိတ္တူများကို နှိုင်းယှဉ်စစ်ဆေးပြီးပါသလား။',
  'အမည်၊ မွေးသက္ကရာဇ်နှင့် အခြားအချက်အလက်များ တစ်ညီတစ်ညွတ်ရှိပါသလား။',
  'အတည်ပြုရန်လိုသော ကွဲလွဲချက် သို့မဟုတ် မှတ်တမ်းမရှိမှု ရှိပါသလား။',
];
const commonDocs: [string, string][] = [
  ['သက်ဆိုင်ရာ မူရင်းလျှောက်လွှာ / Application form','သက်ဆိုင်ရာဌာန၏ လက်ရှိပုံစံကိုသာ အသုံးပြုရန် / Use current prescribed form'],
  ['မူရင်းအထောက်အထားနှင့် မိတ္တူ / Original ID and copy','ထုတ်ပေးသည့်အာဏာပိုင်နှင့် အတည်ပြုနိုင်မှုကို စစ်ဆေးရန် / Verify issuing authority'],
  ['သက်ဆိုင်ရာ ထောက်ခံချက် / Supporting evidence','လုပ်ငန်းအမျိုးအစားအလိုက် လိုအပ်ချက်ကို အတည်ပြုရန် / Confirm service-specific requirement'],
];

const service = (id: ServiceId, departmentMy: string, departmentEn: string, titleMy: string, titleEn: string, noteMy: string, noteEn: string, questions = commonQuestions, docs = commonDocs): CaseServiceDef => ({
  id, departmentMy, departmentEn, titleMy, titleEn, questions, docs, noteMy, noteEn,
  steps: [
    'လျှောက်ထားသူ၏ တောင်းဆိုချက်နှင့် သက်ဆိုင်ရာဝန်ဆောင်မှုကို အရင်အတည်ပြုပါ။',
    'မူရင်းအထောက်အထား၊ မိတ္တူနှင့် စနစ်မှတ်တမ်းကို ခွင့်ပြုထားသည့်အတိုင်း နှိုင်းယှဉ်ပါ။',
    'မပြည့်စုံမှု၊ ကွဲလွဲမှုနှင့် ကိုးကားရင်းမြစ်ကို Case Record တွင် မှတ်တမ်းတင်ပါ။',
    'လက်ရှိညွှန်ကြားချက်နှင့် အထက်အရာရှိ၏ အတည်ပြုချက်ရပြီးမှ ဆက်လက်ဆောင်ရွက်ပါ။',
  ],
  escalations: [
    'အမည်၊ မွေးသက္ကရာဇ်၊ မှတ်ပုံတင်/UID အချက်အလက် ကွဲလွဲနေခြင်း',
    'စာရွက်စာတမ်း၏ မူရင်း၊ အတုအမှန် သို့မဟုတ် ထုတ်ပေးသူကို မအတည်ပြုနိုင်ခြင်း',
    'ဥပဒေ၊ လုပ်ထုံးလုပ်နည်း သို့မဟုတ် လုပ်ပိုင်ခွင့်အပေါ် မသေချာခြင်း',
    'လုံခြုံရေး၊ ကိုယ်ရေးအချက်အလက် သို့မဟုတ် လူ့အခွင့်အရေးဆိုင်ရာ အန္တရာယ်ရှိခြင်း',
  ],
});

export const CASE_SERVICES: Record<ServiceId, CaseServiceDef> = {
  csc: service('csc','နိုင်ငံသားစိစစ်ရေး','Citizen Scrutiny','နိုင်ငံသားစိစစ်ရေးကတ်ဆိုင်ရာ','Citizen Scrutiny Card (CSC)','ကတ်ထုတ်ပေးခြင်း၊ ပြင်ဆင်ခြင်းနှင့် မိတ္တူကိစ္စများတွင် လက်ရှိသတ်မှတ်ချက်ကို စစ်ဆေးပါ။','For issuance, correction and replacement, verify current requirements.'),
  citizen: service('citizen','နိုင်ငံသားရေးရာ','Citizenship','နိုင်ငံသားအမျိုးအစားနှင့် လျှောက်ထားမှု','Citizenship Status & Applications','နိုင်ငံသားအမျိုးအစားနှင့် အရည်အချင်းကို သက်ဆိုင်ရာဥပဒေ၊ ပြန်တမ်းနှင့် အာဏာပိုင်ဆုံးဖြတ်ချက်ဖြင့်သာ စစ်ဆေးပါ။','Determine status only against the applicable law and competent-authority decision.'),
  household: service('household','အိမ်ထောင်စုစာရင်း','Household Registration','အိမ်ထောင်စုစာရင်းဆိုင်ရာ','Household Registration','ပြောင်းရွှေ့ခြင်း၊ အမည်ပြောင်းခြင်းနှင့် အိမ်ထောင်စုစာရင်းဆိုင်ရာ လက်ရှိညွှန်ကြားချက်ကို အတည်ပြုပါ။','Verify current instructions for household changes and transfers.'),
  passport: service('passport','နိုင်ငံကူးလက်မှတ်','Passport Services','နိုင်ငံကူးလက်မှတ်ဆိုင်ရာ','Passport Services','၂၀၂၆ Passport Law နှင့် လက်ရှိနည်းဥပဒေ၊ ကြေညာချက်များကို အရင်စစ်ဆေးပါ။','Check the 2026 Passport Law and current implementing rules/notices first.'),
  uid: service('uid','UID နှင့် ကိုယ်ရေးအချက်အလက်','UID & Identity Data','UID မှတ်ပုံတင်နှင့် ကိုက်ညီမှု','UID & Identity Data','UID အချက်အလက်များကို ခွင့်ပြုထားသည့် စနစ်မှသာ တိုက်ဆိုင်စစ်ဆေးပါ။','Use only authorized systems to verify UID details.'),
  foreigner: service('foreigner','နိုင်ငံခြားသားရေးရာ','Foreigner Services','နိုင်ငံခြားသား မှတ်ပုံတင်/နေထိုင်ခွင့်','Foreigner Registration & Stay','နိုင်ငံခြားသားဆိုင်ရာ ဥပဒေ၊ နည်းဥပဒေနှင့် လက်ရှိအမိန့်များကို သက်ဆိုင်ရာရုံးမှ အတည်ပြုပါ။','Confirm the applicable foreigner laws, rules and current notices with the competent office.'),
  airport: service('airport','လေဆိပ်ဝင်ထွက်စစ်ဆေးရေး','Airport Operations','လေဆိပ် ဝင်ထွက်စစ်ဆေးရေး','Airport Immigration Operations','လေဆိပ်ရှိ အတည်ပြုထားသော SOP နှင့် အရာရှိတာဝန်ခွဲဝေမှုကို လိုက်နာပါ။','Follow airport-specific approved SOPs and assigned authority.'),
  border: service('border','နယ်စပ်ဝင်ထွက်စစ်ဆေးရေး','Border Operations','နယ်စပ်ဂိတ် ဝင်ထွက်စစ်ဆေးရေး','Border Immigration Operations','နယ်စပ်ဂိတ်အလိုက် လက်ရှိသတ်မှတ်ချက်နှင့် တာဝန်အပ်နှင်းချက်ကို စစ်ဆေးပါ။','Check current post-specific instructions and delegated authority.'),
  seaport: service('seaport','ဆိပ်ကမ်းဝင်ထွက်စစ်ဆေးရေး','Seaport Operations','ဆိပ်ကမ်း ဝင်ထွက်စစ်ဆေးရေး','Seaport Immigration Operations','သင်္ဘော/ခရီးသည်နှင့် သက်ဆိုင်သည့် လုပ်ထုံးလုပ်နည်းကို လက်ရှိညွှန်ကြားချက်ဖြင့် အတည်ပြုပါ။','Verify vessel and passenger procedures against current instructions.'),
  census: service('census','သန်းခေါင်စာရင်းနှင့် လူဦးရေ','Census & Population','လူဦးရေစာရင်း/သန်းခေါင်စာရင်း','Census & Population Data','သန်းခေါင်စာရင်းကိန်းဂဏန်းများတွင် တိုက်ရိုက်ရေတွက်မှုနှင့် ခန့်မှန်းမှုကို ခွဲခြားဖော်ပြပါ။','Distinguish enumerated counts from statistical estimates.'),
  admin: service('admin','အုပ်ချုပ်ရေးနှင့် မှတ်တမ်း','Administration & Records','ရုံးအုပ်ချုပ်ရေးနှင့် မှတ်တမ်း','Administration & Records','ရုံးတွင်းလုပ်ငန်းနှင့် မှတ်တမ်းထိန်းသိမ်းမှုကို လက်ရှိမူဝါဒအတိုင်း ဆောင်ရွက်ပါ။','Follow current internal policy for administration and records.'),
};
