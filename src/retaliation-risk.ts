export type DisciplineAction = "caution" | "written_warning" | "pip" | "termination";

export interface RetaliationRiskInput {
  daysSinceProtectedEvent: number;
  hasPreEventDocumentation: boolean;
  sameManagerAsComplaint: boolean;
  actionType: DisciplineAction;
}

export interface RetaliationRiskResult {
  score: number;
  tier: "LOW" | "MODERATE" | "HIGH";
  flags: string[];
}

/**
 * Computes a deterministic baseline retaliation risk score based on
 * temporal proximity, pre-complaint paper trail, and decision-maker overlap.
 */
export function computeBaselineRisk(
  input: RetaliationRiskInput
): RetaliationRiskResult {
  let score = 0;
  const flags: string[] = [];

  if (input.daysSinceProtectedEvent <= 30) {
    score += 40;
    flags.push("High temporal proximity (<= 30 days since protected activity)");
  } else if (input.daysSinceProtectedEvent <= 90) {
    score += 25;
    flags.push("Moderate temporal proximity (31-90 days since protected activity)");
  }

  if (!input.hasPreEventDocumentation) {
    score += 25;
    flags.push("No documented performance history prior to protected event");
  }

  if (input.sameManagerAsComplaint) {
    score += 20;
    flags.push("Same manager involved in both complaint and adverse action");
  }

  if (input.actionType === "termination") score += 15;
  if (input.actionType === "pip") score += 10;

  const clamped = Math.min(score, 100);
  const tier = clamped >= 65 ? "HIGH" : clamped >= 35 ? "MODERATE" : "LOW";

  return { score: clamped, tier, flags };
}
