"use client";

import SingaporeServiceTemplate from "../SingaporeServiceTemplate";
import { SG_CORPORATE_TAX } from "../singaporePageContent";

export default function SgCorporateTaxPage() {
  return <SingaporeServiceTemplate data={SG_CORPORATE_TAX} useImageIcons />;
}
