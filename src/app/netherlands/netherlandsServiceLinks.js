import { SERVICE_ICON_PATHS } from "@/app/lib/serviceIconPaths";

/**
 * Canonical Netherlands service pages — display order matches site navigation.
 * Labels omit the "Netherlands" prefix. href folder names also omit country text.
 * href must match the folder name under src/app/netherlands/
 */
export const NETHERLANDS_SERVICE_LINKS = [
  {
    label: "Bookkeeping Services",
    href: "/netherlands/Bookkeeping",
    iconSrc: SERVICE_ICON_PATHS.bookkeeping,
    blurb: "Transaction processing, reconciliations & VAT-ready books",
  },
  {
    label: "Corporate Income Tax Services",
    href: "/netherlands/CorporateTax",
    iconSrc: SERVICE_ICON_PATHS.taxCompliance,
    blurb: "Corporate tax computations, returns & Belastingdienst compliance",
  },
  {
    label: "Management Accounting & Virtual CFO Services",
    href: "/netherlands/ManagementAccounts",
    iconSrc: SERVICE_ICON_PATHS.virtualCfo,
    blurb: "Monthly packs, forecasting, KPIs & virtual CFO support",
  },
  {
    label: "Payroll Processing Services",
    href: "/netherlands/Payroll",
    iconSrc: SERVICE_ICON_PATHS.payroll,
    blurb: "Payroll processing, wage tax & pension scheme support",
  },
  {
    label: "Personal Income Tax Services",
    href: "/netherlands/PersonalTax",
    iconSrc: SERVICE_ICON_PATHS.taxCompliance,
    blurb: "Income tax returns, Box 1–3 reviews & personal tax planning",
  },
  {
    label: "VAT (BTW) Compliance & Filing Services",
    href: "/netherlands/Vat",
    iconSrc: SERVICE_ICON_PATHS.taxCompliance,
    blurb: "BTW returns, Belastingdienst compliance & EU VAT support",
  },
  {
    label: "Year-End Accounts & Financial Statement Preparation Services",
    href: "/netherlands/YearEndAccount",
    iconSrc: SERVICE_ICON_PATHS.statutoryAccounts,
    blurb: "Statutory accounts, Dutch GAAP/IFRS & year-end adjustments",
  },
];
