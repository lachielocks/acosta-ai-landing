import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

import type { PolicyMeta } from "@/components/legal/policy-page-shell";

/**
 * Legal documents live as Markdown in /new-docs (copied from the app repo's /docs).
 * This reads one at build time and renders the small subset of Markdown they use:
 * headings, paragraphs, lists, tables, rules, bold, italics, code and links.
 */
export interface LegalDoc {
  meta: PolicyMeta;
  summary: string;
  body: string;
}

export function readLegalDoc(file: string): LegalDoc {
  const raw = fs.readFileSync(path.join(process.cwd(), "new-docs", file), "utf8");
  const field = (label: string) =>
    new RegExp(`^\\*\\*${label}:\\*\\*\\s*(.+?)\\s*$`, "m").exec(raw)?.[1] ?? "";
  const summary = /^\*[“"](.+)[”"]\*\s*$/m.exec(raw)?.[1] ?? "";
  const firstRule = raw.indexOf("\n---");
  const footer = raw.lastIndexOf("\nAcosta AI is a [Transnology]");
  return {
    meta: {
      version: field("Version"),
      effectiveDate: field("Effective date"),
      appliesTo: field("Applies to"),
    },
    summary,
    body: (firstRule >= 0 ? raw.slice(firstRule + 4) : raw).slice(0, footer > firstRule ? footer - Math.max(firstRule + 4, 0) : undefined),
  };
}

const INLINE = /(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;

function renderInline(text: string, keyPrefix = "i"): ReactNode[] {
  return text.split(INLINE).filter(Boolean).map((part, index) => {
    const key = `${keyPrefix}-${index}`;
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={key} className="font-semibold text-foreground">{renderInline(part.slice(2, -2), key)}</strong>;
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return <code key={key} className="rounded bg-foreground/10 px-1.5 py-0.5 text-[0.9em]">{part.slice(1, -1)}</code>;
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return <em key={key}>{renderInline(part.slice(1, -1), key)}</em>;
    }
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (link) {
      const [, label, href] = link;
      if (href.startsWith("https://acosta-ai.com") || href.startsWith("https://www.acosta-ai.com")) {
        const internal = href.replace(/^https:\/\/(www\.)?acosta-ai\.com/, "") || "/";
        return <Link key={key} href={internal} className="link-wipe font-medium text-primary">{label}</Link>;
      }
      const external = href.startsWith("http");
      return (
        <a
          key={key}
          href={href}
          {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
          className="link-wipe font-medium text-primary"
        >
          {label}
          {external && <ArrowUpRight className="ml-0.5 inline h-3.5 w-3.5" />}
        </a>
      );
    }
    return part;
  });
}

function splitRow(line: string): string[] {
  return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
}

export function MarkdownDoc({ markdown }: { markdown: string }) {
  const lines = markdown.replace(/\r/g, "").split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  let key = 0;
  const next = () => `b${key++}`;

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i += 1; continue; }

    if (/^---+\s*$/.test(line)) { i += 1; continue; }

    const heading = /^(#{2,4})\s+(.*)$/.exec(line);
    if (heading) {
      const level = heading[1].length;
      const text = heading[2];
      if (level === 2) {
        blocks.push(
          <h2 key={next()} className="mt-16 mb-6 border-b border-foreground/15 pb-4 text-2xl font-bold">
            {renderInline(text)}
          </h2>,
        );
      } else {
        blocks.push(
          <h3 key={next()} className="mt-8 mb-3 text-lg font-bold">{renderInline(text)}</h3>,
        );
      }
      i += 1;
      continue;
    }

    if (line.trim().startsWith("|") && /^\s*\|?\s*:?-{3,}/.test(lines[i + 1] ?? "")) {
      const head = splitRow(line);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) { rows.push(splitRow(lines[i])); i += 1; }
      blocks.push(
        <div key={next()} className="my-6 overflow-x-auto rounded-2xl border border-foreground/12">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm leading-relaxed">
            <thead className="bg-foreground/[0.04]">
              <tr>{head.map((cell, c) => <th key={c} className="px-4 py-3 align-top font-semibold text-foreground">{renderInline(cell)}</th>)}</tr>
            </thead>
            <tbody>
              {rows.map((row, r) => (
                <tr key={r} className="border-t border-foreground/10">
                  {row.map((cell, c) => <td key={c} className="px-4 py-3 align-top text-muted-foreground">{renderInline(cell)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    if (/^\s*[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) { items.push(lines[i].replace(/^\s*[-*]\s+/, "")); i += 1; }
      blocks.push(
        <ul key={next()} className="my-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground marker:text-primary/60">
          {items.map((item, n) => <li key={n}>{renderInline(item)}</li>)}
        </ul>,
      );
      continue;
    }

    const paragraph: string[] = [];
    while (
      i < lines.length && lines[i].trim() && !/^(#{2,4}\s|---+\s*$|\s*[-*]\s+)/.test(lines[i]) &&
      !(lines[i].trim().startsWith("|") && /^\s*\|?\s*:?-{3,}/.test(lines[i + 1] ?? ""))
    ) { paragraph.push(lines[i]); i += 1; }
    blocks.push(
      <p key={next()} className="my-4 text-base leading-relaxed text-muted-foreground">
        {paragraph.map((text, n) => (
          <span key={n}>
            {renderInline(text.replace(/\s{2,}$/, ""))}
            {n < paragraph.length - 1 && /\s{2,}$/.test(text) ? <br /> : n < paragraph.length - 1 ? " " : null}
          </span>
        ))}
      </p>,
    );
  }

  return <>{blocks}</>;
}
