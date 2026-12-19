import { SERVICE_ICON_PATHS } from "@/app/lib/serviceIconPaths";

/**
 * Canonical UAE service pages — display order matches site navigation.
 * Labels match Word document titles without the "UAE" prefix.
 * href must match the folder name under src/app/uae/
 */
export const UAE_SERVICE_LINKS = [
  {
    label: "Business Setup & Compliance Services",
    href: "/uae/UaeBusinessSetup",
    iconSrc: SERVICE_ICON_PATHS.companyFormation,
    blurb: "Company formation, licences & ongoing corporate compliance",
  },
  {
    label: "Bookkeeping & VAT Services",
    href: "/uae/UaeBookkeeping",
    iconSrc: SERVICE_ICON_PATHS.bookkeeping,
    blurb: "Day-to-day bookkeeping, reconciliations & VAT-ready books",
  },
  {
    label: "Payroll & WPS Services",
    href: "/uae/UaePayroll",
    iconSrc: SERVICE_ICON_PATHS.payroll,
    blurb: "Payroll processing, WPS files & labour compliance support",
  },
  {
    label: "Management Accounts & Financial Reporting Services",
    href: "/uae/UaeManagementAccounts",
    iconSrc: SERVICE_ICON_PATHS.managementReporting,
    blurb: "Monthly packs, KPIs, cash flow & performance insights",
  },
  {
    label: "Corporation Tax Services",
    href: "/uae/UaeCorporateTax",
    iconSrc: SERVICE_ICON_PATHS.taxCompliance,
    blurb: "Corporate tax computations, returns & UAE CT compliance",
  },
  {
    label: "Year-End Accounts & Financial Statement Preparation Services",
    href: "/uae/UaeYearEndAccount",
    iconSrc: SERVICE_ICON_PATHS.statutoryAccounts,
    blurb: "Year-end accounts, financial statements & audit working papers",
  },
  {
    label: "VAT Advisory & Compliance Services",
    href: "/uae/UaeVat",
    iconSrc: SERVICE_ICON_PATHS.taxCompliance,
    blurb: "VAT returns, FTA compliance & advisory support",
  },
  {
    label: "Virtual CFO & Advisory Services",
    href: "/uae/UaeVirtualCfo",
    iconSrc: SERVICE_ICON_PATHS.virtualCfo,
    blurb: "Cash flow, forecasting, KPIs & strategic financial advisory",
  },
];
