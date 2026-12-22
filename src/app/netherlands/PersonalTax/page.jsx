"use client";

import NLServiceTemplate from "../NLServiceTemplate";
import { NL_PERSONAL_TAX } from "../netherlandsPageContent";

export default function NlPersonalTaxPage() {
  return <NLServiceTemplate data={NL_PERSONAL_TAX} useImageIcons />;
}
