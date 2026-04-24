export type PatientStatus = "Intake" | "Recommended" | "Sample Collected" | "At Lab" | "Results In" | "Follow-up";
export type RiskLevel = "Low" | "Moderate" | "High";

export type Patient = {
  id: string;
  mrn: string;
  name: string;
  age: number;
  status: PatientStatus;
  risk: RiskLevel;
  lastAction: string;
  lastActionAt: string;
  recommendation: "HPV Self-Test" | "Clinic Test (Pap Smear)" | "Co-test (HPV + Pap)";
  stage: number; // 0..4 in tracking timeline
};

export const patients: Patient[] = [
  { id: "p-10421", mrn: "MRN-10421", name: "Anaya Krishnamurthy", age: 34, status: "Sample Collected", risk: "Moderate", lastAction: "Self-test kit dispensed", lastActionAt: "12 min ago", recommendation: "HPV Self-Test", stage: 1 },
  { id: "p-10398", mrn: "MRN-10398", name: "Beatrice Okonkwo", age: 47, status: "Results In", risk: "High", lastAction: "Pap smear result uploaded", lastActionAt: "1 hr ago", recommendation: "Clinic Test (Pap Smear)", stage: 4 },
  { id: "p-10377", mrn: "MRN-10377", name: "Camila Restrepo", age: 29, status: "At Lab", risk: "Low", lastAction: "Sample shipped to PathLab North", lastActionAt: "3 hr ago", recommendation: "HPV Self-Test", stage: 2 },
  { id: "p-10356", mrn: "MRN-10356", name: "Daniela Souza", age: 52, status: "Recommended", risk: "Moderate", lastAction: "Recommendation generated", lastActionAt: "Today, 09:14", recommendation: "Co-test (HPV + Pap)", stage: 0 },
  { id: "p-10342", mrn: "MRN-10342", name: "Esther Nakamura", age: 38, status: "Intake", risk: "Low", lastAction: "Risk questionnaire started", lastActionAt: "Today, 08:51", recommendation: "HPV Self-Test", stage: 0 },
  { id: "p-10311", mrn: "MRN-10311", name: "Farida Al-Mansouri", age: 41, status: "Follow-up", risk: "High", lastAction: "Colposcopy referral sent", lastActionAt: "Yesterday", recommendation: "Clinic Test (Pap Smear)", stage: 4 },
  { id: "p-10287", mrn: "MRN-10287", name: "Grace Wanjiku", age: 33, status: "Results In", risk: "Low", lastAction: "Negative result, recall in 5y", lastActionAt: "Yesterday", recommendation: "HPV Self-Test", stage: 4 },
  { id: "p-10264", mrn: "MRN-10264", name: "Hana Petrović", age: 45, status: "Sample Collected", risk: "Moderate", lastAction: "Cervical sample logged", lastActionAt: "2 days ago", recommendation: "Co-test (HPV + Pap)", stage: 1 },
];

export const summary = {
  totalPatients: 1284,
  testsPending: 73,
  resultsReceived: 412,
  highRisk: 21,
};

export const stages = [
  "Test Ordered",
  "Sample Collected",
  "Sent to Lab",
  "Results Pending",
  "Results Received",
] as const;

export function getPatient(id: string) {
  return patients.find((p) => p.id === id) ?? patients[0];
}
