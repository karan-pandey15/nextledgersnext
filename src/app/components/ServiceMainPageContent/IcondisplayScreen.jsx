"use client";

import React from "react";
import Image from "next/image";
import {
    User,
    FileText,
    Tag,
    ShieldCheck,
    ShoppingBag,
    CreditCard,
    BarChart3,
    Briefcase,
} from "lucide-react";

/**
 * Shared logo path map — reuse keys anywhere in the app.
 * Keys are lowercase; lookups are case-insensitive.
 */
export const LOGO_MAP = {
    brightpay: "/images/logooUK/brightpay.jpeg",
    "moneysoft payroll manager": "/images/logooUK/Moneysoft_Australial.jpeg",
    "moneysoft payroll": "/images/logooUK/Moneysoft_Australial.jpeg",
    moneysoft: "/images/logooUK/Moneysoft_Australial.jpeg",
    "freeagent payroll": "/images/logooUK/FreeAgent.png",
    nest: "/images/logooUK/NEST_id4rvtkhfhg.png",
    "the people's pension": "/images/logooUK/thepepole.png",
    "the peoples pension": "/images/logooUK/thepepole.png",
    "smart pension": "/images/logooUK/Smart_Pension.jpeg",
    xero: "/images/logooUK/Xero.png",
    "quickbooks online": "/images/logooUK/quickbooks-removebg-preview.png",
    quickbooks: "/images/logooUK/quickbooks-removebg-preview.png",
    sage: "/images/logooUK/Sage.jpg",
    freeagent: "/images/logooUK/FreeAgent.png",
    "freeagent vat": "/images/logooUK/FreeAgent.png",
    dext: "/images/logooUK/dext.png",
    hubdoc: "/images/logooUK/hubdoc.png",
    approvalmax: "/images/logooUK/ApprovalMax.jpeg",
    docusign: "/images/logooUK/Docusign-removebg-preview.png",
    karbon: "/images/logooUK/karbon.png",
    fyi: "/images/logooUK/fyi.png",
    "iris accounts production": "/images/logooUK/iriskashflow-removebg-preview.png",
    "iris personal tax": "/images/logooUK/iriskashflow-removebg-preview.png",
    "iris business tax": "/images/logooUK/iriskashflow-removebg-preview.png",
    "cch accounts production": "/images/logooUK/wolters.png",
    "cch personal tax": "/images/logooUK/wolters.png",
    "cch corporation tax": "/images/logooUK/wolters.png",
    btcsoftware: "/images/logooUK/BTS Software.png",
    "btcsoftware tax": "/images/logooUK/BTS Software.png",
    capium: "/images/logooUK/capium.jpeg",
    "capium personal tax": "/images/logooUK/capium.jpeg",
    "capium corporation tax": "/images/logooUK/capium.jpeg",
    "absolute tax": "/images/logooUK/Absolute_Tax.png",
    "forbes professional": "/images/logooUK/Forbes_Profession.png",
    kashflow: "/images/logooUK/iriskashflow-removebg-preview.png",
    "iris kashflow": "/images/logooUK/iriskashflow-removebg-preview.png",
    iris: "/images/logooUK/iriskashflow-removebg-preview.png",
    a2x: "/images/logooUK/a3ex.jpeg",
    shopify: "/images/logooUK/Shopify.jpeg",
    amazon: "/images/logooUK/amazon.webp",
    ebay: "/images/logooUK/ebay.jpeg",
    etsy: "/images/logooUK/esty.jpeg",
    woocommerce: "/images/logooUK/WooCommerce.jpeg",
    stripe: "/images/logooUK/Stripe.png",
    paypal: "/images/logooUK/PayPal_Icon.jpeg",
    wise: "/images/logooUK/Wise_Icon.png",
    gocardless: "/images/logooUK/GoCardless.png",
    accountsiq: "/images/logooUK/Aiq.jpeg",
    fathom: "/images/logooUK/Fathom.png",
    "spotlight reporting": "/images/logooUK/Spotlight.jpeg",
    float: "/images/logooUK/Float.png",
    futrli: "/images/logooUK/Futrli.png",
    "google sheets": "/images/logooUK/Google_Sheets.jpeg",
    "google workspace": "/images/logooUK/Google_Sheets.jpeg",
    "inform direct": "/images/logooUK/Inform_Direct/Inform_Direct_idZ9LFbiHM_2.svg",
    "companies house webfiling": "/images/logooUK/Companies.jpeg",
    "virtual cabinet": "/images/logooUK/Virtual_Cabinet.png",
    autoentry: "/images/logooUK/AutoEntry.jpeg",
    "auto entry": "/images/logooUK/AutoEntry.jpeg",
    iplicit: "/images/logooUK/iplicit.png",
    "syft analytics": "/images/logooUK/SyftAnalytics.png",
    "power bi": "/images/logooUK/Powerlogo.png",
    "google looker studio": "/images/logooUK/Google_Looker.png",
    zoho: "/images/logooUK/SVG_Brand_zoho_corporation.webp",
    freshbooks: "/images/logooUK/freshbook2.jfif",
    "wave accounting": "/images/logooUK/Wave_id.jpeg",
    wave: "/images/logooUK/Wave_id.jpeg",
    gusto: "/images/logooUK/Gusto.png",
    paycor: "/images/logooUK/paycor.jpeg",
    quickfile: "/images/logooUK/QuickFile.png",
    "quick file": "/images/logooUK/QuickFile.png",
    busy: "/images/logooUK/Busy.jpeg",
    "busy accounting": "/images/logooUK/Busy.jpeg",
    payworks: "/images/logooUK/Payworks.jpeg",
    adp: "/images/logooUK/ADP.jpeg",
    "thomson reuters": "/images/logooUK/Thomson_Reuters.jpeg",
    "thomson_reuters": "/images/logooUK/Thomson_Reuters.jpeg",
    onvio: "/images/logooUK/Thomson_Reuters.jpeg",
    checkpoint: "/images/logooUK/Thomson_Reuters.jpeg",
    taxcalc: "/images/logooUK/TaxCalc.jpeg",
    "taxcalc accounts production": "/images/logooUK/TaxCalc.jpeg",
    "taxcalc corporation tax": "/images/logooUK/TaxCalc.jpeg",
    "sage accounting": "/images/logooUK/Sage.jpg",
    "sage payroll": "/images/logooUK/Sage.jpg",
    "sage accounts production": "/images/logooUK/Sage.jpg",
    "sage corporation tax": "/images/logooUK/Sage.jpg",
    "sage intacct": "/images/logooUK/Sage.jpg",
    "zoho books": "/images/logooUK/SVG_Brand_zoho_corporation.webp",
    "xero payroll": "/images/logooUK/Xero.png",
    "xero tax": "/images/logooUK/Xero.png",
    "quickbooks payroll": "/images/logooUK/quickbooks-removebg-preview.png",
    "microsoft sharepoint": "/images/logooUK/Microsoft_Icon.jpeg",
    sharepoint: "/images/logooUK/Microsoft_Icon.jpeg",
    "microsoft 365": "/images/logooUK/Microsoft_Icon.jpeg",
    "microsoft teams": "/images/logooUK/Microsoft_Icon.jpeg",
    "microsoft excel": "/images/logooUK/Microsoft_Excel_id.png",
    "microsoft dynamics 365 business central": "/images/logooUK/Microsoft_Icon.jpeg",
    "intuit proconnect": "/images/Logo/Intuit_TurboTax/Intuit_TurboTax_idDvGjEKNo_3.svg",
    proconnect: "/images/Logo/Intuit_TurboTax/Intuit_TurboTax_idDvGjEKNo_3.svg",
    "wolters kluwer": "/images/logooUK/wolters.png",
    "wolter kluwer": "/images/logooUK/wolters.png",
    myob: "/images/logooUK/MYOB.jpeg",
    netsuite: "/images/logooUK/Aiq.jpeg",
    caseware: "/images/logooUK/Caseware.png",
    "cch engagement": "/images/logooUK/wolters.png",
    "employment hero": "/images/logooUK/Employmenthero.jpeg",
    laserfiche: "/images/logooUK/Virtual_Cabinet.png",
    reckon: "/images/logooUK/Reckon.png",
    abss: "/images/logooUK/MYOB.jpeg",
    "smartly payroll": "/images/logooUK/Employmenthero.jpeg",
    ipayroll: "/images/logooUK/Wagepoint.jpeg",
    payhero: "/images/logooUK/Employmenthero.jpeg",
    "crystal payroll": "/images/logooUK/brightpay.jpeg",
    "reckon one": "/images/logooUK/Reckon.png",
    "reckon payroll": "/images/logooUK/Reckon.png",
    keypay: "/images/logooUK/Employmenthero.jpeg",
    "wage easy": "/images/logooUK/Wagepoint.jpeg",
    wageeasy: "/images/logooUK/Wagepoint.jpeg",
    micropay: "/images/logooUK/Wagepoint.jpeg",
    "caseware working papers": "/images/logooUK/Caseware.png",
    // Netherlands / Dutch market software (aliases to closest existing brand assets)
    "adp workforce now": "/images/logooUK/ADP.jpeg",
    taxdome: "/images/logooUK/TaxDome.png",
    avalara: "/images/logooUK/Avalara.png",
    moorepay: "/images/logooUK/Moorepay.jpeg",
    "thomson reuters onvio": "/images/logooUK/Thomson_Reuters.jpeg",
    "iris staffology payroll": "/images/logooUK/iriskashflow-removebg-preview.png",
    "thomson reuters digita": "/images/logooUK/Thomson_Reuters.jpeg",
    "digita accounts production": "/images/logooUK/Thomson_Reuters.jpeg",
    "iris corporation tax": "/images/logooUK/iriskashflow-removebg-preview.png",
    "aegon": "/images/logooUK/Aegon_UK_idC8IrQgKJ_3.jpeg",
    "aviva": "/images/logooUK/Aviva_UK_idal-t0iG6_0.png",
    "datamolino": "/images/logooUK/Datamolino_id5vjNEIkE_0.jpeg",
    "docuclipper": "/images/logooUK/DocuClipper_idLKXjsljA_1.png",
    "gosimpletax": "/images/logooUK/GoSimpleTax_idCXUENZ8C_1.png",
    "jirav": "/images/logooUK/Jirav_idF08WUiTW_0.png",
    "kuberno": "/images/logooUK/kurbeno-removebg-preview.png",
    "legal & general": "/images/logooUK/Legal___General_id_yMoz_xT_0.jpeg",
    "liveplan": "/images/logooUK/LivePlan_idxJWKdUFG_1.png",
    "magento": "/images/logooUK/Magento_idQo_GiVYi_0.png",
    "mollie": "/images/logooUK/Mollie_Payments_idrgHiM9z2_2.jpeg",
    "cushon": "/images/logooUK/NatWest_Cushon_idyo-Q2woM_2.jpeg",
    "pandle": "/images/logooUK/Pandle_idwWVJVpYf_0.jpeg",
    "paperless": "/images/logooUK/Paperless_id-Q-LGbVK_0.png",
    "payfit": "/images/logooUK/PayFit_Monogram_White_12.png",
    "qvinci": "/images/logooUK/Qvinci_Software_idY0mt0xfO_1.png",
    "senta": "/images/logooUK/Senta_By_IRIS_idoRNEsAuv_0.jpeg",
    "slack": "/images/logooUK/Slack_Icon_13.jpeg",
    "sovos": "/images/logooUK/Sovos_idSguBkvuv_1.png",
    "sumup": "/images/logooUK/SumUp_idVuY0HUUt_9.png",
    "vistra": "/images/logooUK/Vistra_idoBjodIbL_1.png",
    "online filings": "/images/logooUK/OnlineFiling.png",
    "online filing": "/images/logooUK/OnlineFiling.png",
    brightmanager: "/images/logooUK/Bright.png",
    "bright manager": "/images/logooUK/Bright.png",
    "vat filer": "/images/logooUK/VAT_Filer-removebg-preview.png",
    taxfiler: "/images/logooUK/Taxfiler-removebg-preview.png",
    "now: pensions": "/images/logooUK/NowPensions.jpg",
    "now pensions": "/images/logooUK/NowPensions.jpg",
    veryfi: "/images/logooUK/Veryfi.jpeg",
    "microsoft lens": "/images/logooUK/MS_Lens-removebg-preview.png",
    "ms lens": "/images/logooUK/MS_Lens-removebg-preview.png",
    zapier: "/images/logooUK/Zapier.jpeg",
    bigcommerce: "/images/logooUK/BigCommerce.jpeg",
    "tiktok shop": "/images/logooUK/Tik_Tok_Shop-removebg-preview.png",
    "tik tok shop": "/images/logooUK/Tik_Tok_Shop-removebg-preview.png",
    square: "/images/logooUK/Square.png",
    worldpay: "/images/logooUK/Worldpay.jpeg",
    "revolut business": "/images/logooUK/Revolut.png",
    revolut: "/images/logooUK/Revolut.png",
};

const CATEGORY_ICONS = {
    user: User,
    document: FileText,
    file: FileText,
    tag: Tag,
    bag: ShoppingBag,
    shopping: ShoppingBag,
    shield: ShieldCheck,
    payment: CreditCard,
    card: CreditCard,
    chart: BarChart3,
    briefcase: Briefcase,
};

const MAX_LOGOS_PER_ROW = 8;
const LOGO_GAP = "1.25rem"; // keeps 8 logos on one row inside max-w-6xl

/**
 * Example / default logodata shape:
 *
 * [
 *   { heading: "ACCOUNTING", icon: "user", logos: ["xero", "quickbooks", ...] },
 *   { heading: "DOCUMENTS", icon: "document", logos: { dext: "/images/...", ... } },
 * ]
 */
export const DEFAULT_TECH_CATEGORIES = [
    {
        heading: "ACCOUNTING",
        icon: "user",
        logos: ["xero", "quickbooks", "sage", "freeagent", "capium"],
    },
    {
        heading: "DOCUMENTS",
        icon: "document",
        logos: ["dext", "hubdoc", "autoentry", "approvalmax"],
    },
    {
        heading: "ECOMMERCE",
        icon: "tag",
        logos: ["a2x", "shopify", "amazon", "ebay", "etsy", "woocommerce"],
    },
    {
        heading: "PAYMENTS",
        icon: "shield",
        logos: ["stripe", "paypal", "gocardless", "wise"],
    },
];

/**
 * Normalise logos into [{ name, src }]
 * Accepts:
 *  - object map: { xero: "/path.png", quickbooks: "/path.png" }
 *  - string keys: ["xero", "quickbooks"]  (resolved via LOGO_MAP)
 *  - array of { name, src }
 */
function normalizeLogos(logos, logoMap, showTextForMissing = false) {
    if (!logos) return [];

    if (Array.isArray(logos)) {
        return logos
            .map((item) => {
                if (typeof item === "string") {
                    const key = item.toLowerCase().trim();
                    const src = logoMap[key];
                    if (!src && !showTextForMissing) return null;
                    return { name: item, src: src || null };
                }
                if (item && typeof item === "object") {
                    if (!item.src && !showTextForMissing) return null;
                    return {
                        name: item.name || "Logo",
                        src: item.src || null,
                    };
                }
                return null;
            })
            .filter(Boolean);
    }

    if (typeof logos === "object") {
        return Object.entries(logos)
            .map(([name, src]) => {
                if (typeof src !== "string") {
                    if (!showTextForMissing) return null;
                    return { name, src: null };
                }
                // Allow LOGO_MAP key as value too
                const resolved =
                    src.startsWith("/") || src.startsWith("http")
                        ? src
                        : logoMap[src.toLowerCase().trim()];
                if (!resolved && !showTextForMissing) return null;
                return { name, src: resolved || null };
            })
            .filter(Boolean);
    }

    return [];
}

/** Split into chunks of max 7 so each line has equal gaps */
function chunkLogos(items, size = MAX_LOGOS_PER_ROW) {
    const chunks = [];
    for (let i = 0; i < items.length; i += size) {
        chunks.push(items.slice(i, i + size));
    }
    return chunks;
}

function formatLogoLabel(name) {
    return String(name)
        .replace(/[-_]/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());
}

function CategoryIcon({ icon, iconSrc, className = "h-4 w-4" }) {
    if (iconSrc) {
        return <Image src={iconSrc} alt="" width={20} height={20} className={`${className} object-contain`} />;
    }

    if (React.isValidElement(icon)) return icon;

    if (typeof icon === "string") {
        const IconCmp = CATEGORY_ICONS[icon.toLowerCase()] || User;
        return <IconCmp className={className} strokeWidth={1.75} />;
    }

    if (typeof icon === "function") {
        const IconCmp = icon;
        return <IconCmp className={className} strokeWidth={1.75} />;
    }

    return <User className={className} strokeWidth={1.75} />;
}

function LogoItem({ name, src, size = "default", onError }) {
    if (size === "carousel") {
        if (!src) {
            return (
                <div className="flex h-10 items-center justify-center whitespace-nowrap px-4 text-[13px] font-bold text-slate-700 sm:h-11 sm:text-[14px]">
                    {formatLogoLabel(name)}
                </div>
            );
        }
        return (
            <Image
                src={src}
                alt={formatLogoLabel(name)}
                width={120}
                height={40}
                className="h-10 w-auto max-h-10 max-w-[100px] object-contain sm:h-11 sm:max-h-11 sm:max-w-[110px]"
                onError={onError}
            />
        );
    }

    if (!src) {
        return (
            <div
                className="flex h-8 w-[72px] shrink-0 items-center justify-center text-center text-[10.5px] font-bold leading-[1.1] text-slate-600 sm:h-9 sm:w-[84px] sm:text-[11px] lg:h-10 lg:w-[92px]"
                title={formatLogoLabel(name)}
            >
                {formatLogoLabel(name)}
            </div>
        );
    }

    return (
        <div
            className="relative h-8 w-[72px] shrink-0 sm:h-9 sm:w-[84px] lg:h-10 lg:w-[92px]"
            title={formatLogoLabel(name)}
        >
            <Image
                src={src}
                alt={formatLogoLabel(name)}
                fill
                sizes="92px"
                className="object-contain"
                onError={onError}
            />
        </div>
    );
}

/** One continuous infinite strip — no category sections, 20px between every logo */
function LogoCarousel({ logos, logoMap, showTextForMissing }) {
    const raw = normalizeLogos(logos, logoMap, showTextForMissing);
    const seen = new Set();
    const unique = raw.filter((item) => {
        const identifier = item?.src || item?.name;
        if (!identifier || seen.has(identifier)) return false;
        seen.add(identifier);
        return true;
    });

    const [hidden, setHidden] = React.useState(() => new Set());
    const items = unique.filter((item) => !hidden.has(item.src || item.name));
    if (!items.length) return null;

    // Repeat the full list enough times so the strip never looks "sectioned"
    const repeats = Math.max(2, Math.ceil(14 / items.length));
    const track = Array.from({ length: repeats }, () => items).flat();
    // Exact duplicate for seamless -50% loop (gap stays 20px across the join)
    const loop = [...track, ...track];

    const hideLogo = (identifier) => {
        setHidden((prev) => {
            if (prev.has(identifier)) return prev;
            const next = new Set(prev);
            next.add(identifier);
            return next;
        });
    };

    return (
        <div className="relative w-full overflow-hidden py-2">
            <style>{`
                @keyframes iconDisplayMarquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .icon-display-marquee {
                    display: flex;
                    flex-wrap: nowrap;
                    align-items: center;
                    width: max-content;
                    gap: 30px;
                    animation: iconDisplayMarquee 28s linear infinite;
                }
                .icon-display-marquee:hover {
                    animation-play-state: paused;
                }
                .icon-display-marquee__slot {
                    flex: 0 0 auto;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    height: 48px;
                }
                @media (min-width: 640px) {
                    .icon-display-marquee__slot {
                        height: 52px;
                    }
                }
            `}</style>

            <div
                className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white to-transparent sm:w-10"
                aria-hidden="true"
            />
            <div
                className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white to-transparent sm:w-10"
                aria-hidden="true"
            />

            <div className="icon-display-marquee" aria-label="Software logos">
                {loop.map((logo, index) => (
                    <div
                        key={`${logo.src || logo.name}-${index}`}
                        className="icon-display-marquee__slot"
                    >
                        <LogoItem
                            name={logo.name}
                            src={logo.src}
                            size="carousel"
                            onError={() => hideLogo(logo.src || logo.name)}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}

function CategoryRow({
    heading,
    icon,
    iconSrc,
    logos,
    logoMap,
    isLast,
    categoryIconClassName = "h-4 w-4",
    categoryIconColorClass = "text-slate-500",
    showTextForMissing = false,
}) {
    const items = normalizeLogos(logos, logoMap, showTextForMissing);
    const lines = chunkLogos(items, MAX_LOGOS_PER_ROW);

    return (
        <div
            className={`flex flex-col gap-4 py-4 sm:flex-row sm:items-start sm:gap-8 sm:py-5 ${
                !isLast ? "border-b border-slate-200" : ""
            }`}
        >
            {/* Left: category label */}
            <div className="flex w-full shrink-0 items-center gap-2.5 sm:w-[160px] sm:pt-1.5 md:w-[180px]">
                <span
                    className={`flex shrink-0 items-center justify-center ${categoryIconColorClass}`}
                >
                    <CategoryIcon icon={icon} iconSrc={iconSrc} className={categoryIconClassName} />
                </span>
                <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-slate-800 sm:text-[13px]">
                    {heading}
                </span>
            </div>

            {/* Right: logos — always up to 7 on one row */}
            <div className="flex min-w-0 flex-1 flex-col" style={{ gap: LOGO_GAP }}>
                {lines.map((line, lineIndex) => (
                    <div
                        key={lineIndex}
                        className="flex flex-nowrap items-center overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                        style={{ gap: LOGO_GAP }}
                    >
                        {line.map((logo) => (
                            <LogoItem
                                key={`${logo.name}-${logo.src}`}
                                name={logo.name}
                                src={logo.src}
                            />
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
}

/**
 * IconDisplayScreen — reusable Technology Stack
 *
 * @example
 * import IconDisplayScreen, { DEFAULT_TECH_CATEGORIES, LOGO_MAP } from "...";
 *
 * const logodata = [
 *   {
 *     heading: "ACCOUNTING",
 *     icon: "user",
 *     logos: ["xero", "quickbooks", "sage", "freeagent", "capium"],
 *   },
 *   {
 *     heading: "DOCUMENTS",
 *     icon: "document",
 *     logos: {
 *       dext: "/images/logooUK/dext.png",
 *       hubdoc: "/images/logooUK/hubdoc.png",
 *     },
 *   },
 * ];
 *
 * <IconDisplayScreen logodata={logodata} />
 */
export default function IconDisplayScreen({
    logodata,
    title = "Technology Stack",
    subtitle = "We integrate seamlessly with the accounting software and business platforms your clients already use.",
    logoMap = LOGO_MAP,
    className = "",
    /** e.g. "h-8 w-8" (2× default h-4 w-4) */
    categoryIconClassName = "h-4 w-4",
    /** e.g. "text-[#FF6A00]" */
    categoryIconColorClass = "text-slate-500",
    /** Infinite carousel: flatten all logos, show ~6 at a time */
    carousel = false,
    /** Show text name if logo is missing */
    showTextForMissing = false,
    // legacy alias
    categories,
}) {
    const rows = Array.isArray(logodata)
        ? logodata
        : Array.isArray(categories)
          ? categories
          : DEFAULT_TECH_CATEGORIES;

    // Carousel: ignore categories — one flat list of every logo
    const flatLogos = carousel
        ? rows.flatMap((row) => {
              const list = row?.logos || row?.icons || row?.images;
              if (!list) return [];
              if (Array.isArray(list)) return list;
              if (typeof list === "object") return Object.keys(list);
              return [];
          })
        : null;

    return (
        <section
            className={`w-full bg-white px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12 ${className}`}
        >
            <div
                className={`mx-auto ${
                    carousel ? "w-[80%]" : "w-full max-w-6xl"
                }`}
            >
                <div className="mb-5 text-center sm:mb-6">
                    <h2 className="text-[24px] font-extrabold tracking-tight text-slate-900 sm:text-[28px] lg:text-[30px]">
                        {title}
                    </h2>
                    {subtitle ? (
                        <p className="mx-auto mt-2 max-w-2xl text-[13px] leading-relaxed text-slate-500 sm:text-[14px]">
                            {subtitle}
                        </p>
                    ) : null}
                </div>

                {carousel ? (
                    <LogoCarousel logos={flatLogos} logoMap={logoMap} showTextForMissing={showTextForMissing} />
                ) : (
                    <div className="w-full">
                        {rows.map((row, index) => (
                            <CategoryRow
                                key={row.heading || index}
                                heading={row.heading || row.title || `Category ${index + 1}`}
                                icon={row.icon || row.categoryIcon || "user"}
                                iconSrc={row.iconSrc || row.categoryIconSrc}
                                logos={row.logos || row.icons || row.images}
                                logoMap={logoMap}
                                isLast={index === rows.length - 1}
                                categoryIconClassName={categoryIconClassName}
                                categoryIconColorClass={categoryIconColorClass}
                                showTextForMissing={showTextForMissing}
                            />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
