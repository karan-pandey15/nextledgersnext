const SOLUTIONS = "/images/icon/Comprehensive%20Solutioins";
const SERVICE = "/images/icon/For%20Service%20Page";
const PROCESS = "/images/icon/How%20we%20fit%20inot%20process-%20Home%20page";

export const UAE_PAGE_ICON_PATHS = {
  accounting: `${SOLUTIONS}/Acc%20%26%20Bkk.png`,
  reporting: `${SOLUTIONS}/Fin%20Rep..png`,
  cfo: `${SOLUTIONS}/CFO.png`,
  tax: `${SOLUTIONS}/TAx%20Prep.png`,
  payroll: `${SOLUTIONS}/Payroll%20HR.png`,
  compliance: "/images/homepagelogo/18.png",
  privacy: `${SERVICE}/GDPR.png`,
  assurance: `${SERVICE}/ISO.png`,
  accountManager: `${SERVICE}/Dedicated%20Account%20manager.png`,
  years: `${SERVICE}/9+%20yrs.png`,
  calendar: "/images/homepagelogo/5.png",
  turnaround: "/images/homepagelogo/21.png",
  cleanup: "/images/homepagelogo/14.png",
  documents: "/images/homepagelogo/13.png",
  growth: "/images/homepagelogo/22.png",
  insight: "/images/homepagelogo/20.png",
  workflow: `${PROCESS}/5.png`,
  software: "/images/homepagelogo/15.png",
  business: "/images/homepagelogo/27.png",
  people: "/images/homepagelogo/4.png",
  partner: "/images/homepagelogo/24.png",
  location: "/images/homepagelogo/26.png",
  phone: "/images/homepagelogo/1.png",
  proposal: "/images/homepagelogo/25.png",
};

export function uaeIconForText(value = "") {
  const text = String(value).toLowerCase();

  if (/privacy|confidential|data handling|gdpr/.test(text)) return UAE_PAGE_ICON_PATHS.privacy;
  if (/risk|safe|secure|safeguard|safety|penalt|error|protect|governance/.test(text)) return UAE_PAGE_ICON_PATHS.compliance;
  if (/payroll|wps|employee|wage|salary|staff cost|labour|labor/.test(text)) return UAE_PAGE_ICON_PATHS.payroll;
  if (/vat|tax|fta|corporate tax|excise|taxable|filing|return|remittance|deduction/.test(text)) return UAE_PAGE_ICON_PATHS.tax;
  if (/review engagement|assurance|audit|quality review|independent review|certification/.test(text)) return UAE_PAGE_ICON_PATHS.assurance;
  if (/business setup|company formation|incorporat|trade licen[cs]e|business launch|entity setup/.test(text)) return UAE_PAGE_ICON_PATHS.business;
  if (/compliance|regulatory|statutory obligation|aml|ubo|esr/.test(text)) return UAE_PAGE_ICON_PATHS.compliance;
  if (/reconcil|cleanup|catch-up|backlog|historical|adjustment|correction|close/.test(text)) return UAE_PAGE_ICON_PATHS.cleanup;
  if (/deadline|calendar|due date|renewal date/.test(text)) return UAE_PAGE_ICON_PATHS.calendar;
  if (/free zone|freezone|mainland|emirate|jurisdiction|cross-border|cross border/.test(text)) return UAE_PAGE_ICON_PATHS.location;
  if (/software|platform|technology|integration|digital tool/.test(text)) return UAE_PAGE_ICON_PATHS.software;
  if (/cash flow|budget|forecast|profit|margin|kpi|performance|working capital|financial visibility|virtual cfo/.test(text)) return UAE_PAGE_ICON_PATHS.cfo;
  if (/report|statement|working paper|financial information|balance sheet|trial balance|year-end|year end|management account|statutory account/.test(text)) return UAE_PAGE_ICON_PATHS.reporting;
  if (/bookkeep|accounting|ledger|transaction|record|account payable|account receivable/.test(text)) return UAE_PAGE_ICON_PATHS.accounting;
  if (/dedicated|team|professional|resource|specialist|cpa-led|account manager/.test(text)) return UAE_PAGE_ICON_PATHS.accountManager;
  if (/turnaround|timely|on time|peak season|seasonal/.test(text)) return UAE_PAGE_ICON_PATHS.turnaround;
  if (/administrative|workload|pressure/.test(text)) return UAE_PAGE_ICON_PATHS.workflow;
  if (/capacity|scale|growth|expand|headcount|profitability/.test(text)) return UAE_PAGE_ICON_PATHS.growth;
  if (/decision|insight|planning|strategy|advisory/.test(text)) return UAE_PAGE_ICON_PATHS.insight;
  if (/client service|relationship|stakeholder|lender|investor|trusted/.test(text)) return UAE_PAGE_ICON_PATHS.people;
  if (/partner|engagement model|white-label|white label/.test(text)) return UAE_PAGE_ICON_PATHS.partner;
  if (/business|company|entity/.test(text)) return UAE_PAGE_ICON_PATHS.business;

  return UAE_PAGE_ICON_PATHS.documents;
}
