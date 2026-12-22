"use client";

import NLServiceTemplate from "../NLServiceTemplate";
import { NL_BOOKKEEPING } from "../netherlandsPageContent";

export default function NlBookkeepingPage() {
  return <NLServiceTemplate data={NL_BOOKKEEPING} useImageIcons />;
}
