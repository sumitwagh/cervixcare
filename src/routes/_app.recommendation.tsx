import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Building2, CheckCircle2, ClipboardEdit, Home, ShieldCheck, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/AppShell";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_app/recommendation")({
  component: RecommendationPage,
});

function RecommendationPage() {
  const navigate = useNavigate();
  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader
        title="Recommendation"
        description="Based on intake data for Isabella Moreau · 36y · MRN-10502"
      />

      <div className="rounded-2xl border border-border bg-gradient-to-br from-card to-[var(--primary-soft)] p-6 shadow-[var(--shadow-card)] sm:p-8">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
          <Sparkles className="h-4 w-4" /> Clinically suggested
        </div>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Recommended: <span className="text-primary">HPV Self-Test</span>
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Patient is between 25–65, last Pap smear was normal (within 5 years), and presents with one moderate risk factor.
          A self-collected vaginal swab is non-inferior to clinician-collected sampling for hrHPV detection and improves uptake.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            { label: "Sensitivity", value: "94.6%" },
            { label: "Time to result", value: "5–7 days" },
            { label: "Patient comfort", value: "High" },
          ].map((m) => (
            <div key={m.label} className="rounded-xl border border-border bg-card p-4">
              <p className="text-xs text-muted-foreground">{m.label}</p>
              <p className="mt-1 text-xl font-semibold text-foreground">{m.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Home className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold">Self-test kit</p>
              <p className="text-xs text-muted-foreground">Issue & instruct collection at home or in clinic privacy room.</p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-xl border border-border bg-card/60 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold">Clinic Pap smear</p>
              <p className="text-xs text-muted-foreground">Reserve for follow-up if HPV self-test is positive.</p>
            </div>
          </div>
        </div>

        <ul className="mt-6 space-y-2 text-sm text-foreground">
          {[
            "Eligible for at-home self-collection (last screening 2y ago).",
            "No history of high-grade dysplasia or immunocompromise.",
            "Smoking history flagged — schedule cessation counselling.",
          ].map((r) => (
            <li key={r} className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[oklch(0.55_0.14_155)]" />
              <span>{r}</span>
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
          <Button variant="outline" asChild>
            <Link to="/intake"><ClipboardEdit className="mr-1.5 h-4 w-4" /> Edit patient info</Link>
          </Button>
          <Button size="lg" onClick={() => navigate({ to: "/tracking" })} className="h-12 px-6">
            Proceed with test <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="mt-4 flex items-start gap-2 rounded-xl border border-border bg-secondary/40 p-4 text-xs text-muted-foreground">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
        <p>Recommendation generated using WHO 2021 cervical screening guidelines. Always combine with clinical judgment.</p>
      </div>
    </div>
  );
}
