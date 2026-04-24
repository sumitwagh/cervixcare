import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ClipboardPlus, Filter, MoreHorizontal, Plus, ShieldAlert, Stethoscope, TrendingUp, Users } from "lucide-react";
import { PageHeader } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { patients, summary } from "@/lib/data";

export const Route = createFileRoute("/_app/dashboard")({
  component: Dashboard,
});

const stats = [
  { label: "Total Patients", value: summary.totalPatients.toLocaleString(), delta: "+8.4%", trend: "vs last month", icon: Users, tone: "accent" },
  { label: "Tests Pending", value: summary.testsPending, delta: "12 due today", trend: "across 4 labs", icon: ClipboardPlus, tone: "warning" },
  { label: "Results Received", value: summary.resultsReceived, delta: "+24 this week", trend: "97% within SLA", icon: TrendingUp, tone: "success" },
  { label: "High-Risk Cases", value: summary.highRisk, delta: "3 new", trend: "needs follow-up", icon: ShieldAlert, tone: "destructive" },
] as const;

const toneClass: Record<string, string> = {
  accent: "bg-accent-soft text-accent",
  warning: "bg-[oklch(0.97_0.06_85)] text-[oklch(0.55_0.14_75)]",
  success: "bg-[oklch(0.95_0.05_155)] text-[oklch(0.45_0.12_155)]",
  destructive: "bg-[oklch(0.96_0.04_25)] text-destructive",
};

const statusTone: Record<string, string> = {
  Intake: "bg-secondary text-secondary-foreground",
  Recommended: "bg-accent-soft text-accent",
  "Sample Collected": "bg-[oklch(0.96_0.05_85)] text-[oklch(0.5_0.12_75)]",
  "At Lab": "bg-[oklch(0.95_0.04_280)] text-[oklch(0.4_0.14_280)]",
  "Results In": "bg-[oklch(0.94_0.07_155)] text-[oklch(0.4_0.13_155)]",
  "Follow-up": "bg-[oklch(0.96_0.05_25)] text-destructive",
};

const riskTone: Record<string, string> = {
  Low: "text-[oklch(0.45_0.12_155)]",
  Moderate: "text-[oklch(0.55_0.14_75)]",
  High: "text-destructive",
};

function Dashboard() {
  return (
    <div className="mx-auto max-w-[1400px]">
      <PageHeader
        title="Good morning, Amelia"
        description="Here's the screening pipeline for Women's Health · Block C, Tuesday 23 Apr."
        actions={
          <>
            <Button variant="outline" size="sm" asChild>
              <Link to="/patients"><Users className="mr-1.5 h-4 w-4" /> View patients</Link>
            </Button>
            <Button size="sm" asChild>
              <Link to="/intake"><Plus className="mr-1.5 h-4 w-4" /> Add new patient</Link>
            </Button>
          </>
        }
      />

      {/* KPI cards */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-card)] sm:p-5">
              <div className="flex items-start justify-between">
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${toneClass[s.tone]}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-[11px] font-medium text-muted-foreground">{s.delta}</span>
              </div>
              <p className="mt-4 text-3xl font-semibold tracking-tight text-foreground">{s.value}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{s.label}</p>
              <p className="mt-2 text-[11px] text-muted-foreground">{s.trend}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Pipeline chart */}
        <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)] lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-foreground">Screening pipeline</h2>
              <p className="text-xs text-muted-foreground">Last 14 days · samples by stage</p>
            </div>
            <Button variant="outline" size="sm" className="h-8">
              <Filter className="mr-1.5 h-3.5 w-3.5" /> 14 days
            </Button>
          </div>

          <div className="mt-6 grid h-48 items-end gap-1.5" style={{ gridTemplateColumns: "repeat(14, minmax(0, 1fr))" }}>
            {[42, 38, 51, 47, 60, 55, 68, 72, 64, 78, 81, 73, 86, 92].map((v, i) => (
              <div key={i} className="flex flex-col items-center gap-1.5">
                <div
                  className="w-full rounded-md bg-gradient-to-t from-primary/80 to-primary/30"
                  style={{ height: `${v}%` }}
                />
                <span className="text-[9px] text-muted-foreground">{i + 10}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3 border-t border-border pt-4 text-sm">
            <div>
              <p className="text-xs text-muted-foreground">Self-tests</p>
              <p className="mt-0.5 text-base font-semibold text-foreground">217</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Pap smears</p>
              <p className="mt-0.5 text-base font-semibold text-foreground">148</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Co-tests</p>
              <p className="mt-0.5 text-base font-semibold text-foreground">47</p>
            </div>
          </div>
        </div>

        {/* Quick actions */}
        <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
          <h2 className="text-base font-semibold text-foreground">Quick actions</h2>
          <p className="text-xs text-muted-foreground">Jump back into a workflow</p>
          <div className="mt-4 space-y-2.5">
            <Link to="/intake" className="flex items-center justify-between rounded-xl border border-border bg-secondary/40 p-3.5 transition-colors hover:bg-secondary">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Plus className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Add new patient</p>
                  <p className="text-xs text-muted-foreground">Begin intake & risk assessment</p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground" />
            </Link>
            <Link to="/recommendation" className="flex items-center justify-between rounded-xl border border-border bg-secondary/40 p-3.5 transition-colors hover:bg-secondary">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <Stethoscope className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Start screening</p>
                  <p className="text-xs text-muted-foreground">Recommend a test in 30s</p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground" />
            </Link>
            <Link to="/results" className="flex items-center justify-between rounded-xl border border-border bg-secondary/40 p-3.5 transition-colors hover:bg-secondary">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[oklch(0.94_0.07_155)] text-[oklch(0.4_0.13_155)]">
                  <TrendingUp className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Review results</p>
                  <p className="text-xs text-muted-foreground">14 results awaiting review</p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground" />
            </Link>
          </div>
        </div>
      </div>

      {/* Recent patients */}
      <div className="mt-5 rounded-2xl border border-border bg-card shadow-[var(--shadow-card)]">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div>
            <h2 className="text-base font-semibold text-foreground">Recent patients</h2>
            <p className="text-xs text-muted-foreground">Updated in real time</p>
          </div>
          <Button variant="ghost" size="sm" className="text-primary" asChild>
            <Link to="/patients">View all <ArrowUpRight className="ml-1 h-3.5 w-3.5" /></Link>
          </Button>
        </div>

        {/* Mobile cards */}
        <ul className="divide-y divide-border md:hidden">
          {patients.slice(0, 6).map((p) => (
            <li key={p.id} className="px-4 py-3.5">
              <div className="flex items-center justify-between">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-foreground">{p.name}</p>
                  <p className="text-xs text-muted-foreground">{p.mrn} · {p.age}y · <span className={riskTone[p.risk]}>{p.risk} risk</span></p>
                </div>
                <Badge className={`${statusTone[p.status]} border-0`}>{p.status}</Badge>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">{p.lastAction} · {p.lastActionAt}</p>
            </li>
          ))}
        </ul>

        {/* Desktop table */}
        <div className="hidden md:block">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                <th className="px-5 py-3">Patient</th>
                <th className="px-5 py-3">Age</th>
                <th className="px-5 py-3">Risk</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Last action</th>
                <th className="px-5 py-3 text-right">Updated</th>
                <th className="w-10"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {patients.map((p) => (
                <tr key={p.id} className="transition-colors hover:bg-secondary/40">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-secondary-foreground">
                        {p.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                      </span>
                      <div>
                        <p className="font-medium text-foreground">{p.name}</p>
                        <p className="text-xs text-muted-foreground">{p.mrn}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-foreground">{p.age}</td>
                  <td className={`px-5 py-3.5 font-medium ${riskTone[p.risk]}`}>{p.risk}</td>
                  <td className="px-5 py-3.5">
                    <Badge className={`${statusTone[p.status]} border-0`}>{p.status}</Badge>
                  </td>
                  <td className="px-5 py-3.5 text-muted-foreground">{p.lastAction}</td>
                  <td className="px-5 py-3.5 text-right text-xs text-muted-foreground">{p.lastActionAt}</td>
                  <td className="px-2">
                    <button className="rounded-md p-1.5 text-muted-foreground hover:bg-secondary"><MoreHorizontal className="h-4 w-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
