"use client";

import SingaporeServiceTemplate from "../SingaporeServiceTemplate";
import { SG_PAYROLL } from "../singaporePageContent";

export default function SgPayrollPage() {
  return <SingaporeServiceTemplate data={SG_PAYROLL} useImageIcons />;
}
