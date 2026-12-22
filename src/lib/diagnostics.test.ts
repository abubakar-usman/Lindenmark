import { describe, it, expect } from "vitest";
import {
  calculateCashRunway,
  calculateEsgReadiness,
  calculatePppBankability,
  ESG_QUESTIONS,
  type EsgAnswerValue,
} from "./diagnostics";
import { escapeCsvCell, buildCsv } from "./csv";

describe("Cash Runway & Working Capital Diagnostic", () => {
  it("computes CCC = DSO + DIO - DPO and Critical runway band when < 3 months", () => {
    const res = calculateCashRunway({
      cashOnHand: 200000,
      monthlyOutflows: 180000,
      monthlyCollections: 100000,
      dso: 60,
      dio: 45,
      dpo: 30,
      monthlyDebtService: 20000,
    });
    expect(res.cccDays).toBe(75);
    expect(res.netMonthlyBurn).toBe(100000);
    expect(res.runwayMonths).toBe(2);
    expect(res.riskBand).toBe("Critical");
    expect(res.projections).toHaveLength(6);
  });

  it("identifies Resilient cash-flow positive position when collections exceed outflows", () => {
    const res = calculateCashRunway({
      cashOnHand: 500000,
      monthlyOutflows: 100000,
      monthlyCollections: 150000,
      dso: 30,
      dio: 20,
      dpo: 35,
      monthlyDebtService: 10000,
    });
    expect(res.cccDays).toBe(15);
    expect(res.netMonthlyBurn).toBe(-40000);
    expect(res.runwayMonths).toBeNull();
    expect(res.riskBand).toBe("Resilient");
  });
});

describe("ESG & IFRS S1/S2 Readiness Self-Check", () => {
  it("scores 100% Assurance-Ready when all 12 questions are answered Yes (2)", () => {
    const answers = Object.fromEntries(
      ESG_QUESTIONS.map((q) => [q.id, 2 as EsgAnswerValue])
    );
    const res = calculateEsgReadiness(answers);
    expect(res.overallPercent).toBe(100);
    expect(res.readinessTier).toBe("Assurance-Ready");
    expect(res.pillarScores).toHaveLength(4);
    expect(res.topFixes).toHaveLength(3);
  });

  it("scores 50% Developing when all answers are Partial (1)", () => {
    const answers = Object.fromEntries(
      ESG_QUESTIONS.map((q) => [q.id, 1 as EsgAnswerValue])
    );
    const res = calculateEsgReadiness(answers);
    expect(res.overallPercent).toBe(50);
    expect(res.readinessTier).toBe("Developing");
  });
});

describe("PPP Project Bankability Pre-Screen", () => {
  it("computes weighted score and identifies Tender-Ready projects", () => {
    const res = calculatePppBankability({
      sector: "Energy & Renewables",
      capexMillionUsd: 120,
      feasibilityMaturity: 90,
      revenueCertainty: 85,
      riskAllocationClarity: 80,
      regulatoryLandReadiness: 85,
      fxClimateResilience: 80,
    });
    expect(res.score).toBe(85);
    expect(res.band).toBe("Tender-Ready");
  });

  it("flags structural blockers on low maturity inputs", () => {
    const res = calculatePppBankability({
      sector: "Transport & Logistics",
      capexMillionUsd: 350,
      feasibilityMaturity: 35,
      revenueCertainty: 40,
      riskAllocationClarity: 30,
      regulatoryLandReadiness: 25,
      fxClimateResilience: 40,
    });
    expect(res.score).toBeLessThan(40);
    expect(res.band).toBe("Pre-Concept");
    expect(res.blockers.length).toBeGreaterThanOrEqual(4);
  });
});

describe("RFC-4180 CSV Formula Injection Guard", () => {
  it("prefixes dangerous formula starters (=, +, -, @) with single quote", () => {
    expect(escapeCsvCell("=CMD('calc')")).toBe("'=CMD('calc')");
    expect(escapeCsvCell("+1234")).toBe("'+1234");
    expect(escapeCsvCell("-100")).toBe("'-100");
    expect(escapeCsvCell("@SUM(A1:A2)")).toBe("'@SUM(A1:A2)");
  });

  it("quotes cells containing commas or quotes properly", () => {
    const csv = buildCsv(["Col1", "Col2"], [['Hello, "World"', "Safe"]]);
    expect(csv).toContain('"Hello, ""World""",Safe');
  });
});
