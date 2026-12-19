import { SERVICE_ICON_PATHS } from "@/app/lib/serviceIconPaths";

/**
 * Canonical UK service pages — display order matches site navigation.
 * href must match the folder name under src/app/uk/
 */
export const UK_SERVICE_LINKS = [
  {
    label: "Company Formation & Company Secretarial Services",
    href: "/uk/UKCompanyFormation",
    iconSrc: SERVICE_ICON_PATHS.companyFormation,
    blurb: "Incorporation, Companies House & secretarial filings",
  },
  {
    label: "Bookkeeping Services",
    href: "/uk/UkBookkeeping",
    iconSrc: SERVICE_ICON_PATHS.bookkeeping,
    blurb: "Transaction processing, reconciliations & VAT-ready books",
  },
  {
    label: "Payroll & CIS Services",
    href: "/uk/UKPayroll",
    iconSrc: SERVICE_ICON_PATHS.payroll,
    blurb: "Payroll processing, CIS & pension scheme support",
  },
  {
    label: "Management Accounts & Financial Reporting Services",
    href: "/uk/UkManagementAccounts",
    iconSrc: SERVICE_ICON_PATHS.managementReporting,
    blurb: "Monthly packs, KPIs, cash flow & performance insights",
  },
  {
    label: "VAT & Making Tax Digital (MTD) Services",
    href: "/uk/VatServiceuk",
    iconSrc: SERVICE_ICON_PATHS.vatCompliance,
    blurb: "VAT returns, MTD compliance & scheme support",
  },
  {
    label: "Year-End Accounts & Corporation Tax Services",
    href: "/uk/YearEndAccount",
    iconSrc: SERVICE_ICON_PATHS.statutoryAccounts,
    blurb: "Statutory accounts, CT600s & year-end adjustments",
  },
  {
    label: "Personal Tax Services",
    href: "/uk/PersonalTax",
    iconSrc: SERVICE_ICON_PATHS.taxCompliance,
    blurb: "Self Assessment, directors & complex personal tax",
  },
  {
    label: "Business Advisory & Virtual CFO Services",
    href: "/uk/UKBusinessAdvisory",
    iconSrc: SERVICE_ICON_PATHS.virtualCfo,
    blurb: "Forecasting, tax planning & virtual CFO support",
  },
];
