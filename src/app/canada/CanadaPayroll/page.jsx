"use client";

import CanadaServiceTemplate from "../CanadaServiceTemplate";
import { CANADA_PAYROLL } from "../canadaPageContent";

export default function CanadaPayrollPage() {
  return <CanadaServiceTemplate data={CANADA_PAYROLL} useImageIcons />;
}
