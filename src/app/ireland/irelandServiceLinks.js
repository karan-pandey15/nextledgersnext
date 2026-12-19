import { SERVICE_ICON_PATHS } from "@/app/lib/serviceIconPaths";

/**
 * Canonical Ireland service pages — display order matches site navigation.
 * Includes VAT & Year-End pages that were missing from the nav.
 * href must match the folder name under src/app/ireland/
 */
export const IRELAND_SERVICE_LINKS = [
  {
    label: "Company Secretarial & CRO Services",
    href: "/ireland/IeCompanySecretarial",
    iconSrc: SERVICE_ICON_PATHS.companyFormation,
    blurb: "Annual returns, statutory registers & CRO filings",
  },
  {
    label: "Bookkeeping Services",
    href: "/ireland/IeBookkeeping",
    iconSrc: SERVICE_ICON_PATHS.bookkeeping,
    blurb: "Day-to-day bookkeeping, reconciliations & catch-up support",
  },
  {
    label: "Management Accounting & Virtual CFO Services",
    href: "/ireland/IeManagementAccounts",
    iconSrc: SERVICE_ICON_PATHS.virtualCfo,
    blurb: "Monthly packs, forecasting, KPIs & virtual CFO support",
  },
  {
    label: "VAT Compliance Services",
    href: "/ireland/IeVat",
    iconSrc: SERVICE_ICON_PATHS.taxCompliance,
    blurb: "VAT returns, reconciliations & Revenue compliance support",
  },
  {
    label: "Corporation Tax Services",
    href: "/ireland/IeCorporateTax",
    iconSrc: SERVICE_ICON_PATHS.taxCompliance,
    blurb: "Company tax returns, computations & Revenue compliance",
  },
  {
    label: "Personal Tax Services",
    href: "/ireland/IePersonalTax",
    iconSrc: SERVICE_ICON_PATHS.taxCompliance,
    blurb: "Form 11/12, CGT, rental income & tax planning support",
  },
  {
    label: "Year-End Accounts & Financial Statement Preparation Services",
    href: "/ireland/IeYearEndAccount",
    iconSrc: SERVICE_ICON_PATHS.statutoryAccounts,
    blurb: "Year-end accounts, financial statements & audit working papers",
  },
];
