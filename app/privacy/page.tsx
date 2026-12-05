import type { Metadata } from "next";
import { MarkdownDoc, readLegalDoc } from "@/components/legal/markdown-doc";
import { PolicyPageShell } from "@/components/legal/policy-page-shell";

export const metadata: Metadata = {
  title: "Privacy Policy | Acosta AI",
  description:
    "What Acosta AI collects, why, who it is shared with, overseas disclosure, automated decisions and your rights.",
};

export default function PrivacyPage() {
  const doc = readLegalDoc("privacy-policy.md");
  return (
    <PolicyPageShell title="Privacy Policy" meta={doc.meta} summary={doc.summary}>
      <MarkdownDoc markdown={doc.body} />
    </PolicyPageShell>
  );
}
