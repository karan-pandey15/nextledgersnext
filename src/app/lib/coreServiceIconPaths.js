import { SERVICE_ICON_PATHS } from "@/app/lib/serviceIconPaths";

export const CORE_SERVICE_ICON_PATHS = {
  accounting: SERVICE_ICON_PATHS.bookkeeping,
  financialReporting: SERVICE_ICON_PATHS.managementReporting,
  managementReporting: "/images/icon/Comprehensive%20Solutioins/Mkt%20Rep.png",
  tax: SERVICE_ICON_PATHS.taxCompliance,
  payroll: SERVICE_ICON_PATHS.payroll,
  compliance: SERVICE_ICON_PATHS.statutoryCompliance,
  privacy: SERVICE_ICON_PATHS.dataPrivacy,
  assurance: SERVICE_ICON_PATHS.assurance,
  calendar: SERVICE_ICON_PATHS.filingCalendar,
  turnaround: "/images/homepagelogo/21.png",
  cleanup: SERVICE_ICON_PATHS.accountingCleanup,
  documents: SERVICE_ICON_PATHS.companyDocuments,
  growth: SERVICE_ICON_PATHS.businessGrowth,
  cfo: SERVICE_ICON_PATHS.virtualCfo,
  insight: "/images/homepagelogo/20.png",
  workflow: SERVICE_ICON_PATHS.howWeWork,
  software: "/images/homepagelogo/15.png",
  business: SERVICE_ICON_PATHS.companyFormation,
  people: SERVICE_ICON_PATHS.stakeholderConfidence,
  partner: "/images/homepagelogo/24.png",
  accountManager: SERVICE_ICON_PATHS.dedicatedAccountManager,
  email: SERVICE_ICON_PATHS.email,
  phone: SERVICE_ICON_PATHS.phone,
  years: "/images/icon/For%20Service%20Page/9+%20yrs.png",
  costTransparency: "/images/homepagelogo/23.png",
};

export function coreServiceIconForText(value = "") {
  const text = String(value).toLowerCase();

  if (/privacy|confidential|data handling|gdpr|pdpa/.test(text)) return CORE_SERVICE_ICON_PATHS.privacy;
  if (/risk|safe|secure|safeguard|safety|penalt|error|protect|governance/.test(text)) return CORE_SERVICE_ICON_PATHS.compliance;
  if (/payroll|employee|wage|salary|pension|hr service|staff cost/.test(text)) return CORE_SERVICE_ICON_PATHS.payroll;
  if (/tax|vat|gst|cgt|filing|taxable|remittance|deduction/.test(text)) return CORE_SERVICE_ICON_PATHS.tax;
  if (/business setup|company formation|incorporat|business launch|entity setup|consulting/.test(text)) return CORE_SERVICE_ICON_PATHS.business;
  if (/assurance|audit|review engagement|quality review|certification|iso|accounting standards/.test(text)) return CORE_SERVICE_ICON_PATHS.assurance;
  if (/compliance|regulatory/.test(text)) return CORE_SERVICE_ICON_PATHS.compliance;
  if (/cleanup|catch-up|backlog|historical|adjustment|correction|reconcil|closing/.test(text)) return CORE_SERVICE_ICON_PATHS.cleanup;
  if (/deadline|calendar|due date|timely|on time|time zone/.test(text)) return CORE_SERVICE_ICON_PATHS.calendar;
  if (/software|platform|technology|integration|digital tool|automation/.test(text)) return CORE_SERVICE_ICON_PATHS.software;
  if (/cash flow|budget|forecast|profit|margin|kpi|working capital|virtual cfo|advisory|strategic financial/.test(text)) return CORE_SERVICE_ICON_PATHS.cfo;
  if (/management reporting/.test(text)) return CORE_SERVICE_ICON_PATHS.managementReporting;
  if (/report|statement|financial information|balance sheet|trial balance|dashboard|analysis|performance|financial insight/.test(text)) return CORE_SERVICE_ICON_PATHS.financialReporting;
  if (/bookkeep|accounting|ledger|transaction|record|invoice|accounts payable|accounts receivable|financial books/.test(text)) return CORE_SERVICE_ICON_PATHS.accounting;
  if (/dedicated|team|professional|resource|specialist|consultant|staff/.test(text)) return CORE_SERVICE_ICON_PATHS.accountManager;
  if (/capacity|scale|growth|expand|headcount|profitability/.test(text)) return CORE_SERVICE_ICON_PATHS.growth;
  if (/decision|insight|planning|strategy/.test(text)) return CORE_SERVICE_ICON_PATHS.insight;
  if (/client service|relationship|stakeholder|lender|investor|trusted/.test(text)) return CORE_SERVICE_ICON_PATHS.people;
  if (/partner|engagement model|white-label|white label/.test(text)) return CORE_SERVICE_ICON_PATHS.partner;
  if (/year|experience/.test(text)) return CORE_SERVICE_ICON_PATHS.years;
  if (/business|company|entity/.test(text)) return CORE_SERVICE_ICON_PATHS.business;

  return CORE_SERVICE_ICON_PATHS.documents;
}
