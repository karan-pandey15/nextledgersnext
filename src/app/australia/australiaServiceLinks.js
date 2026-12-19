import { SERVICE_ICON_PATHS } from "@/app/lib/serviceIconPaths";

/**
 * Canonical Australia service pages — display order matches site navigation.
 * Labels match the Australia service Word document titles (without the "Australia" prefix).
 * href must match the folder name under src/app/australia/
 */
export const AUSTRALIA_SERVICE_LINKS = [
  {
    label: "BAS & GST Compliance Services",
    href: "/australia/AuGstBas",
    iconSrc: SERVICE_ICON_PATHS.taxCompliance,
    blurb: "GST, BAS lodgements & ATO compliance support",
  },
  {
    label: "Bookkeeping Services",
    href: "/australia/AuBookkeeping",
    iconSrc: SERVICE_ICON_PATHS.bookkeeping,
    blurb: "Day-to-day bookkeeping, reconciliations & catch-up support",
  },
  {
    label: "Payroll Processing Services",
    href: "/australia/AuPayroll",
    iconSrc: SERVICE_ICON_PATHS.payroll,
    blurb: "Payroll processing, STP & superannuation support",
  },
  {
    label: "Management Accounting & Virtual CFO Services",
    href: "/australia/AuManagementAccounts",
    iconSrc: SERVICE_ICON_PATHS.virtualCfo,
    blurb: "Monthly packs, forecasting, KPIs & virtual CFO support",
  },
  {
    label: "Income Tax Services",
    href: "/australia/AuIncomeTax",
    iconSrc: SERVICE_ICON_PATHS.taxCompliance,
    blurb: "Individual tax returns, CGT, rental income & tax planning",
  },
  {
    label: "Corporation Tax Services",
    href: "/australia/AuCorporateTax",
    iconSrc: SERVICE_ICON_PATHS.taxCompliance,
    blurb: "Company tax returns, computations & ATO compliance",
  },
  {
    label: "Year-End Accounts & Financial Statement Preparation Services",
    href: "/australia/AuYearEndAccount",
    iconSrc: SERVICE_ICON_PATHS.statutoryAccounts,
    blurb: "Year-end accounts, financial statements & audit working papers",
  },
];
