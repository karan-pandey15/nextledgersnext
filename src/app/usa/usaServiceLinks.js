import { SERVICE_ICON_PATHS } from "@/app/lib/serviceIconPaths";

/**
 * Canonical USA service pages — display order matches site navigation.
 * href must match the folder name under src/app/usa/
 */
export const USA_SERVICE_LINKS = [
  {
    label: "Bookkeeping & Outsourced Accounting Services",
    href: "/usa/UsaBookkeeping",
    iconSrc: SERVICE_ICON_PATHS.bookkeeping,
    blurb: "Day-to-day bookkeeping, reconciliations & outsourced accounting",
  },
  {
    label: "Accounting Cleanup, Catch-Up Bookkeeping & Accounts Payable/Receivable (AP/AR) Services",
    href: "/usa/UsaAccountingCleanup",
    iconSrc: SERVICE_ICON_PATHS.accountingCleanup,
    blurb: "Catch-up books, cleanups & accounts receivable/payable support",
  },
  {
    label: "Payroll Processing & Payroll Tax Services",
    href: "/usa/UsaPayroll",
    iconSrc: SERVICE_ICON_PATHS.payroll,
    blurb: "Payroll runs, payroll tax filings & employee support",
  },
  {
    label: "Management Accounting & Virtual CFO Services",
    href: "/usa/UsaManagementAccounting",
    iconSrc: SERVICE_ICON_PATHS.virtualCfo,
    blurb: "Management packs, forecasting & virtual CFO support",
  },
  {
    label: "Sales Tax Compliance & Filing Services",
    href: "/usa/UsaSalesTax",
    iconSrc: SERVICE_ICON_PATHS.taxCompliance,
    blurb: "Sales tax returns, nexus tracking & multi-state filings",
  },
  {
    label: "Corporate Tax Preparation & Compliance Services",
    href: "/usa/UsaCorporateTax",
    iconSrc: SERVICE_ICON_PATHS.taxCompliance,
    blurb: "Corporate tax returns, filings & ongoing compliance support",
  },
  {
    label: "Individual Tax Preparation Services",
    href: "/usa/UsaIndividualTax",
    iconSrc: SERVICE_ICON_PATHS.taxCompliance,
    blurb: "Form 1040 preparation, entrepreneurs & personal tax support",
  },
  {
    label: "Year-End Accounts & Financial Statement Preparation Services",
    href: "/usa/UsaYearEndAccounts",
    iconSrc: SERVICE_ICON_PATHS.statutoryAccounts,
    blurb: "Year-end accounts, financial statements & closing support",
  },
];
