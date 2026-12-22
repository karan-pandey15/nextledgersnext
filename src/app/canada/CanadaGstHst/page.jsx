"use client";

import CanadaServiceTemplate from "../CanadaServiceTemplate";
import { CANADA_GST_HST } from "../canadaPageContent";

export default function CanadaGstHstPage() {
  return <CanadaServiceTemplate data={CANADA_GST_HST} useImageIcons />;
}
