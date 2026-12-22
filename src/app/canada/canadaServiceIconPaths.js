const SOLUTIONS = "/images/icon/Comprehensive%20Solutioins";
const SERVICE = "/images/icon/For%20Service%20Page";
const PROCESS = "/images/icon/How%20we%20fit%20inot%20process-%20Home%20page";
const TECHNOLOGY = "/images/icon/Below%20Technology%20we%20use---";

export const CANADA_SERVICE_ICON_PATHS = {
  accounting: `${SOLUTIONS}/Acc%20%26%20Bkk.png`,
  reporting: `${SOLUTIONS}/Fin%20Rep..png`,
  cfo: `${SOLUTIONS}/CFO.png`,
  tax: `${SOLUTIONS}/TAx%20Prep.png`,
  payroll: `${SOLUTIONS}/Payroll%20HR.png`,
  compliance: "/images/homepagelogo/18.png",
  privacy: `${SERVICE}/GDPR.png`,
  assurance: `${SERVICE}/ISO.png`,
  people: "/images/homepagelogo/4.png",
  accountManager: `${SERVICE}/Dedicated%20Account%20manager.png`,
  calendar: "/images/homepagelogo/5.png",
  turnaround: "/images/homepagelogo/21.png",
  cleanup: "/images/homepagelogo/14.png",
  documents: "/images/homepagelogo/13.png",
  financialDocument: "/images/homepagelogo/23.png",
  growth: "/images/homepagelogo/22.png",
  insight: "/images/homepagelogo/20.png",
  target: "/images/homepagelogo/7.png",
  software: "/images/homepagelogo/15.png",
  workflow: `${TECHNOLOGY}/4.png`,
  business: "/images/homepagelogo/27.png",
  partner: "/images/homepagelogo/24.png",
  phone: "/images/homepagelogo/1.png",
  proposal: "/images/homepagelogo/25.png",
  location: "/images/homepagelogo/26.png",
  ecommerce: "/images/nexticon/Ecommerce.png",
  process: `${PROCESS}/5.png`,
};

export function canadaIconForText(value = "") {
  const text = String(value).toLowerCase();

  if (/confidential|privacy|data handling|gdpr/.test(text)) return CANADA_SERVICE_ICON_PATHS.privacy;
  if (/risk|safe|secure|penalt|error|control|audit|protect|reassess|governance/.test(text)) return CANADA_SERVICE_ICON_PATHS.compliance;
  if (/payroll|employee|wage|salary|staff costs/.test(text)) return CANADA_SERVICE_ICON_PATHS.payroll;
  if (/tax|gst|hst|cra|itc|t2|deduction|taxable|filing|return|remittance/.test(text)) return CANADA_SERVICE_ICON_PATHS.tax;
  if (/assurance|review engagement|aspe|ifrs|standards|structured review|review process|quality review/.test(text)) return CANADA_SERVICE_ICON_PATHS.assurance;
  if (/reconcil|cleanup|catch-up|backlog|historical|adjustment|correction|close/.test(text)) return CANADA_SERVICE_ICON_PATHS.cleanup;
  if (/deadline|calendar|due date/.test(text)) return CANADA_SERVICE_ICON_PATHS.calendar;
  if (/nexus|province|provincial|cross-border|cross border|multi-jurisdiction/.test(text)) return CANADA_SERVICE_ICON_PATHS.location;
  if (/ecommerce|e-commerce|marketplace|online sales/.test(text)) return CANADA_SERVICE_ICON_PATHS.ecommerce;
  if (/software|platform|technology|integration/.test(text)) return CANADA_SERVICE_ICON_PATHS.software;
  if (/cash flow|budget|forecast|profit|margin|kpi|performance|working capital|financial visibility/.test(text)) return CANADA_SERVICE_ICON_PATHS.cfo;
  if (/report|statement|working paper|financial information|balance sheet|trial balance/.test(text)) return CANADA_SERVICE_ICON_PATHS.reporting;
  if (/bookkeep|accounting|ledger|transaction|record|account payable|account receivable/.test(text)) return CANADA_SERVICE_ICON_PATHS.accounting;
  if (/dedicated|team|professional|resource|specialist|cpa-led/.test(text)) return CANADA_SERVICE_ICON_PATHS.accountManager;
  if (/turnaround|timely|on time|peak season|seasonal/.test(text)) return CANADA_SERVICE_ICON_PATHS.turnaround;
  if (/administrative|workload|pressure/.test(text)) return CANADA_SERVICE_ICON_PATHS.turnaround;
  if (/capacity|scale|growth|expand|headcount|profitability/.test(text)) return CANADA_SERVICE_ICON_PATHS.growth;
  if (/decision|insight|planning|strategy|advisory/.test(text)) return CANADA_SERVICE_ICON_PATHS.insight;
  if (/client service|relationship|stakeholder|lender|investor/.test(text)) return CANADA_SERVICE_ICON_PATHS.people;
  if (/partner|engagement model|white-label|white label/.test(text)) return CANADA_SERVICE_ICON_PATHS.partner;
  if (/business|company|incorporat|entity/.test(text)) return CANADA_SERVICE_ICON_PATHS.business;

  return CANADA_SERVICE_ICON_PATHS.documents;
}
