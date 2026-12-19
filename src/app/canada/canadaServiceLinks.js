import { SERVICE_ICON_PATHS } from "@/app/lib/serviceIconPaths";

/**
 * Canonical Canada service pages — display order matches site navigation.
 * href must match the folder name under src/app/canada/
 */
export const CANADA_SERVICE_LINKS = [
  {
    label: "Bookkeeping, Accounting & Financial Cleanup Services",
    href: "/canada/CanadaBookkeeping",
    iconSrc: SERVICE_ICON_PATHS.bookkeeping,
    blurb: "Day-to-day bookkeeping, outsourced accounting & financial cleanup support",
  },
  {
    label: "Payroll Processing Services",
    href: "/canada/CanadaPayroll",
    iconSrc: SERVICE_ICON_PATHS.payroll,
    blurb: "CRA payroll processing, remittances & multi-province payroll",
  },
  {
    label: "Management Accounting, Virtual CFO & Investment Accounting Services",
    href: "/canada/CanadaManagementAccounting",
    iconSrc: SERVICE_ICON_PATHS.virtualCfo,
    blurb: "Management packs, virtual CFO support & investment reporting",
  },
  {
    label: "GST/HST Compliance & CRA Support Services",
    href: "/canada/CanadaGstHst",
    iconSrc: SERVICE_ICON_PATHS.taxCompliance,
    blurb: "GST/HST returns, ITC reviews & multi-province CRA compliance",
  },
  {
    label: "Corporate Tax Filing Services",
    href: "/canada/CanadaCorporateTax",
    iconSrc: SERVICE_ICON_PATHS.taxCompliance,
    blurb: "T2 corporate tax returns, CRA compliance & tax working papers",
  },
  {
    label: "Personal Tax Filing & Tax Preparation Services",
    href: "/canada/CanadaPersonalTax",
    iconSrc: SERVICE_ICON_PATHS.taxCompliance,
    blurb: "T1 preparation, self-employed tax & deduction optimisation",
  },
  {
    label: "Review Engagement, Compliance & Assurance Services",
    href: "/canada/CanadaReviewEngagement",
    iconSrc: SERVICE_ICON_PATHS.assurance,
    blurb: "Review engagement files, analytical procedures & assurance support",
  },
  {
    label: "Year-End Accounts & Financial Statement Preparation Services",
    href: "/canada/CanadaYearEndAccounts",
    iconSrc: SERVICE_ICON_PATHS.statutoryAccounts,
    blurb: "Year-end close, financial statements & CRA-ready reporting",
  },
];
