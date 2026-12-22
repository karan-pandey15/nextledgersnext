"use client";

import NLServiceTemplate from "../NLServiceTemplate";
import { NL_MANAGEMENT_ACCOUNTS } from "../netherlandsPageContent";

export default function NlManagementAccountsPage() {
  return <NLServiceTemplate data={NL_MANAGEMENT_ACCOUNTS} useImageIcons />;
}
