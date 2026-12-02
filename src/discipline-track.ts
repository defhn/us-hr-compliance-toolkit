export type DisciplineSeverity = "minor" | "moderate" | "severe";

export interface DisciplineContext {
  severity: DisciplineSeverity;
  priorDocumentedCoaching: boolean;
  safetyOrComplianceImpact: boolean;
  protectedEventWithin90Days: boolean;
}

export interface DisciplineRecommendation {
  recommendation: "letter_of_caution" | "formal_written_warning";
  requiresHrReview: boolean;
  note: string;
}

/**
 * Helps distinguish informal coaching (letter of caution) from formal
 * progressive discipline (written warning).
 */
export function recommendDisciplineTrack(
  ctx: DisciplineContext
): DisciplineRecommendation {
  if (ctx.severity === "severe" || ctx.safetyOrComplianceImpact) {
    return {
      recommendation: "formal_written_warning",
      requiresHrReview: ctx.protectedEventWithin90Days,
      note: "Document observable dates and policy citations; avoid informal caution labels.",
    };
  }

  if (ctx.severity === "moderate" && ctx.priorDocumentedCoaching) {
    return {
      recommendation: "formal_written_warning",
      requiresHrReview: ctx.protectedEventWithin90Days,
      note: "Prior coaching exists; escalate cleanly to a formal warning with a 30-day target.",
    };
  }

  return {
    recommendation: "letter_of_caution",
    requiresHrReview: ctx.protectedEventWithin90Days,
    note: "Appropriate for first-time minor issues; keep tone factual and non-punitive.",
  };
}
