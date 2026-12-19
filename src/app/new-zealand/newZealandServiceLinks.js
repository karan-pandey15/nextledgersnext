import { SERVICE_ICON_PATHS } from "@/app/lib/serviceIconPaths";

/**
 * Canonical New Zealand service pages — display order matches site navigation.
 * Includes Bookkeeping, GST & Company Tax that were pending in the nav.
 * href must match the folder name under src/app/new-zealand/
 */
export const NEW_ZEALAND_SERVICE_LINKS = [
  {
    label: "GST Compliance & Filing Services",
    href: "/new-zealand/NzGst",
    iconSrc: SERVICE_ICON_PATHS.taxCompliance,
    blurb: "GST returns, reconciliations, registrations & IRD compliance",
  },
  {
    label: "Bookkeeping Services",
    href: "/new-zealand/NzBookkeeping",
    iconSrc: SERVICE_ICON_PATHS.bookkeeping,
    blurb: "Day-to-day bookkeeping, reconciliations & catch-up support",
  },
  {
    label: "Payroll Processing Services",
    href: "/new-zealand/NzPayroll",
    iconSrc: SERVICE_ICON_PATHS.payroll,
    blurb: "PAYE, KiwiSaver, Payday Filing & leave management",
  },
  {
    label: "Income Tax Return Preparation Services",
    href: "/new-zealand/NzIncomeTax",
    iconSrc: SERVICE_ICON_PATHS.taxCompliance,
    blurb: "Individual, company, trust & partnership tax returns",
  },
  {
    label: "Company Tax Compliance Services",
    href: "/new-zealand/NzCompanyTax",
    iconSrc: SERVICE_ICON_PATHS.taxCompliance,
    blurb: "Company tax returns, computations & IRD compliance",
  },
  {
    label: "Year-End Accounts & Financial Statement Preparation Services",
    href: "/new-zealand/NzYearEndAccount",
    iconSrc: SERVICE_ICON_PATHS.statutoryAccounts,
    blurb: "Annual financial statements, adjustments & working papers",
  },
];
