import { UK_COMPANY_FORMATION_ICON_PATHS as FORMATION_ICONS } from "@/app/uk/companyFormationIconPaths";
import { UK_BOOKKEEPING_ICON_PATHS as BOOKKEEPING_ICONS } from "@/app/uk/ukBookkeepingIconPaths";
import { SERVICE_ICON_PATHS } from "@/app/lib/serviceIconPaths";

/**
 * UK Software Expertise — exact tool lists for each UK service page.
 * Keys must match LOGO_MAP in IcondisplayScreen.jsx (lowercase).
 */

export const UK_COMPANY_FORMATION_SOFTWARE = [
  {
    heading: "COMPANY SECRETARIAL SOFTWARE",
    iconSrc: FORMATION_ICONS.companySecretarialSoftware,
    logos: [
      "iris", 
      "taxcalc",
      "kuberno",
      "online filings",
      "vistra",
      "thomson reuters onvio",
      "senta",
    ],
  },
  {
    heading: "ACCOUNTING SOFTWARE",
    iconSrc: FORMATION_ICONS.accountingSoftware,
    logos: [
      "xero",
      "quickbooks online",
      "sage accounting",
      "freeagent",
      "kashflow",
      "zoho books",
      "pandle",
      "quickfile",
    ],
  },
  {
    heading: "WORKFLOW & DOCUMENT MANAGEMENT TOOLS",
    iconSrc: FORMATION_ICONS.workflowDocuments,
    logos: [ 
      "microsoft 365",
      "docusign",
      "karbon",
      "taxdome",
      "brightmanager",
      "fyi",
      "approvalmax",
    ],
  },
];

export const UK_PAYROLL_SOFTWARE = [
  {
    heading: "PAYROLL SOFTWARE",
    iconSrc: SERVICE_ICON_PATHS.payroll,
    logos: [
      "brightpay",
      "sage payroll",
      "xero payroll",
      "quickbooks payroll",
      "iris staffology payroll",
      "moneysoft payroll manager",
      "payfit",
      "moorepay",
    ],
  },
  {
    heading: "PENSION PLATFORMS",
    iconSrc: BOOKKEEPING_ICONS.documentCertificate,
    logos: [
      "nest",
      "the people's pension",
      "smart pension",
      "aviva",
      "now: pensions",
      "legal & general",
      "cushon",
      "aegon",
    ],
  },
  {
    heading: "ACCOUNTING & WORKFLOW TOOLS",
    iconSrc: BOOKKEEPING_ICONS.documentProcessing,
    logos: [
      "xero",
      "quickbooks online",
      "sage accounting",
      "dext",
      "approvalmax",
      "microsoft sharepoint",
      "karbon",
      "taxdome",
    ],
  },
];

export const UK_VAT_SOFTWARE = [
  {
    heading: "ACCOUNTING SOFTWARE",
    iconSrc: BOOKKEEPING_ICONS.accountingAndBookkeeping,
    logos: [
      "xero",
      "quickbooks online",
      "sage accounting",
      "freeagent",
      "zoho books",
      "kashflow",
      "quickfile",
      "pandle",
    ],
  },
  {
    heading: "MTD & VAT COMPLIANCE PLATFORMS",
    iconSrc: SERVICE_ICON_PATHS.vatCompliance,
    logos: [
      "vat filer",
      "taxcalc",
      "avalara",
      "sovos",
      "taxfiler",
      "gosimpletax",
      "btcsoftware",
      "capium",
    ],
  },
  {
    heading: "SUPPORTING TOOLS",
    iconSrc: BOOKKEEPING_ICONS.documentProcessing,
    logos: [
      "dext",
      "autoentry",
      "hubdoc",
      "approvalmax",
      "gocardless",
      "stripe",
      "microsoft excel",
      "zapier",
    ],
  },
];

export const UK_PERSONAL_TAX_SOFTWARE = [
  {
    heading: "PERSONAL TAX SOFTWARE",
    iconSrc: SERVICE_ICON_PATHS.taxCompliance,
    logos: [
      "taxcalc",
      "iris personal tax",
      "btcsoftware",
      "cch personal tax",
      "thomson reuters digita",
      "taxfiler",
      "gosimpletax",
      "xero tax",
    ],
  },
  {
    heading: "ACCOUNTING SOFTWARE",
    iconSrc: BOOKKEEPING_ICONS.accountingSoftware,
    logos: [
      "xero",
      "quickbooks online",
      "sage accounting",
      "freeagent",
      "zoho books",
      "kashflow",
      "pandle",
      "quickfile",
    ],
  },
  {
    heading: "DOCUMENTS & WORKFLOW TOOLS",
    iconSrc: BOOKKEEPING_ICONS.documentProcessing,
    logos: [
      "microsoft sharepoint",
      "microsoft 365",
      "docusign",
      "taxdome",
      "karbon",
      "dext",
      "fyi",
      "adobe acrobat",
    ],
  },
];

export const UK_BOOKKEEPING_SOFTWARE = [
  {
    heading: "ACCOUNTING SOFTWARE",
    iconSrc: BOOKKEEPING_ICONS.accountingSoftware,
    logos: [
      "xero",
      "quickbooks online",
      "sage accounting",
      "freeagent",
      "zoho books",
      "kashflow",
      "pandle",
      "quickfile",
    ],
  },
  {
    heading: "DOCUMENT PROCESSING TOOLS",
    iconSrc: BOOKKEEPING_ICONS.documentProcessing,
    logos: [
      "dext",
      "autoentry",
      "hubdoc",
      "datamolino",
      "paperless",
      "docuclipper",
      "veryfi",
      "microsoft lens",
    ],
  },
  {
    heading: "E-COMMERCE INTEGRATIONS",
    iconSrc: BOOKKEEPING_ICONS.ecommerce,
    logos: [
      "shopify",
      "woocommerce",
      "amazon",
      "ebay",
      "etsy",
      "magento",
      "bigcommerce",
      "tiktok shop",
    ],
  },
  {
    heading: "PAYMENT PLATFORMS",
    iconSrc: BOOKKEEPING_ICONS.paymentPlatforms,
    logos: [
      "stripe",
      "paypal",
      "gocardless",
      "square",
      "sumup",
      "worldpay",
      "revolut business",
      "mollie",
    ],
  },
];

export const UK_MANAGEMENT_ACCOUNTS_SOFTWARE = [
  {
    heading: "ACCOUNTING PLATFORMS",
    iconSrc: BOOKKEEPING_ICONS.accountingAndBookkeeping,
    logos: [
      "xero",
      "quickbooks online",
      "sage accounting",
      "freeagent",
      "zoho books",
      "kashflow",
      "netsuite",
      "microsoft dynamics 365 business central",
    ],
  },
  {
    heading: "REPORTING & DASHBOARD TOOLS",
    iconSrc: SERVICE_ICON_PATHS.managementReporting,
    logos: [
      "fathom",
      "futrli",
      "spotlight reporting",
      "power bi",
      "syft analytics",
      "jirav",
      "liveplan",
      "qvinci",
    ],
  },
];

export const UK_YEAR_END_SOFTWARE = [
  {
    heading: "ACCOUNTS PRODUCTION SOFTWARE",
    iconSrc: SERVICE_ICON_PATHS.statutoryAccounts,
    logos: [
      "iris accounts production",
      "cch accounts production",
      "taxcalc accounts production",
      "btcsoftware",
      "caseware",
      "sage accounts production",
      "digita accounts production",
      "capium",
    ],
  },
  {
    heading: "CORPORATION TAX SOFTWARE",
    iconSrc: SERVICE_ICON_PATHS.taxCompliance,
    logos: [
      "iris corporation tax",
      "cch corporation tax",
      "btcsoftware",
      "taxcalc corporation tax",
      "thomson reuters",
      "sage corporation tax",
      "capium corporation tax",
      "xero tax",
    ],
  },
  {
    heading: "SUPPORTING TOOLS",
    iconSrc: BOOKKEEPING_ICONS.documentProcessing,
    logos: [
      "microsoft excel",
      "dext",
      "approvalmax",
      "docusign",
      "microsoft sharepoint",
      "karbon",
      "taxdome",
      "fyi",
    ],
  },
];

export const UK_ADVISORY_SOFTWARE = [
  {
    heading: "ACCOUNTING SOFTWARE",
    iconSrc: BOOKKEEPING_ICONS.accountingSoftware,
    logos: [
      "xero",
      "quickbooks online",
      "sage accounting",
      "freeagent",
      "zoho books",
      "netsuite",
      "microsoft dynamics 365 business central",
      "sage intacct",
    ],
  },
  {
    heading: "REPORTING & FORECASTING SOFTWARE",
    iconSrc: SERVICE_ICON_PATHS.managementReporting,
    logos: [
      "fathom",
      "futrli",
      "spotlight reporting",
      "float",
      "jirav",
      "liveplan",
      "power bi",
      "syft analytics",
    ],
  },
  {
    heading: "WORKFLOW & COLLABORATION TOOLS",
    iconSrc: BOOKKEEPING_ICONS.documentProcessing,
    logos: [
      "microsoft teams",
      "microsoft sharepoint",
      "microsoft 365",
      "karbon",
      "taxdome",
      "asana",
      "clickup",
      "slack",
    ],
  },
];
