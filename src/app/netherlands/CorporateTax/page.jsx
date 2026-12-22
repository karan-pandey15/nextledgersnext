"use client";

import NLServiceTemplate from "../NLServiceTemplate";
import { NL_CORPORATE_TAX } from "../netherlandsPageContent";

export default function NlCorporateTaxPage() {
  return <NLServiceTemplate data={NL_CORPORATE_TAX} useImageIcons />;
}
