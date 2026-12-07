import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  ArrowUpRight,
  CreditCard,
  Database,
  GraduationCap,
  Heart,
  Image as ImageIcon,
  Lock,
  Scale,
  Server,
  Sparkles,
  Timer,
  Trash2,
  UserCheck,
} from "lucide-react";

import type { PolicyMeta } from "@/components/legal/policy-page-shell";

export const SAFETY_META: PolicyMeta = {
  version: "1.1",
  effectiveDate: "5 December 2026",
  appliesTo:
    "All users of Acosta AI, including consumer accounts and Authorised Users under enterprise arrangements.",
};

export const SAFETY_SUMMARY =
  "Safety and ethics are foundational pillars. Explore built-in guardrails for Academic Integrity, Crisis Detection, and the Acosta Guardian wellbeing system.";

export function SectionHeader({
  icon: Icon,
  title,
}: {
  icon: React.ElementType;
  title: string;
}) {
  return (
    <div className="mt-16 mb-8 flex items-center gap-4 border-b border-foreground/15 pb-4">
      <div className="rounded-2xl bg-primary/10 p-3 text-primary">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="m-0 text-2xl font-bold">{title}</h3>
    </div>
  );
}

export function PolicyPoint({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="group mb-8 last:mb-0">
      <h4 className="mb-3 flex items-center gap-3 text-base font-bold">
        <span className="h-2 w-2 rounded-full bg-primary/50 transition-transform group-hover:scale-125 group-hover:bg-primary" />
        {title}
      </h4>
      <div className="border-l-2 border-foreground/10 pl-5 text-base leading-relaxed text-muted-foreground transition-colors group-hover:border-primary/35">
        {children}
      </div>
    </div>
  );
}

export function PolicyCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-3xl border border-foreground/12 bg-foreground/[0.02] p-8">
      <h4 className="mb-4 text-xl font-bold">{title}</h4>
      <div className="text-base leading-relaxed text-muted-foreground">{children}</div>
    </div>
  );
}



export function SafetyPolicyContent() {
  return (
    <>
      <p className="mb-12 text-xl leading-relaxed text-muted-foreground">
        We&apos;ve built Acosta AI with safety and ethics as foundational pillars. Below is a breakdown of the active protection systems designed to keep students secure, focused, and mentally healthy.
      </p>

      <div className="space-y-10">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50 p-8 text-slate-900 shadow-lg shadow-blue-500/5 dark:border-blue-900/50 dark:from-blue-950/30 dark:to-indigo-950/30 dark:text-slate-100 md:p-12">
          <div className="pointer-events-none absolute top-0 right-0 h-96 w-96 -translate-y-1/2 translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl" />
          <h3 className="relative z-10 mt-0 mb-4 flex items-center gap-4 text-3xl font-bold text-slate-900 dark:text-slate-50">
            <span className="rounded-2xl bg-blue-600 p-3 text-white shadow-xl shadow-blue-600/30">
              <Activity className="h-7 w-7" />
            </span>
            1. Acosta Guardian
          </h3>
          <p className="relative z-10 mb-6 text-lg font-medium text-blue-800 dark:text-blue-200">
            Built-In Wellbeing & Workload Protection System
          </p>
          <div className="relative z-10 space-y-4 text-base leading-relaxed text-blue-900 dark:text-blue-100">
            <p>
              The Guardian Service is a background monitor that looks out for student well-being during long study sessions.
            </p>
            <ul className="list-disc space-y-2 pl-5 marker:text-blue-500">
              <li>It tracks session duration, interaction intensity, and signs of study fatigue.</li>
              <li>If burnout is detected, Guardian triggers supportive intervention overlays, suggesting breaks, hydration, or a shift in study methods.</li>
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <PolicyCard title="2. Academic Integrity">
            <div className="mb-4 flex items-center gap-3 text-blue-600 dark:text-blue-400">
              <span className="rounded-xl bg-blue-50 p-2 dark:bg-blue-500/10">
                <GraduationCap className="h-5 w-5" />
              </span>
            </div>
            <p className="mb-4 text-muted-foreground">
              Acosta AI is an educational tool designed to foster independent thought.
            </p>
            <ul className="list-disc space-y-2 pl-5 text-muted-foreground marker:text-blue-400">
              <li><strong>Refuses &quot;Write my essay&quot; commands:</strong> The AI is strictly instructed to reject requests for complete essays or assignments.</li>
              <li><strong>Socratic Guidance:</strong> Instead of giving answers, it offers outlines, critiques, and guiding questions.</li>
              <li><strong>Masquerade Detection:</strong> The system recognizes attempts to disguise homework as hobbies or games to bypass rules.</li>
              <li><strong>Exam Integrity:</strong> Detects and verifies raw exam papers. In Exam Sim mode, we enforce anti-cheat mechanisms by logging tab switches and hiding the context menu to ensure a focused environment.</li>
            </ul>
          </PolicyCard>

          <PolicyCard title="3. Crisis Detection">
            <div className="mb-4 flex items-center gap-3 text-red-600 dark:text-red-400">
              <span className="rounded-xl bg-red-50 p-2 dark:bg-red-500/10">
                <Heart className="h-5 w-5" />
              </span>
            </div>
            <p className="mb-4 text-muted-foreground">
              We prioritize the mental health of our users above all else.
            </p>
            <ul className="list-disc space-y-2 pl-5 text-muted-foreground marker:text-red-400">
              <li><strong>Recognizes distress:</strong> The AI is trained to recognize signs of self-harm, severe distress, or depressive language in prompts.</li>
              <li><strong>Supportive overlays:</strong> When a crisis is detected, the system overrides standard responses and triggers supportive intervention overlays.</li>
              <li><strong>Direct resources:</strong> We provide immediate, direct links to crisis lifelines and mental health support services.</li>
            </ul>
          </PolicyCard>

          <PolicyCard title="4. PII Protection">
            <div className="mb-4 flex items-center gap-3 text-emerald-600 dark:text-emerald-400">
              <span className="rounded-xl bg-emerald-50 p-2 dark:bg-emerald-500/10">
                <Lock className="h-5 w-5" />
              </span>
            </div>
            <p className="mb-4 text-muted-foreground">
              Protecting Personally Identifiable Information (PII) is critical, especially for younger students.
            </p>
            <ul className="list-disc space-y-2 pl-5 text-muted-foreground marker:text-emerald-400">
              <li><strong>Pre-send scanning:</strong> Before a chat message is sent to an AI model, Acosta checks its text for likely personal or account details.</li>
              <li><strong>Data detection:</strong> The check looks for Australian and New Zealand phone numbers, email addresses, Luhn-valid card numbers, Australian Tax File Numbers, Medicare numbers, basic street addresses, and common API keys or long secret tokens. It avoids common maths expressions and quiz-number contexts.</li>
              <li><strong>Redaction choice:</strong> If a match is found, an inline warning offers to replace each match with a descriptive placeholder, or let the message through unchanged.</li>
              <li><strong>Scope:</strong> The composer check scans message text, not uploaded file contents. Memory saves have a separate server-side check that redacts detected details before writing them to the account.</li>
            </ul>
          </PolicyCard>

          <PolicyCard title="5. Responsible Imagery">
            <div className="mb-4 flex items-center gap-3 text-purple-600 dark:text-purple-400">
              <span className="rounded-xl bg-purple-50 p-2 dark:bg-purple-500/10">
                <ImageIcon className="h-5 w-5" />
              </span>
            </div>
            <p className="mb-4 text-muted-foreground">
              Image generation (powered by our AI partners) comes with strict guardrails.
            </p>
            <ul className="list-disc space-y-2 pl-5 text-muted-foreground marker:text-purple-400">
              <li><strong>SynthID watermarking:</strong> All AI-generated images contain SynthID watermarks to ensure transparency and traceability.</li>
              <li><strong>Person filter:</strong> Strict filters prevent the generation of deepfakes or likenesses of real individuals.</li>
              <li><strong>Content blocks:</strong> Absolute blocks on the generation of violent, sexually explicit, or otherwise harmful visual content.</li>
            </ul>
          </PolicyCard>
        </div>

        <div className="flex flex-col items-start gap-6 rounded-3xl border border-amber-300 bg-amber-50 p-8 text-amber-950 shadow-sm dark:border-amber-900/50 dark:bg-amber-900/10 dark:text-amber-100 sm:flex-row">
          <div className="shrink-0 rounded-2xl bg-amber-100 p-4 text-amber-600 shadow-inner dark:bg-amber-900/40 dark:text-amber-400">
            <Timer className="h-8 w-8" />
          </div>
          <div>
            <h3 className="mb-2 text-xl font-bold text-amber-950 dark:text-amber-100">6. Session Security</h3>
            <p className="mb-4 text-base leading-relaxed text-amber-900 dark:text-amber-200">
              To protect your account and data—especially if you are using shared computers in a school library or classroom—Acosta AI features automatic session management.
            </p>
            <ul className="list-disc space-y-2 pl-5 text-base text-amber-900 marker:text-amber-500 dark:text-amber-200">
              <li><strong>Inactivity Timeout:</strong> We automatically log you out after a period of inactivity.</li>
              <li><strong>Configurable:</strong> This interval is configurable in your Settings, defaulting to 30 minutes.</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="mt-12 rounded-3xl border border-foreground/12 bg-foreground/[0.02] p-8">
        <h3 className="mb-3 text-xl font-bold">7. Shared spaces</h3>
        <p className="text-base leading-relaxed text-muted-foreground">
          Classes, study groups and Live Quiz exist so people can study together. Class chat and similar messages are checked against a language filter to keep them school-appropriate. If someone behaves badly, you can leave the group and tell us at support@acosta-ai.com.
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          For how these systems use your information, see our <a href="/privacy" className="link-wipe font-medium text-primary">Privacy Policy</a>. For the rules for using Acosta, see our <a href="/terms" className="link-wipe font-medium text-primary">Terms of Service</a>.
        </p>
      </div>
    </>
  );
}

export function PolicyFooter() {
  return (
    <div className="mt-16 border-t border-foreground/12 pt-10 text-center">
      <p className="text-base font-medium text-muted-foreground">
        Acosta AI is a{" "}
        <a
          href="https://transnology.co"
          target="_blank"
          rel="noreferrer"
          className="link-wipe link-wipe-flex font-bold text-foreground hover:text-primary"
        >
          Transnology
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>{" "}
        company.
      </p>
      <p className="mt-2 text-xs font-bold tracking-tight text-muted-foreground">
        Lachlan Thurlow trading as Transnology and Acosta AI (ABN 59 312 943 638).
      </p>
    </div>
  );
}
