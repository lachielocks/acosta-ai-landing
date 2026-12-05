import type { Metadata } from "next";
import { MarkdownDoc, readLegalDoc } from "@/components/legal/markdown-doc";
import { PolicyPageShell } from "@/components/legal/policy-page-shell";

export const metadata: Metadata = {
  title: "Terms of Service | Acosta AI",
  description:
    "The rules for using Acosta AI: who it's for, acceptable use, academic integrity, your content and our responsibilities.",
};

export default function TermsPage() {
  const doc = readLegalDoc("terms-of-service.md");
  return (
    <PolicyPageShell title="Terms of Service" meta={doc.meta} summary={doc.summary}>
      <MarkdownDoc markdown={doc.body} />
    </PolicyPageShell>
  );
}
