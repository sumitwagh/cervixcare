import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, Info, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export const Route = createFileRoute("/_app/intake")({
  component: IntakePage,
});

const steps = [
  { id: 1, title: "Basic Info", desc: "Identity & contact" },
  { id: 2, title: "Screening History", desc: "Past tests & dates" },
  { id: 3, title: "Risk Factors", desc: "Medical & lifestyle" },
] as const;

const medicalConditions = [
  "Previous abnormal Pap result",
  "Immunocompromised (HIV, transplant)",
  "Smoker (current or former)",
  "Multiple sexual partners",
  "Family history of cervical cancer",
  "DES exposure in utero",
];

function IntakePage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [name, setName] = useState("Isabella Moreau");
  const [age, setAge] = useState("36");
  const [phone, setPhone] = useState("+1 (415) 555-0142");
  const [previous, setPrevious] = useState(true);
  const [lastDate, setLastDate] = useState("2022-03-14");
  const [previousResult, setPreviousResult] = useState("normal");
  const [conditions, setConditions] = useState<string[]>(["Smoker (current or former)"]);

  const toggleCondition = (c: string) =>
    setConditions((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]));

  const next = () => (step < 3 ? setStep(step + 1) : navigate({ to: "/recommendation" }));
  const back = () => step > 1 && setStep(step - 1);

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader
        title="New patient intake"
        description="Capture the essentials. The system will recommend the best test."
      />

      {/* Stepper */}
      <ol className="mb-6 flex items-center gap-2 sm:gap-4">
        {steps.map((s, i) => {
          const done = step > s.id;
          const active = step === s.id;
          return (
            <li key={s.id} className="flex flex-1 items-center gap-3">
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                  done ? "bg-primary text-primary-foreground" : active ? "bg-primary-soft text-primary ring-4 ring-primary/15" : "bg-secondary text-muted-foreground"
                }`}
              >
                {done ? <CheckCircle2 className="h-5 w-5" /> : s.id}
              </div>
              <div className="hidden min-w-0 sm:block">
                <p className={`text-sm font-medium ${active || done ? "text-foreground" : "text-muted-foreground"}`}>{s.title}</p>
                <p className="text-xs text-muted-foreground">{s.desc}</p>
              </div>
              {i < steps.length - 1 && <div className={`h-0.5 flex-1 rounded-full ${done ? "bg-primary" : "bg-border"}`} />}
            </li>
          );
        })}
      </ol>

      <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)] sm:p-7">
        {step === 1 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-lg font-semibold">Basic information</h2>
              <p className="text-sm text-muted-foreground">Confirm patient identity before continuing.</p>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="name">Full name</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} className="h-11" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="age">Age</Label>
                <Input id="age" type="number" value={age} onChange={(e) => setAge(e.target.value)} className="h-11" />
                <p className="text-[11px] text-muted-foreground">Screening recommended for women 25–65.</p>
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="phone">Phone (for SMS reminders)</Label>
                <Input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} className="h-11" />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-lg font-semibold">Screening history</h2>
              <p className="text-sm text-muted-foreground">Helps us decide if a self-test is appropriate.</p>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-border bg-secondary/40 p-4">
              <div>
                <p className="text-sm font-medium text-foreground">Has had a previous screening</p>
                <p className="text-xs text-muted-foreground">Pap smear, HPV test, or co-test.</p>
              </div>
              <Switch checked={previous} onCheckedChange={setPrevious} />
            </div>
            {previous && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="last">Last screening date</Label>
                  <div className="relative">
                    <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input id="last" type="date" value={lastDate} onChange={(e) => setLastDate(e.target.value)} className="h-11 pl-9" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label>Previous result</Label>
                  <RadioGroup value={previousResult} onValueChange={setPreviousResult} className="grid grid-cols-3 gap-2">
                    {["normal", "abnormal", "unknown"].map((r) => (
                      <Label key={r} className={`flex cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-xs font-medium capitalize transition-colors ${previousResult === r ? "border-primary bg-primary-soft text-primary" : "border-border bg-background text-muted-foreground"}`}>
                        <RadioGroupItem value={r} className="sr-only" />
                        {r}
                      </Label>
                    ))}
                  </RadioGroup>
                </div>
              </div>
            )}
            <div className="flex items-start gap-2 rounded-lg bg-accent-soft p-3 text-xs text-accent">
              <Info className="mt-0.5 h-4 w-4 shrink-0" />
              <p>Patients with a normal result less than 5 years ago are typically eligible for HPV self-testing.</p>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-lg font-semibold">Risk factors</h2>
              <p className="text-sm text-muted-foreground">Select all that apply. This adjusts the recommendation.</p>
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {medicalConditions.map((c) => {
                const checked = conditions.includes(c);
                return (
                  <Label key={c} className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors ${checked ? "border-primary bg-primary-soft" : "border-border bg-background hover:bg-secondary/40"}`}>
                    <Checkbox checked={checked} onCheckedChange={() => toggleCondition(c)} className="mt-0.5" />
                    <span className="text-sm font-medium text-foreground">{c}</span>
                  </Label>
                );
              })}
            </div>
          </div>
        )}

        <div className="mt-7 flex flex-col-reverse gap-2 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
          <Button variant="ghost" onClick={back} disabled={step === 1}>
            <ArrowLeft className="mr-1.5 h-4 w-4" /> Back
          </Button>
          <div className="flex items-center gap-2">
            <p className="hidden text-xs text-muted-foreground sm:block">Step {step} of {steps.length}</p>
            <Button onClick={next} className="h-11 px-5">
              {step === 3 ? <><Sparkles className="mr-1.5 h-4 w-4" /> Get Recommendation</> : <>Continue <ArrowRight className="ml-1.5 h-4 w-4" /></>}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
