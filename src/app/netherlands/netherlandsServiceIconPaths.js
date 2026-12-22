import { SERVICE_ICON_PATHS } from "@/app/lib/serviceIconPaths";

export const NETHERLANDS_PAGE_ICON_PATHS = {
  accounting: SERVICE_ICON_PATHS.bookkeeping,
  reporting: SERVICE_ICON_PATHS.managementReporting,
  cfo: SERVICE_ICON_PATHS.virtualCfo,
  tax: SERVICE_ICON_PATHS.taxCompliance,
  payroll: SERVICE_ICON_PATHS.payroll,
  compliance: SERVICE_ICON_PATHS.statutoryCompliance,
  privacy: SERVICE_ICON_PATHS.dataPrivacy,
  assurance: SERVICE_ICON_PATHS.assurance,
  accountManager: SERVICE_ICON_PATHS.dedicatedAccountManager,
  calendar: SERVICE_ICON_PATHS.filingCalendar,
  turnaround: "/images/homepagelogo/21.png",
  cleanup: SERVICE_ICON_PATHS.accountingCleanup,
  documents: SERVICE_ICON_PATHS.companyDocuments,
  growth: SERVICE_ICON_PATHS.businessGrowth,
  insight: "/images/homepagelogo/20.png",
  workflow: SERVICE_ICON_PATHS.howWeWork,
  software: "/images/homepagelogo/15.png",
  business: SERVICE_ICON_PATHS.companyFormation,
  people: SERVICE_ICON_PATHS.stakeholderConfidence,
  partner: "/images/homepagelogo/24.png",
  email: SERVICE_ICON_PATHS.email,
  years: "/images/icon/For%20Service%20Page/9+%20yrs.png",
};

export function netherlandsIconForText(value = "") {
  const text = String(value).toLowerCase();

  if (/privacy|confidential|data handling|gdpr/.test(text)) return NETHERLANDS_PAGE_ICON_PATHS.privacy;
  if (/risk|safe|secure|safeguard|safety|penalt|error|protect|governance/.test(text)) return NETHERLANDS_PAGE_ICON_PATHS.compliance;
  if (/payroll|pension|employee|wage tax|loonheffing|salary|staff cost/.test(text)) return NETHERLANDS_PAGE_ICON_PATHS.payroll;
  if (/btw|vat|belastingdienst|income tax|corporate tax|box\s*[1-3]|tax|cgt|taxable|filing|remittance|deduction/.test(text)) return NETHERLANDS_PAGE_ICON_PATHS.tax;
  if (/review engagement|assurance|audit|quality review|independent review|certification/.test(text)) return NETHERLANDS_PAGE_ICON_PATHS.assurance;
  if (/business setup|company formation|incorporat|trade licen[cs]e|business launch|entity setup/.test(text)) return NETHERLANDS_PAGE_ICON_PATHS.business;
  if (/compliance|regulatory|statutory obligation|governance/.test(text)) return NETHERLANDS_PAGE_ICON_PATHS.compliance;
  if (/reconcil|cleanup|catch-up|backlog|historical|adjustment|correction|close/.test(text)) return NETHERLANDS_PAGE_ICON_PATHS.cleanup;
  if (/deadline|calendar|due date|annual filing|renewal date/.test(text)) return NETHERLANDS_PAGE_ICON_PATHS.calendar;
  if (/software|platform|technology|integration|digital tool/.test(text)) return NETHERLANDS_PAGE_ICON_PATHS.software;
  if (/cash flow|budget|forecast|profit|margin|kpi|performance|working capital|financial visibility|virtual cfo/.test(text)) return NETHERLANDS_PAGE_ICON_PATHS.cfo;
  if (/report|statement|working paper|financial information|balance sheet|trial balance|year-end|year end|management account|statutory account|ifrs|dutch gaap/.test(text)) return NETHERLANDS_PAGE_ICON_PATHS.reporting;
  if (/bookkeep|accounting|ledger|transaction|record|account payable|account receivable/.test(text)) return NETHERLANDS_PAGE_ICON_PATHS.accounting;
  if (/dedicated|team|professional|resource|specialist|cpa-led|account manager/.test(text)) return NETHERLANDS_PAGE_ICON_PATHS.accountManager;
  if (/turnaround|timely|on time|peak season|seasonal/.test(text)) return NETHERLANDS_PAGE_ICON_PATHS.turnaround;
  if (/administrative|workload|pressure/.test(text)) return NETHERLANDS_PAGE_ICON_PATHS.workflow;
  if (/capacity|scale|growth|expand|headcount|profitability/.test(text)) return NETHERLANDS_PAGE_ICON_PATHS.growth;
  if (/decision|insight|planning|strategy|advisory/.test(text)) return NETHERLANDS_PAGE_ICON_PATHS.insight;
  if (/client service|relationship|stakeholder|lender|investor|trusted/.test(text)) return NETHERLANDS_PAGE_ICON_PATHS.people;
  if (/partner|engagement model|white-label|white label/.test(text)) return NETHERLANDS_PAGE_ICON_PATHS.partner;
  if (/business|company|entity/.test(text)) return NETHERLANDS_PAGE_ICON_PATHS.business;

  return NETHERLANDS_PAGE_ICON_PATHS.documents;
}
