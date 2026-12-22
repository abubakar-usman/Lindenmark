export const DIAGNOSTIC_DISCLAIMER =
  "Indicative educational diagnostic only — does not constitute formal financial, legal, audit, or investment advice.";

export interface CashRunwayInput {
  cashOnHand: number;
  monthlyOutflows: number;
  monthlyCollections: number;
  dso: number;
  dio: number;
  dpo: number;
  monthlyDebtService: number;
}

export type RunwayRiskBand = "Critical" | "Tight" | "Watch" | "Resilient";

export interface CashRunwayResult {
  cccDays: number;
  netMonthlyBurn: number;
  runwayMonths: number | null; // null indicates net cash-flow positive
  riskBand: RunwayRiskBand;
  weeklyBurn: number;
  workingCapitalGapNote: string;
  projections: Array<{
    month: string;
    cashBalance: number;
    baselineBurn: number;
  }>;
  recommendations: string[];
}

export function calculateCashRunway(input: CashRunwayInput): CashRunwayResult {
  const cashOnHand = Math.max(0, input.cashOnHand);
  const monthlyOutflows = Math.max(0, input.monthlyOutflows);
  const monthlyCollections = Math.max(0, input.monthlyCollections);
  const monthlyDebtService = Math.max(0, input.monthlyDebtService);
  const dso = Math.max(0, input.dso);
  const dio = Math.max(0, input.dio);
  const dpo = Math.max(0, input.dpo);

  const cccDays = Math.round((dso + dio - dpo) * 10) / 10;
  const totalOutflow = monthlyOutflows + monthlyDebtService;
  const netMonthlyBurn = Math.round((totalOutflow - monthlyCollections) * 100) / 100;
  const weeklyBurn = Math.round((netMonthlyBurn / 4.33) * 100) / 100;

  let runwayMonths: number | null = null;
  let riskBand: RunwayRiskBand = "Resilient";

  if (netMonthlyBurn <= 0) {
    runwayMonths = null;
    riskBand = cccDays > 90 ? "Watch" : "Resilient";
  } else {
    runwayMonths = Math.round((cashOnHand / netMonthlyBurn) * 10) / 10;
    if (runwayMonths < 3) riskBand = "Critical";
    else if (runwayMonths < 6) riskBand = "Tight";
    else if (runwayMonths < 12) riskBand = "Watch";
    else riskBand = "Resilient";
  }

  const projections = Array.from({ length: 6 }, (_, idx) => {
    const m = idx + 1;
    const projected = Math.max(0, Math.round(cashOnHand - netMonthlyBurn * m));
    return {
      month: `M${m}`,
      cashBalance: projected,
      baselineBurn: Math.round(totalOutflow),
    };
  });

  const workingCapitalGapNote =
    cccDays > 75
      ? `Extended Cash Conversion Cycle (${cccDays} days) is tying up operating liquidity.`
      : cccDays < 0
      ? `Negative Cash Conversion Cycle (${cccDays} days) provides supplier-funded float.`
      : `Balanced Cash Conversion Cycle (${cccDays} days).`;

  const recommendations: string[] = [];
  if (riskBand === "Critical" || riskBand === "Tight") {
    recommendations.push(
      "Initiate a 13-week direct cash-flow command desk with daily payment triage."
    );
  }
  if (dso > 45) {
    recommendations.push(
      `Tighten DSO (${dso} days) via early-settlement incentives and overdue escalation.`
    );
  }
  if (dio > 60) {
    recommendations.push(
      `Rationalize slow-moving inventory (DIO ${dio} days) and enforce S&OP reorder caps.`
    );
  }
  if (monthlyDebtService > monthlyCollections * 0.25) {
    recommendations.push(
      "Engage senior lenders early on covenant headroom or maturity reprofiling."
    );
  }
  if (recommendations.length === 0) {
    recommendations.push(
      "Maintain rolling 13-week treasury stress tests and ring-fence growth CAPEX."
    );
  }

  return {
    cccDays,
    netMonthlyBurn,
    runwayMonths,
    riskBand,
    weeklyBurn,
    workingCapitalGapNote,
    projections,
    recommendations,
  };
}

export type EsgAnswerValue = 0 | 1 | 2; // 0 = No, 1 = Partial, 2 = Yes

export interface EsgQuestion {
  id: string;
  pillar:
    | "Board Governance"
    | "Strategy & Climate Risk"
    | "Metrics & Scope 1–3 Data"
    | "Assurance & Green Capital";
  prompt: string;
}

export const ESG_QUESTIONS: EsgQuestion[] = [
  {
    id: "gov_1",
    pillar: "Board Governance",
    prompt: "Does the Board or Audit Committee have explicit written oversight for ESG & climate risks?",
  },
  {
    id: "gov_2",
    pillar: "Board Governance",
    prompt: "Is executive accountability for sustainability targets assigned at C-suite level?",
  },
  {
    id: "gov_3",
    pillar: "Board Governance",
    prompt: "Are ESG risks integrated into the Enterprise Risk Management (ERM) register?",
  },
  {
    id: "strat_1",
    pillar: "Strategy & Climate Risk",
    prompt: "Have material physical and transition climate risks been mapped across core plants/assets?",
  },
  {
    id: "strat_2",
    pillar: "Strategy & Climate Risk",
    prompt: "Has management evaluated financial impacts under IFRS S1/S2 time horizons?",
  },
  {
    id: "strat_3",
    pillar: "Strategy & Climate Risk",
    prompt: "Is there a budgeted decarbonization or energy-efficiency CAPEX roadmap?",
  },
  {
    id: "met_1",
    pillar: "Metrics & Scope 1–3 Data",
    prompt: "Are Scope 1 & Scope 2 GHG emissions tracked using utility/fuel invoices tied to the GL?",
  },
  {
    id: "met_2",
    pillar: "Metrics & Scope 1–3 Data",
    prompt: "Have material Scope 3 categories (procurement, logistics, use of sold products) been screened?",
  },
  {
    id: "met_3",
    pillar: "Metrics & Scope 1–3 Data",
    prompt: "Are energy, water, and waste intensity KPIs tracked monthly by facility?",
  },
  {
    id: "assur_1",
    pillar: "Assurance & Green Capital",
    prompt: "Do sustainability datasets maintain audit trails comparable to financial reporting controls?",
  },
  {
    id: "assur_2",
    pillar: "Assurance & Green Capital",
    prompt: "Have sustainability KPIs been structured for green bonds, DFI lines, or sustainability-linked loans?",
  },
  {
    id: "assur_3",
    pillar: "Assurance & Green Capital",
    prompt: "Has the organization conducted an independent IFRS S1/S2 or limited-assurance dry run?",
  },
];

export interface EsgReadinessResult {
  overallPercent: number;
  readinessTier: "Foundational" | "Developing" | "Aligned" | "Assurance-Ready";
  pillarScores: Array<{
    pillar: string;
    shortLabel: string;
    score: number;
    maxScore: number;
    percent: number;
  }>;
  topFixes: string[];
}

export function calculateEsgReadiness(
  answers: Record<string, EsgAnswerValue>
): EsgReadinessResult {
  const pillars: Array<{
    name: EsgQuestion["pillar"];
    shortLabel: string;
  }> = [
    { name: "Board Governance", shortLabel: "Governance" },
    { name: "Strategy & Climate Risk", shortLabel: "Strategy" },
    { name: "Metrics & Scope 1–3 Data", shortLabel: "Metrics" },
    { name: "Assurance & Green Capital", shortLabel: "Assurance" },
  ];

  let totalScore = 0;
  const maxTotal = ESG_QUESTIONS.length * 2;

  const pillarScores = pillars.map((p) => {
    const qs = ESG_QUESTIONS.filter((q) => q.pillar === p.name);
    const score = qs.reduce((acc, q) => acc + (answers[q.id] ?? 0), 0);
    const maxScore = qs.length * 2;
    totalScore += score;
    return {
      pillar: p.name,
      shortLabel: p.shortLabel,
      score,
      maxScore,
      percent: Math.round((score / maxScore) * 100),
    };
  });

  const overallPercent = Math.round((totalScore / maxTotal) * 100);
  let readinessTier: EsgReadinessResult["readinessTier"] = "Foundational";
  if (overallPercent >= 80) readinessTier = "Assurance-Ready";
  else if (overallPercent >= 55) readinessTier = "Aligned";
  else if (overallPercent >= 30) readinessTier = "Developing";

  const sortedLowest = [...pillarScores].sort((a, b) => a.percent - b.percent);
  const fixCatalog: Record<string, string> = {
    "Board Governance":
      "Formalize Audit & Risk Committee oversight over IFRS S1/S2 disclosures and assign C-suite KPI accountability.",
    "Strategy & Climate Risk":
      "Run a plant-level physical & transition risk materiality screen tied to 3-to-5-year CAPEX budgets.",
    "Metrics & Scope 1–3 Data":
      "Connect utility and fuel ledger data to a repeatable Scope 1–2 baseline and screen priority Scope 3 suppliers.",
    "Assurance & Green Capital":
      "Establish internal-audit control trails on ESG metrics to qualify for DFI or sustainability-linked debt pricing.",
  };

  const topFixes = sortedLowest.slice(0, 3).map((p) => fixCatalog[p.pillar]);

  return {
    overallPercent,
    readinessTier,
    pillarScores,
    topFixes,
  };
}

export interface PppBankabilityInput {
  sector: "Transport & Logistics" | "Energy & Renewables" | "Water & Waste" | "Social / Health / Education" | "Urban / Digital";
  capexMillionUsd: number;
  feasibilityMaturity: number; // 0-100
  revenueCertainty: number; // 0-100 (availability / tariff / user-pay clarity)
  riskAllocationClarity: number; // 0-100
  regulatoryLandReadiness: number; // 0-100
  fxClimateResilience: number; // 0-100
}

export interface PppBankabilityResult {
  score: number; // 0-100
  band: "Pre-Concept" | "Requires Restructuring" | "Conditionally Bankable" | "Tender-Ready";
  nextPhase: string;
  blockers: string[];
  breakdown: Array<{ criterion: string; weightedScore: number; rawScore: number }>;
}

export function calculatePppBankability(
  input: PppBankabilityInput
): PppBankabilityResult {
  const clamp = (n: number) => Math.min(100, Math.max(0, n));

  const f = clamp(input.feasibilityMaturity);
  const rev = clamp(input.revenueCertainty);
  const risk = clamp(input.riskAllocationClarity);
  const reg = clamp(input.regulatoryLandReadiness);
  const fx = clamp(input.fxClimateResilience);

  // Weighted model totaling 100%
  const wFeasibility = f * 0.25;
  const wRevenue = rev * 0.25;
  const wRisk = risk * 0.2;
  const wRegulatory = reg * 0.15;
  const wFxClimate = fx * 0.15;

  const score = Math.round(wFeasibility + wRevenue + wRisk + wRegulatory + wFxClimate);

  let band: PppBankabilityResult["band"] = "Pre-Concept";
  let nextPhase = "Pre-Feasibility & Institutional Scoping";
  if (score >= 80) {
    band = "Tender-Ready";
    nextPhase = "RFQ / RFP Issuance & Market Sounding";
  } else if (score >= 60) {
    band = "Conditionally Bankable";
    nextPhase = "Concession Agreement Drafting & Fiscal Risk Sign-Off";
  } else if (score >= 40) {
    band = "Requires Restructuring";
    nextPhase = "Commercial Viability Gap & Risk Matrix Remediation";
  }

  const blockers: string[] = [];
  if (f < 60) blockers.push("Feasibility engineering & demand validation require independent technical refresh.");
  if (rev < 60) blockers.push("Payment mechanism (user-fee vs. availability payment) lacks bankable revenue certainty.");
  if (risk < 60) blockers.push("Concession risk-allocation matrix shifts unmanageable exogenous risks to private sponsors.");
  if (reg < 60) blockers.push("Land acquisition, statutory permits, or PPP authority approvals remain incomplete.");
  if (fx < 60) blockers.push("FX convertibility/indexation or climate-resilience design criteria are under-specified for DFIs.");
  if (input.capexMillionUsd > 250 && score < 70) {
    blockers.push("Large CAPEX ticket requires blended finance or sovereign guarantee support before market launch.");
  }

  if (blockers.length === 0) {
    blockers.push("No structural red flags detected; proceed to independent Value-for-Money and lender market sounding.");
  }

  return {
    score,
    band,
    nextPhase,
    blockers,
    breakdown: [
      { criterion: "Feasibility Maturity (25%)", weightedScore: Math.round(wFeasibility), rawScore: f },
      { criterion: "Revenue & Tariff Model (25%)", weightedScore: Math.round(wRevenue), rawScore: rev },
      { criterion: "Risk Allocation (20%)", weightedScore: Math.round(wRisk), rawScore: risk },
      { criterion: "Regulatory & Land (15%)", weightedScore: Math.round(wRegulatory), rawScore: reg },
      { criterion: "FX & Climate Resilience (15%)", weightedScore: Math.round(wFxClimate), rawScore: fx },
    ],
  };
}
