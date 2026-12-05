import type { Metadata } from "next";
import { MarkdownDoc, readLegalDoc } from "@/components/legal/markdown-doc";
import { PolicyPageShell } from "@/components/legal/policy-page-shell";

export const metadata: Metadata = {
  title: "Subprocessors | Acosta AI",
  description:
    "Every outside company that receives your information when you use Acosta AI, what it gets and where it is located.",
};

export default function SubprocessorsPage() {
  const doc = readLegalDoc("subprocessors.md");
  return (
    <PolicyPageShell title="Subprocessors" meta={doc.meta} summary={doc.summary}>
      <MarkdownDoc markdown={doc.body} />
    </PolicyPageShell>
  );
}
