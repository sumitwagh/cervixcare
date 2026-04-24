import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, ArrowRight, CheckCircle2, Download, FileText, FlaskConical, HelpCircle } from "lucide-react";
import { PageHeader } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/_app/results")({
  component: ResultsPage,
});

type Result = {
  id: string;
  patient: string;
  mrn: string;
  age: number;
  test: string;
  lab: string;
  date: string;
  outcome: "Negative" | "Positive" | "Inconclusive";
  detail: string;
};

const results: Result[] = [
  { id: "r-1", patient: "Grace Wanjiku", mrn: "MRN-10287", age: 33, test: "HPV Self-Test", lab: "PathLab North", date: "23 Apr 2025 · 08:14", outcome: "Negative", detail: "hrHPV not detected. Routine recall in 5 years." },
  { id: "r-2", patient: "Beatrice Okonkwo", mrn: "MRN-10398", age: 47, test: "Pap Smear (LBC)", lab: "Central Cytology", date: "22 Apr 2025 · 16:42", outcome: "Positive", detail: "HSIL detected. Refer to colposcopy within 4 weeks." },
  { id: "r-3", patient: "Camila Restrepo", mrn: "MRN-10377", age: 29, test: "HPV Self-Test", lab: "PathLab North", date: "22 Apr 2025 · 11:08", outcome: "Inconclusive", detail: "Insufficient cellularity. Recollect sample within 14 days." },
];

const tone: Record<Result["outcome"], { card: string; chip: string; icon: typeof CheckCircle2 }> = {
  Negative: {
    card: "border-[oklch(0.55_0.14_155/0.3)] bg-[oklch(0.97_0.04_155)]",
    chip: "bg-[oklch(0.55_0.14_155)] text-white",
    icon: CheckCircle2,
  },
  Positive: {
    card: "border-destructive/30 bg-[oklch(0.98_0.03_25)]",
    chip: "bg-destructive text-destructive-foreground",
    icon: AlertTriangle,
  },
  Inconclusive: {
    card: "border-warning/40 bg-[oklch(0.98_0.05_85)]",
    chip: "bg-warning text-warning-foreground",
    icon: HelpCircle,
  },
};

function ResultsPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        title="Results"
        description="3 results received in the last 24 hours"
        actions={
          <Button variant="outline" size="sm"><Download className="mr-1.5 h-4 w-4" /> Export all</Button>
        }
      />

      <div className="space-y-4">
        {results.map((r) => {
          const t = tone[r.outcome];
          const Icon = t.icon;
          return (
            <div key={r.id} className={`rounded-2xl border ${t.card} p-5 shadow-[var(--shadow-card)] sm:p-6`}>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${t.chip}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-base font-semibold text-foreground">{r.patient}</p>
                      <Badge variant="outline" className="border-border text-[10px]">{r.mrn}</Badge>
                      <span className="text-xs text-muted-foreground">· {r.age}y</span>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      <FlaskConical className="mr-1 inline h-3 w-3" />
                      {r.test} · {r.lab} · {r.date}
                    </p>
                    <p className="mt-3 text-sm text-foreground">{r.detail}</p>
                  </div>
                </div>
                <div className="flex flex-col items-start gap-2 sm:items-end">
                  <Badge className={`${t.chip} border-0 text-xs`}>{r.outcome}</Badge>
                </div>
              </div>

              <div className="mt-5 flex flex-col-reverse gap-2 border-t border-border/60 pt-4 sm:flex-row sm:items-center sm:justify-between">
                <Button variant="ghost" size="sm" className="text-muted-foreground"><FileText className="mr-1.5 h-4 w-4" /> Lab report PDF</Button>
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" size="sm"><Download className="mr-1.5 h-4 w-4" /> Download report</Button>
                  <Button size="sm">View next steps <ArrowRight className="ml-1.5 h-4 w-4" /></Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
