"use client";

import NLServiceTemplate from "../NLServiceTemplate";
import { NL_PAYROLL } from "../netherlandsPageContent";

export default function NlPayrollPage() {
  return <NLServiceTemplate data={NL_PAYROLL} useImageIcons />;
}
