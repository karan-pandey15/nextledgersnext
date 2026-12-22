"use client";

import IrelandServiceTemplate from "../IrelandServiceTemplate";
import { IE_MANAGEMENT_ACCOUNTS } from "../irelandPageContent";

export default function IeManagementAccountsPage() {
  return <IrelandServiceTemplate data={IE_MANAGEMENT_ACCOUNTS} useImageIcons />;
}
