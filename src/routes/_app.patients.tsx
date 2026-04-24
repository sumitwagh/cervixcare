import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, SlidersHorizontal } from "lucide-react";
import { PageHeader } from "@/components/AppShell";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { patients } from "@/lib/data";

export const Route = createFileRoute("/_app/patients")({
  component: PatientsPage,
});

const statusTone: Record<string, string> = {
  Intake: "bg-secondary text-secondary-foreground",
  Recommended: "bg-accent-soft text-accent",
  "Sample Collected": "bg-[oklch(0.96_0.05_85)] text-[oklch(0.5_0.12_75)]",
  "At Lab": "bg-[oklch(0.95_0.04_280)] text-[oklch(0.4_0.14_280)]",
  "Results In": "bg-[oklch(0.94_0.07_155)] text-[oklch(0.4_0.13_155)]",
  "Follow-up": "bg-[oklch(0.96_0.05_25)] text-destructive",
};

function PatientsPage() {
  return (
    <div className="mx-auto max-w-[1400px]">
      <PageHeader
        title="Patients"
        description={`${patients.length * 161} active records · ${patients.length} updated today`}
        actions={
          <Button size="sm" asChild>
            <Link to="/intake">+ New patient</Link>
          </Button>
        }
      />

      <div className="rounded-2xl border border-border bg-card shadow-[var(--shadow-card)]">
        <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search by name, MRN, or test ID" className="h-10 pl-9" />
          </div>
          <Button variant="outline" size="sm" className="h-10"><SlidersHorizontal className="mr-1.5 h-4 w-4" /> Filters</Button>
        </div>

        <ul className="divide-y divide-border">
          {patients.map((p) => (
            <li key={p.id} className="flex flex-col gap-2 px-4 py-4 hover:bg-secondary/40 sm:flex-row sm:items-center sm:gap-6">
              <div className="flex flex-1 items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-sm font-semibold">
                  {p.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                </span>
                <div>
                  <p className="font-medium text-foreground">{p.name}</p>
                  <p className="text-xs text-muted-foreground">{p.mrn} · {p.age}y</p>
                </div>
              </div>
              <Badge className={`${statusTone[p.status]} border-0`}>{p.status}</Badge>
              <p className="text-xs text-muted-foreground sm:w-56">{p.lastAction}</p>
              <p className="text-xs text-muted-foreground sm:w-24 sm:text-right">{p.lastActionAt}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
