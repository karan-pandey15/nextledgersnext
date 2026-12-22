"use client";

import UKNavbar from "@/app/components/UKNavbar/UKNavbar";
import { HomeLogoImg } from "@/app/lib/homePageLogos";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import CtaButton from "@/app/components/ui/CtaButton";
import IconDisplayScreen from "@/app/components/ServiceMainPageContent/IcondisplayScreen";
import IndustriesWeSupportGrid from "@/app/components/ServiceMainPageContent/IndustriesWeSupportGrid";
import WhyChooseSplitSection from "@/app/components/ServiceMainPageContent/WhyChooseSplitSection";
import TrustBadgesBar from "@/app/components/ServiceMainPageContent/TrustBadgesBar";
import Footer from "@/app/components/footer/Footer";
import ArtificialIntelligence from "@/app/components/ArtificialIntelligence/ArtificialIntelligence";
import NexaLedAi from "@/app/components/ChatBot/NexaLedAi";
import { BRAND_ORANGE } from "@/app/lib/brandColors";
import { UK_BUSINESS_ADVISORY_INDUSTRIES } from "@/app/uk/ukIndustries";
import { UK_ADVISORY_SOFTWARE } from "@/app/uk/ukSoftwareExpertise";
import { SERVICE_ICON_PATHS } from "@/app/lib/serviceIconPaths";

const ORANGE = BRAND_ORANGE;
const NAVY = "#0B1F3A";
const GREY = "#6B7280";
const PAGE_CREAM = "#FFF9F5";
const PILL_BG = "#FFF4EA";

const trustBadges = [
    { label: "HMRC", sub: "Compliant" },
    { label: "ISO 27001", sub: "Certified" },
    { label: "GDPR", sub: "Compliant" },
    { label: "UK Time Zone", sub: "Overlap" },
    { label: "9+ Years", sub: "Experience" },
    { label: "Dedicated", sub: "Account Manager" },
];

const whyAdvisoryMatters = [
    {
        iconSrc: SERVICE_ICON_PATHS.managementReporting,
        title: "Monitor financial performance",
        description: "Track results regularly so owners stay informed throughout the year.",
    },
    {
        iconSrc: "/images/homepagelogo/22.png",
        title: "Improve profitability",
        description: "Identify margin opportunities and cost pressures before they escalate.",
    },
    {
        iconSrc: SERVICE_ICON_PATHS.virtualCfo,
        title: "Strengthen cash flow management",
        description: "Improve visibility of working capital, inflows, and payment timing.",
    },
    {
        iconSrc: "/images/homepagelogo/7.png",
        title: "Support strategic decision-making",
        description: "Turn financial data into clear recommendations for growth and investment.",
    },
    {
        iconSrc: "/images/homepagelogo/17.png",
        title: "Improve budgeting and forecasting",
        description: "Build reliable budgets, forecasts, and forward-looking plans.",
    },
    {
        iconSrc: SERVICE_ICON_PATHS.taxCompliance,
        title: "Optimise tax efficiency",
        description: "Support proactive tax planning while remaining HMRC compliant.",
    },
    {
        iconSrc: "/images/homepagelogo/20.png",
        title: "Identify business growth opportunities",
        description: "Surface commercial insights that help clients expand with confidence.",
    },
    {
        iconSrc: SERVICE_ICON_PATHS.statutoryCompliance,
        title: "Strengthen financial controls",
        description: "Improve reporting discipline, oversight, and stakeholder confidence.",
    },
    {
        iconSrc: "/images/homepagelogo/4.png",
        title: "Increase stakeholder confidence",
        description: "Deliver clear packs for boards, lenders, investors, and owners.",
    },
];

const advisoryServices = [
    "Monthly Management Accounts Preparation",
    "Financial Performance Reviews",
    "Profit & Loss Analysis",
    "Balance Sheet Reviews",
    "Cash Flow Analysis",
    "KPI Reporting & Dashboard Preparation",
    "Budget vs Actual Analysis",
    "Cost & Margin Analysis",
    "Business Performance Reviews",
    "Working Capital Analysis",
    "Financial Health Checks",
    "Management Reporting Packs",
];

const virtualCfoServices = [
    "Cash Flow Forecasting",
    "Budget Preparation Support",
    "Financial Forecasting",
    "Business Growth Planning",
    "Strategic Financial Planning",
    "Business Performance Analysis",
    "Profitability Improvement Reviews",
    "Financial KPI Monitoring",
    "Board Reporting Support",
    "Investor & Lender Reporting Support",
    "Scenario Planning & Financial Modelling",
    "Financial Decision Support",
];

const taxPlanningServices = [
    "Corporation Tax Planning Support",
    "Director & Shareholder Tax Planning",
    "Business Structure Tax Reviews",
    "Capital Allowance Reviews",
    "Dividend vs Salary Planning Support",
    "VAT Registration Support",
    "VAT Planning & Return Review Support",
    "Capital Gains Tax Planning Support",
    "HMRC Tax Investigation Preparation Support",
    "Tax Health Checks",
    "Tax Planning Working Papers",
    "Client Advisory Support",
];

const startUpServices = [
    "Company Formation Coordination*",
    "Companies House Identity Verification (ID Verification) Support",
    "Director & Shareholder Onboarding Support",
    "Business Structure Guidance",
    "Company Incorporation Documentation Preparation",
    "Corporation Tax Registration Support",
    "PAYE Employer Registration Support",
    "VAT Registration Support",
    "Companies House Compliance Support",
    "Registered Office Documentation Support",
    "New Business Compliance Checklists",
    "Director & Shareholder Compliance Guidance",
];

const budgetingServices = [
    "Annual Budget Preparation",
    "Revenue Forecasting",
    "Expense Forecasting",
    "Cash Flow Forecasting",
    "Scenario Planning Models",
    "Financial Modelling",
    "Growth Planning",
    "Strategic Financial Planning",
];

const performanceServices = [
    "Financial Ratio Analysis",
    "Gross Profit & Margin Analysis",
    "Departmental Performance Reviews",
    "Cost Reduction Analysis",
    "Break-Even Analysis",
    "Business Performance Reporting",
    "Executive Reporting Packs",
    "Strategic Advisory Support",
];

const helpFirmsCapacity = [
    "Expand advisory service offerings",
    "Increase reporting capacity",
    "Improve turnaround times",
    "Deliver higher-value client services",
];

const helpFirmsScale = [
    "Strengthen client relationships",
    "Reduce internal workload",
    "Improve operational efficiency",
    "Scale operations without increasing headcount",
];

const softwareExpertiseLogodata = UK_ADVISORY_SOFTWARE;

const whyChooseCards = [
    { title: "ACCA-Led Advisory Expertise", iconSrc: SERVICE_ICON_PATHS.corporateGovernance },
    { title: "Strategic Financial Planning", iconSrc: "/images/homepagelogo/7.png" },
    { title: "Cash Flow & Profitability Analysis", iconSrc: SERVICE_ICON_PATHS.virtualCfo },
    { title: "Budgeting & Forecasting Support", iconSrc: "/images/homepagelogo/17.png" },
    { title: "Management Reporting & Insights", iconSrc: SERVICE_ICON_PATHS.managementReporting },
    { title: "Scalable Virtual CFO Support", iconSrc: "/images/homepagelogo/22.png" },
];

const partnerTrust = [
    { iconSrc: SERVICE_ICON_PATHS.vatCompliance, label: "100% HMRC Compliant" },
    { iconSrc: SERVICE_ICON_PATHS.dataPrivacy, label: "Secure & Confidential" },
    { iconSrc: SERVICE_ICON_PATHS.stakeholderConfidence, label: "Trusted by UK Accounting Firms" },
];

function Stat({ icon, iconSrc, logo, value, label }) {
    return (
        <div className="flex flex-col items-center gap-1.5 text-center">
            <div className={logo != null ? "flex h-9 w-9 shrink-0 items-center justify-center sm:h-10 sm:w-10" : "flex h-9 w-9 items-center justify-center rounded-full bg-[#FF6A00]/10 text-[#FF6A00] sm:h-10 sm:w-10"}>{logo != null ? <HomeLogoImg n={logo} alt="" /> : iconSrc ? <Image src={iconSrc} alt="" width={36} height={36} className="h-9 w-9 object-contain" /> : icon}</div>
            <div className="text-[15px] font-extrabold leading-none text-[#0B1F3A] sm:text-[17px]">
                {value}
            </div>
            <div className="max-w-[90px] text-[10px] leading-tight text-gray-500 sm:text-[11px]">
                {label}
            </div>
        </div>
    );
}

function DotGrid({ className }) {
    return (
        <div
            className={className}
            aria-hidden="true"
            style={{
                display: "grid",
                gridTemplateColumns: "repeat(5, 4px)",
                gap: 6,
            }}
        >
            {Array.from({ length: 20 }).map((_, i) => (
                <span
                    key={i}
                    style={{
                        width: 3.5,
                        height: 3.5,
                        borderRadius: "50%",
                        background: ORANGE,
                        opacity: 0.45,
                    }}
                />
            ))}
        </div>
    );
}

function CheckPill({ text }) {
    return (
        <li
            className="flex items-center gap-2.5 rounded-xl px-3 py-2.5"
            style={{ background: PILL_BG }}
        >
            <span
                className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full"
                style={{ background: ORANGE }}
            >
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-2.5 w-2.5"
                    stroke="white"
                    strokeWidth={3.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <path d="M20 6 9 17l-5-5" />
                </svg>
            </span>
            <span
                className="text-[11.5px] font-medium leading-snug sm:text-[12px]"
                style={{ color: NAVY }}
            >
                {text}
            </span>
        </li>
    );
}

function ServiceCard({ iconSrc, titleBefore, titleAccent, titleAfter, items }) {
    return (
        <div
            className="flex h-full flex-col rounded-[16px] border border-[#F3E6D8] bg-white p-5 sm:p-6 lg:p-7"
            style={{ boxShadow: "0 8px 28px rgba(15,23,42,0.06)" }}
        >
            <div className="mb-4 flex items-center gap-2.5">
                <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                    style={{ background: PILL_BG, color: ORANGE }}
                >
                    <Image src={iconSrc} alt="" width={36} height={36} className="h-9 w-9 object-contain" />
                </span>
                <h3
                    className="text-[14px] font-bold leading-snug sm:text-[15px]"
                    style={{ color: NAVY }}
                >
                    {titleBefore}
                    <span style={{ color: ORANGE }}>{titleAccent}</span>
                    {titleAfter}
                </h3>
            </div>
            <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-x-3 sm:gap-y-2.5">
                {items.map((item) => (
                    <CheckPill key={item} text={item} />
                ))}
            </ul>
        </div>
    );
}

function MatterCard({ iconSrc, title, description }) {
    return (
        <div
            className="flex items-start gap-3 rounded-[12px] border bg-white px-3.5 py-3.5 transition-shadow duration-200 hover:shadow-[0_6px_16px_rgba(0,0,0,0.06)]"
            style={{
                borderColor: "#EBEBEB",
                boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
            }}
        >
            <span
                className="mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                style={{ background: PILL_BG, color: ORANGE }}
            >
                <Image src={iconSrc} alt="" width={36} height={36} className="h-9 w-9 object-contain" />
            </span>
            <div className="min-w-0 flex-1 text-left">
                <h4 className="text-[13px] font-bold leading-snug" style={{ color: NAVY }}>
                    {title}
                </h4>
                <div
                    className="mb-[7px] mt-[6px] h-[2px] w-[22px] rounded-full"
                    style={{ background: ORANGE }}
                />
                <p className="text-[11.5px] leading-[1.45]" style={{ color: GREY }}>
                    {description}
                </p>
            </div>
        </div>
    );
}

export default function UKBusinessAdvisory() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <main className="relative min-h-screen w-full overflow-x-hidden bg-white">
            <UKNavbar
                isSidebarOpen={isSidebarOpen}
                setIsSidebarOpen={setIsSidebarOpen}
            />

            {/* 1 — Hero */}
            <section
                className="relative w-full overflow-hidden px-4 pb-8 pt-10 sm:px-6 sm:pb-10 sm:pt-12 lg:px-8"
                style={{
                    background:
                        "linear-gradient(165deg, #FFFFFF 0%, #FFF9F5 42%, #FFF4EA 100%)",
                }}
            >
                <div
                    className="pointer-events-none absolute inset-0 opacity-[0.55]"
                    style={{
                        backgroundImage:
                            "radial-gradient(rgba(255, 106, 0,0.18) 1px, transparent 1px)",
                        backgroundSize: "18px 18px",
                    }}
                />
                <div className="pointer-events-none absolute -left-20 top-0 h-64 w-64 rounded-full bg-[#FF6A00]/15 blur-3xl" />
                <div className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-[#0B1F3A]/06 blur-3xl" />
                <div className="pointer-events-none absolute left-1/2 top-1/3 h-40 w-40 -translate-x-1/2 rounded-full bg-[#FF6A00]/10 blur-2xl" />

                <div className="relative mx-auto flex w-full max-w-5xl flex-col justify-center">
                    <div className="flex flex-col items-center px-2 text-center">
                        <span className="mb-3 inline-flex items-center rounded-full border border-[#FF6A00]/25 bg-white px-3 py-1 text-center text-[10px] font-bold uppercase tracking-wide text-[#FF6A00] shadow-sm sm:px-4 sm:text-[11px]">
                            Business Advisory &amp; Virtual CFO
                        </span>

                        <h1 className="max-w-[320px] text-2xl font-extrabold leading-snug text-[#0B1F3A] sm:max-w-3xl sm:text-3xl lg:text-[34px]">
                            UK Business Advisory &amp;{" "}
                            <span className="text-[#FF6A00]">Virtual CFO</span> Outsourcing
                            Services
                        </h1>

                        <p className="mt-2 max-w-xs text-[12.5px] leading-snug text-slate-600 sm:max-w-xl sm:text-[13px] md:text-sm">
                            Reliable Business Advisory &amp; Virtual CFO Support for UK
                            Accounting Firms
                        </p>

                        <div className="my-3 h-[3px] w-10 rounded-full bg-[#FF6A00]" />

                        <div className="flex w-full max-w-xs flex-col items-stretch justify-center gap-2.5 sm:w-auto sm:flex-row sm:items-center sm:gap-3">
                            <CtaButton href="/contact" variant="primary" size="sm">
                                <Image src="/images/homepagelogo/1.png" alt="" width={19} height={19} className="h-[17px] w-[17px] shrink-0 object-contain" />
                                Book a Discovery Call
                            </CtaButton>
                            <CtaButton href="#how-we-work" variant="ghost" size="sm">
                                <Image src={SERVICE_ICON_PATHS.howWeWork} alt="" width={14} height={14} className="h-3 w-3 shrink-0 object-contain" />
                                How We Work
                            </CtaButton>
                        </div>
                    </div>
                    <TrustBadgesBar badges={trustBadges} />
                </div>
            </section>

            {/* 2 — Intro */}
            <section id="how-we-work" className="w-full bg-white">
                <div className="mx-auto max-w-6xl px-4 py-3 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
                        <div>
                            <span className="mb-3 inline-block text-[11px] font-extrabold uppercase tracking-widest text-[#FF6A00]">
                                Outsourcing Partnership
                            </span>

                            <h2 className="mb-3 text-[26px] font-extrabold leading-[1.15] text-[#0B1F3A] sm:text-[30px]">
                                Reliable Business Advisory &amp; Virtual CFO Support for UK
                                Accounting Firms
                            </h2>

                            <div className="mb-5 h-[3px] w-14 rounded-full bg-[#FF6A00]" />

                            <p className="mb-3 text-[13px] leading-relaxed text-gray-500 sm:text-[15px]">
                                Today&apos;s businesses expect far more than compliance and
                                bookkeeping. They rely on their accountants to provide strategic
                                financial guidance, management reporting, cash flow forecasting,
                                budgeting, profitability analysis, commercial insights, tax
                                planning, and business setup support that help them make informed
                                business decisions.
                            </p>

                            <p className="mb-3 text-[13px] leading-relaxed text-gray-500 sm:text-[15px]">
                                As client expectations continue to evolve, UK accounting firms
                                often require additional resources to deliver high-value advisory
                                services while managing increasing workloads.
                            </p>

                            <p className="mb-5 text-[13px] leading-relaxed text-gray-500 sm:text-[15px]">
                                At NextLedgers, we provide dedicated Business Advisory
                                &amp; Virtual CFO support to UK accounting firms, accountancy
                                practices, and business advisory firms. Our white-label outsourcing
                                solutions help firms expand their advisory services, improve
                                reporting efficiency, deliver strategic financial insights, support
                                tax planning engagements, and streamline business setup processes
                                without increasing internal staffing costs.
                            </p>

                            <CtaButton href="/contact" variant="primary" size="md">
                                <Image src="/images/homepagelogo/1.png" alt="" width={22} height={22} className="h-[19px] w-[19px] object-contain" />
                                Book a Discovery Call
                            </CtaButton>
                        </div>

                        <div className="relative pb-10 sm:pb-12">
                            <div className="overflow-hidden rounded-2xl">
                                <Image
                                    src="/images/DSC09901.JPG"
                                    alt="Business advisory and virtual CFO support team"
                                    width={720}
                                    height={480}
                                    className="h-[260px] w-full object-cover sm:h-[320px] lg:h-[340px]"
                                    priority
                                />
                            </div>

                            <div className="absolute bottom-0 left-4 right-4 grid grid-cols-4 gap-2 rounded-xl bg-white px-3 py-4 shadow-lg sm:px-5 sm:py-5">
                                <Stat
                                    logo={4}
                                    value="45+"
                                    label="UK Accounting Firms Supported"
                                />
                                <Stat
                                    logo={15}
                                    value="30+"
                                    label="Software Integrations"
                                />
                                <Stat
                                    iconSrc={SERVICE_ICON_PATHS.vatCompliance}
                                    value="Compliance Focused"
                                    label="HMRC Processes"
                                />
                                <Stat
                                    logo={16}
                                    value="Dedicated"
                                    label="UK Accounting Support Team"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3 — Why Advisory Matters */}
            <section
                className="relative w-full overflow-hidden px-4 py-3 sm:px-6 lg:px-8"
                style={{ background: PAGE_CREAM }}
            >
                <DotGrid className="pointer-events-none absolute right-4 top-6 sm:right-10" />
                <DotGrid className="pointer-events-none absolute bottom-8 left-4 sm:left-8" />

                <div className="relative mx-auto w-full max-w-5xl">
                    <div className="mb-6 flex flex-col items-center text-center">
                        <span
                            className="mb-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-[5px] text-[10px] font-bold uppercase tracking-[0.12em] text-white shadow-sm"
                            style={{ background: ORANGE }}
                        >
                            <Image src="/images/homepagelogo/20.png" alt="" width={16} height={16} className="h-3 w-3 object-contain" />
                            Strategic Financial Leadership
                        </span>

                        <h2
                            className="max-w-3xl text-[22px] font-extrabold leading-tight sm:text-[26px] lg:text-[28px]"
                            style={{ color: NAVY }}
                        >
                            Why{" "}
                            <span style={{ color: ORANGE }}>
                                Business Advisory &amp; Virtual CFO
                            </span>{" "}
                            Services Matter
                        </h2>

                        <p
                            className="mt-2.5 max-w-2xl text-[12.5px] leading-relaxed sm:text-[13.5px]"
                            style={{ color: GREY }}
                        >
                            Business Advisory and Virtual CFO services go beyond statutory
                            compliance by helping business owners understand their financial
                            performance, improve profitability, manage cash flow, optimise tax
                            efficiency, structure their businesses effectively, and make confident
                            strategic decisions.
                        </p>

                        <p
                            className="mt-3 max-w-2xl text-[12.5px] leading-relaxed sm:text-[13.5px]"
                            style={{ color: GREY }}
                        >
                            Virtual CFO services provide ongoing financial leadership without the
                            cost of employing a full-time Finance Director or Chief Financial
                            Officer, allowing businesses to access expert financial guidance as and
                            when required.
                        </p>

                        <div className="mb-4 mt-3.5 flex w-full max-w-md items-center justify-center gap-2.5 sm:max-w-lg">
                            <span
                                className="h-[2px] w-5 shrink-0 rounded-full sm:w-7"
                                style={{ background: ORANGE }}
                            />
                            <span
                                className="text-[12px] font-semibold whitespace-nowrap sm:text-[12.5px]"
                                style={{ color: "#555555" }}
                            >
                                Effective advisory support helps businesses:
                            </span>
                            <span
                                className="h-[2px] w-5 shrink-0 rounded-full sm:w-7"
                                style={{ background: ORANGE }}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-3.5">
                        {whyAdvisoryMatters.map((card) => (
                            <MatterCard key={card.title} {...card} />
                        ))}
                    </div>
                </div>
            </section>

            {/* 4 — Advisory + Virtual CFO services */}
            <section
                className="relative w-full overflow-hidden px-4 py-3 sm:px-6 lg:px-8"
                style={{ background: PAGE_CREAM }}
            >
                <div className="relative mx-auto flex w-full max-w-6xl flex-col">
                    <div className="mb-6 flex flex-col items-center text-center sm:mb-7">
                        <span
                            className="mb-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-[5px] text-[10px] font-bold uppercase tracking-[0.12em] text-white shadow-sm"
                            style={{ background: ORANGE }}
                        >
                            <Image src={SERVICE_ICON_PATHS.accountingCleanup} alt="" width={16} height={16} className="h-3 w-3 object-contain" />
                            Full Services Deliverables
                        </span>

                        <h2
                            className="max-w-3xl text-[22px] font-extrabold leading-tight sm:text-[26px] lg:text-[30px]"
                            style={{ color: NAVY }}
                        >
                            Our{" "}
                            <span style={{ color: ORANGE }}>
                                Business Advisory &amp; Virtual CFO
                            </span>{" "}
                            Services
                        </h2>

                        <p
                            className="mt-2.5 max-w-xl text-[12.5px] leading-relaxed sm:text-[13.5px]"
                            style={{ color: GREY }}
                        >
                            Expand your advisory offering with white-label reporting, forecasting,
                            and financial leadership support.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-2 lg:gap-8 xl:gap-10">
                        <ServiceCard
                            iconSrc={SERVICE_ICON_PATHS.managementReporting}
                            titleBefore="Our Business "
                            titleAccent="Advisory"
                            titleAfter=" Services Include"
                            items={advisoryServices}
                        />
                        <div className="relative min-h-[240px] overflow-hidden rounded-[24px] shadow-[0_12px_40px_rgba(15,39,74,0.08)] sm:min-h-[280px] sm:rounded-[28px] lg:min-h-full">
                            <Image
                                src="/images/DSC09781.JPG"
                                alt="Business advisory services support"
                                fill
                                className="object-cover object-center"
                                sizes="(max-width: 1024px) 100vw, 50vw"
                            />
                        </div>
                    </div>

                    <div className="mt-5 grid grid-cols-1 items-stretch gap-5 lg:mt-8 lg:grid-cols-2 lg:gap-8 xl:gap-10">
                        <div className="relative order-2 min-h-[240px] overflow-hidden rounded-[24px] shadow-[0_12px_40px_rgba(15,39,74,0.08)] sm:min-h-[280px] sm:rounded-[28px] lg:order-1 lg:min-h-full">
                            <Image
                                src="/images/bgimage.JPG"
                                alt="Virtual CFO services support"
                                fill
                                className="object-cover object-center"
                                sizes="(max-width: 1024px) 100vw, 50vw"
                            />
                        </div>
                        <div className="order-1 lg:order-2">
                            <ServiceCard
                                iconSrc={SERVICE_ICON_PATHS.virtualCfo}
                                titleBefore="Our Virtual "
                                titleAccent="CFO"
                                titleAfter=" Services Include"
                                items={virtualCfoServices}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* 5 — Tax Planning */}
            <section className="relative w-full overflow-hidden bg-white px-4 py-3 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-6xl">
                    <div className="mb-6 text-center">
                        <span
                            className="mb-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-[5px] text-[10px] font-bold uppercase tracking-[0.12em]"
                            style={{ background: PILL_BG, color: ORANGE }}
                        >
                            <Image src={SERVICE_ICON_PATHS.taxCompliance} alt="" width={16} height={16} className="h-3 w-3 object-contain" />
                            Tax Planning &amp; Advisory
                        </span>
                        <h2
                            className="text-[22px] font-extrabold leading-tight sm:text-[26px] lg:text-[28px]"
                            style={{ color: NAVY }}
                        >
                            Tax Planning &amp;{" "}
                            <span style={{ color: ORANGE }}>Advisory Services</span>
                        </h2>
                        <p
                            className="mx-auto mt-2.5 max-w-2xl text-[13px] leading-relaxed sm:text-[14px]"
                            style={{ color: GREY }}
                        >
                            Helping clients manage their tax affairs proactively is an important
                            part of modern business advisory. We support UK accounting firms with
                            tax planning activities that help businesses optimise their tax
                            position, remain compliant with HMRC regulations, and prepare for
                            future growth.
                        </p>
                    </div>

                    <ServiceCard
                        iconSrc={SERVICE_ICON_PATHS.taxCompliance}
                        titleBefore="Our team can "
                        titleAccent="assist with"
                        titleAfter=":"
                        items={taxPlanningServices}
                    />
                </div>
            </section>

            {/* 6 — Business Start-Up */}
            <section
                className="relative w-full overflow-hidden px-4 py-3 sm:px-6 lg:px-8"
                style={{ background: PAGE_CREAM }}
            >
                <div className="mx-auto max-w-6xl">
                    <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-2 lg:gap-8 xl:gap-10">
                        <div>
                            <span
                                className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full px-3.5 py-[5px] text-[10px] font-bold uppercase tracking-[0.12em] text-white shadow-sm"
                                style={{ background: ORANGE }}
                            >
                                <Image src={SERVICE_ICON_PATHS.companyFormation} alt="" width={16} height={16} className="h-3 w-3 object-contain" />
                                Companies House Compliance
                            </span>
                            <h2
                                className="text-[22px] font-extrabold leading-tight sm:text-[26px] lg:text-[28px]"
                                style={{ color: NAVY }}
                            >
                                Business Start-Up &amp;{" "}
                                <span style={{ color: ORANGE }}>
                                    Companies House Compliance Support
                                </span>
                            </h2>
                            <p
                                className="mt-2.5 text-[13px] leading-relaxed sm:text-[14px]"
                                style={{ color: GREY }}
                            >
                                Supporting clients from incorporation through ongoing compliance
                                enables accounting firms to build long-term relationships while
                                ensuring businesses meet their statutory obligations from day one. Our
                                team assists with the administration, documentation, and
                                compliance processes involved in setting up new businesses.
                            </p>
                        </div>

                        <div className="relative h-[231px] overflow-hidden rounded-[20px] shadow-[0_12px_40px_rgba(15,39,74,0.08)] sm:h-[273px] sm:rounded-[24px] lg:h-[294px]">
                            <Image
                                src="/images/DSC09894.JPG"
                                alt="Business start-up and Companies House compliance support"
                                fill
                                className="object-cover object-center"
                                sizes="(max-width: 1024px) 100vw, 50vw"
                            />
                        </div>
                    </div>

                    <div className="mt-5 sm:mt-6">
                        <ServiceCard
                            iconSrc={SERVICE_ICON_PATHS.companyFormation}
                            titleBefore="Our "
                            titleAccent="services"
                            titleAfter=" include:"
                            items={startUpServices}
                        />
                    </div>

                    <p
                        className="mx-auto mt-5 max-w-4xl rounded-xl bg-white px-4 py-4 text-center text-[12px] leading-relaxed sm:mt-6 sm:px-6 sm:text-[12.5px]"
                        style={{ color: GREY }}
                    >
                        *Company formations are coordinated through trusted third-party company
                        formation agents. NextLedgers manages the documentation, onboarding, and
                        compliance process while working alongside authorised incorporation
                        providers.
                    </p>
                </div>
            </section>

            {/* 7 — Budgeting + Performance */}
            <section className="relative w-full overflow-hidden bg-white px-4 py-3 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-6xl">
                    <div className="mb-7 text-center">
                        <h2
                            className="text-[22px] font-extrabold leading-tight sm:text-[26px] lg:text-[28px]"
                            style={{ color: NAVY }}
                        >
                            Budgeting, Forecasting &amp;{" "}
                            <span style={{ color: ORANGE }}>Performance Support</span>
                        </h2>
                        <p
                            className="mx-auto mt-2.5 max-w-xl text-[13px] leading-relaxed"
                            style={{ color: GREY }}
                        >
                            Practical planning and performance analysis that helps firms deliver
                            higher-value advisory conversations.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 lg:gap-7">
                        <ServiceCard
                            iconSrc="/images/homepagelogo/17.png"
                            titleBefore="Budgeting, Forecasting & "
                            titleAccent="Financial Planning"
                            titleAfter=""
                            items={budgetingServices}
                        />
                        <ServiceCard
                            iconSrc="/images/homepagelogo/7.png"
                            titleBefore="Business Performance & "
                            titleAccent="Advisory Support"
                            titleAfter=""
                            items={performanceServices}
                        />
                    </div>
                </div>
            </section>

            {/* 8 — How We Help */}
            <section
                className="relative w-full overflow-hidden px-4 py-3 sm:px-6 lg:px-8"
                style={{ background: PAGE_CREAM }}
            >
                <div className="relative mx-auto flex w-full max-w-6xl flex-col">
                    <div className="mb-7 flex flex-col items-center text-center sm:mb-8">
                        <span
                            className="mb-3 inline-flex items-center gap-1.5 rounded-full border px-3.5 py-[5px] text-[10px] font-bold uppercase tracking-[0.12em]"
                            style={{
                                background: PILL_BG,
                                borderColor: "rgba(255, 106, 0,0.35)",
                                color: ORANGE,
                            }}
                        >
                            <Image src="/images/homepagelogo/22.png" alt="" width={16} height={16} className="h-3 w-3 object-contain" />
                            Practice Growth
                        </span>

                        <h2
                            className="max-w-3xl text-[22px] font-extrabold leading-tight sm:text-[26px] lg:text-[30px]"
                            style={{ color: NAVY }}
                        >
                            How We{" "}
                            <span style={{ color: ORANGE }}>Help UK Accounting Firms</span>
                        </h2>

                        <p
                            className="mt-2.5 max-w-2xl text-[12.5px] leading-relaxed sm:text-[13.5px]"
                            style={{ color: GREY }}
                        >
                            Our Business Advisory &amp; Virtual CFO support enables firms to
                            deliver more value without increasing headcount.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 lg:gap-7">
                        <ServiceCard
                            iconSrc="/images/homepagelogo/19.png"
                            titleBefore="Expand & "
                            titleAccent="Deliver"
                            titleAfter=""
                            items={helpFirmsCapacity}
                        />
                        <ServiceCard
                            iconSrc="/images/homepagelogo/4.png"
                            titleBefore="Scale & "
                            titleAccent="Strengthen"
                            titleAfter=""
                            items={helpFirmsScale}
                        />
                    </div>
                </div>
            </section>

            {/* 9 — Software */}
            <IconDisplayScreen
                title="Software Expertise"
                subtitle="We work across the accounting, reporting, forecasting, and collaboration tools your clients already rely on."
                logodata={softwareExpertiseLogodata}
                className="!py-3"
                showTextForMissing={true}
            />

            {/* 10 — Industries */}
            <section className="relative w-full overflow-hidden bg-white py-3">
                <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
                    <div
                        className="rounded-none px-3 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-7"
                        style={{ background: PAGE_CREAM }}
                    >
                        <div className="mx-auto max-w-[720px] text-center">
                            <div className="inline-flex items-center justify-center gap-3">
                                <span
                                    className="hidden h-px w-8 sm:block"
                                    style={{ background: ORANGE }}
                                    aria-hidden="true"
                                />
                                <p
                                    className="text-[11px] font-bold uppercase tracking-[0.22em] sm:text-[12px]"
                                    style={{ color: ORANGE }}
                                >
                                    Our Industry Expertise
                                </p>
                                <span
                                    className="hidden h-px w-8 sm:block"
                                    style={{ background: ORANGE }}
                                    aria-hidden="true"
                                />
                            </div>

                            <h2
                                className="mt-2 text-[22px] font-extrabold leading-[1.15] tracking-[-0.01em] sm:text-[28px] lg:text-[32px]"
                                style={{ color: NAVY }}
                            >
                                Industries We <span style={{ color: ORANGE }}>Support</span>
                            </h2>

                            <p
                                className="mx-auto mt-2 max-w-[540px] text-[12px] leading-5 sm:mt-2 sm:text-[13px] sm:leading-6"
                                style={{ color: GREY }}
                            >
                                We support UK accounting firms serving clients across various
                                sectors, including:
                            </p>
                        </div>

                        <IndustriesWeSupportGrid industries={UK_BUSINESS_ADVISORY_INDUSTRIES} />
                    </div>
                </div>
            </section>

            {/* 11 — Why Choose */}
            <WhyChooseSplitSection
                titleBefore="Why Choose "
                titleAccent="NextLedgers"
                titleMiddle=" for Business Advisory"
                titleAfter="?"
                subtitle="Dedicated advisory specialists who work as an extension of your practice, delivering strategic insight with accuracy and care."
                items={whyChooseCards}
                eyebrowIconSrc={SERVICE_ICON_PATHS.virtualCfo}
                imageSrc="/images/DSC09669.JPG"
                imageAlt="NextLedgers business advisory specialists"
            />

            {/* 12 — Cream partner CTA */}
            <section className="relative w-full bg-white px-4 py-3 sm:px-6 lg:px-8">
                <div
                    className="relative mx-auto max-w-5xl overflow-hidden rounded-[22px] px-5 py-10 text-center sm:rounded-[28px] sm:px-10 sm:py-12 lg:px-14"
                    style={{ background: PAGE_CREAM }}
                >
                    <div
                        className="pointer-events-none absolute -left-16 bottom-0 h-48 w-48 rounded-full opacity-40"
                        style={{ background: "rgba(255, 106, 0,0.18)" }}
                    />
                    <div
                        className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-30"
                        style={{ background: "rgba(255, 106, 0,0.15)" }}
                    />
                    <DotGrid className="pointer-events-none absolute bottom-6 right-6 opacity-70" />

                    <div className="relative z-10">
                        <span
                            className="mb-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-[5px] text-[10px] font-bold uppercase tracking-[0.12em]"
                            style={{ background: "#FFF4EA", color: ORANGE }}
                        >
                            <Image src="/images/homepagelogo/24.png" alt="" width={18} height={18} className="h-3.5 w-3.5 object-contain" />
                            Business Advisory Partner
                        </span>

                        <h2
                            className="text-[24px] font-extrabold leading-tight sm:text-[30px] lg:text-[34px]"
                            style={{ color: NAVY }}
                        >
                            Your{" "}
                            <span style={{ color: ORANGE }}>
                                Business Advisory &amp; Virtual CFO
                            </span>{" "}
                            Delivery Partner
                        </h2>

                        <p
                            className="mx-auto mt-3 max-w-2xl text-[13px] leading-relaxed sm:text-[14.5px]"
                            style={{ color: GREY }}
                        >
                            Business Advisory and Virtual CFO services require commercial insight,
                            analytical expertise, and proactive financial leadership. Our dedicated
                            professionals work as an extension of your practice, helping you
                            deliver meaningful financial insights, strategic business advice, tax
                            planning support, and business setup assistance while freeing up
                            valuable internal resources.
                        </p>

                        <div className="mx-auto mt-6 flex max-w-3xl items-start gap-4 rounded-2xl bg-white px-4 py-4 text-left shadow-[0_6px_24px_rgba(15,23,42,0.06)] sm:gap-5 sm:px-6 sm:py-5">
                            <span
                                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full sm:h-12 sm:w-12"
                                style={{ background: "#FFF4EA", color: ORANGE }}
                            >
                                <Image src={SERVICE_ICON_PATHS.dedicatedAccountManager} alt="" width={24} height={24} className="h-5 w-5 object-contain" />
                            </span>
                            <p
                                className="pt-0.5 text-[12.5px] leading-relaxed sm:text-[13.5px]"
                                style={{ color: GREY }}
                            >
                                Whether you require support with management accounts, budgeting,
                                forecasting, financial modelling, KPI reporting, cash flow
                                management, board reporting, profitability analysis, tax planning,
                                Companies House compliance, business start-up support, or dedicated
                                advisory resources, NextLedgers can help your practice
                                scale efficiently while maintaining quality and client satisfaction.
                            </p>
                        </div>

                        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
                            <CtaButton href="/contact" variant="primary" size="lg">
                                <Image src="/images/homepagelogo/1.png" alt="" width={22} height={22} className="h-[19px] w-[19px] object-contain" />
                                Book a Discovery Call
                            </CtaButton>
                        </div>

                        <div className="mx-auto mt-8 flex max-w-2xl flex-col items-center justify-center gap-4 border-t border-[#F0E0D2] pt-6 sm:flex-row sm:gap-8">
                            {partnerTrust.map(({ iconSrc, label }) => (
                                <div
                                    key={label}
                                    className="flex items-center gap-2"
                                    style={{ color: "#8B7355" }}
                                >
                                    <Image src={iconSrc} alt="" width={18} height={18} className="h-4 w-4 object-contain" />
                                    <span className="text-[12px] font-semibold sm:text-[12.5px]">
                                        {label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <Footer region="uk" />
            <ArtificialIntelligence />
            <NexaLedAi />
        </main>
    );
}
