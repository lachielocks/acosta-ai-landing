import type { Metadata } from "next";
import { MarkdownDoc, readLegalDoc } from "@/components/legal/markdown-doc";
import { PolicyPageShell } from "@/components/legal/policy-page-shell";

export const metadata: Metadata = {
  title: "Billing Terms of Service | Acosta AI",
  description:
    "What you pay for Acosta AI, when you're charged, how to cancel and how refunds work.",
};

export default function BillingTermsPage() {
  const doc = readLegalDoc("billing-terms-of-service.md");
  return (
    <PolicyPageShell title="Billing Terms of Service" meta={doc.meta} summary={doc.summary}>
      <MarkdownDoc markdown={doc.body} />
    </PolicyPageShell>
  );
}
