import { SERVICE_ICON_PATHS } from "@/app/lib/serviceIconPaths";

/**
 * Canonical Singapore service pages — exactly the 7 Word document services.
 * Labels match Word titles without the "Singapore" prefix.
 * href must match the folder name under src/app/singapore/
 */
export const SINGAPORE_SERVICE_LINKS = [
  {
    label: "Bookkeeping Services",
    href: "/singapore/SgBookkeeping",
    iconSrc: SERVICE_ICON_PATHS.bookkeeping,
    blurb: "Day-to-day bookkeeping, reconciliations & catch-up support",
  },
  {
    label: "Outsourced Accounting & Financial Cleanup Services",
    href: "/singapore/SgAccountingCleanup",
    iconSrc: SERVICE_ICON_PATHS.accountingCleanup,
    blurb: "Ledger cleanup, reconciliations & accounting backlog support",
  },
  {
    label: "Payroll Processing & CPF Compliance Services",
    href: "/singapore/SgPayroll",
    iconSrc: SERVICE_ICON_PATHS.payroll,
    blurb: "Payroll processing, CPF calculations & payroll reporting",
  },
  {
    label: "Management Accounts & Virtual CFO Services",
    href: "/singapore/SgManagementAccounts",
    iconSrc: SERVICE_ICON_PATHS.virtualCfo,
    blurb: "Monthly packs, forecasting, KPIs & virtual CFO support",
  },
  {
    label: "GST Compliance & Filing Services",
    href: "/singapore/SgGst",
    iconSrc: SERVICE_ICON_PATHS.taxCompliance,
    blurb: "GST returns, reconciliations, registrations & reviews",
  },
  {
    label: "Corporate Tax Filing Services",
    href: "/singapore/SgCorporateTax",
    iconSrc: SERVICE_ICON_PATHS.taxCompliance,
    blurb: "Tax computations, ECI support & corporate tax compliance",
  },
  {
    label: "Year-End Accounts & Financial Statement Preparation Services",
    href: "/singapore/SgYearEndAccount",
    iconSrc: SERVICE_ICON_PATHS.statutoryAccounts,
    blurb: "Year-end accounts, financial statements & audit working papers",
  },
];
