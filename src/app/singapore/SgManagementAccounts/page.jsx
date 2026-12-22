"use client";

import SingaporeServiceTemplate from "../SingaporeServiceTemplate";
import { SG_MANAGEMENT_ACCOUNTS } from "../singaporePageContent";

export default function SgManagementAccountsPage() {
  return <SingaporeServiceTemplate data={SG_MANAGEMENT_ACCOUNTS} useImageIcons />;
}
