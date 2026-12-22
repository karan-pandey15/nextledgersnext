"use client";

import CanadaServiceTemplate from "../CanadaServiceTemplate";
import { CANADA_CORPORATE_TAX } from "../canadaPageContent";

export default function CanadaCorporateTaxPage() {
  return <CanadaServiceTemplate data={CANADA_CORPORATE_TAX} useImageIcons />;
}
