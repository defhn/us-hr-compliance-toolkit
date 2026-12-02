export interface GroupCounts {
  label: string;
  totalBefore: number;
  laidOff: number;
}

export interface GroupResult {
  label: string;
  retained: number;
  retentionRate: number;
  impactRatio: number;
  flaggedAdverseImpact: boolean;
}

export interface FourFifthsAudit {
  highestRetentionRate: number;
  results: GroupResult[];
  hasAnyRedFlag: boolean;
}

/**
 * Evaluates retention rates across demographic or age groups under the
 * EEOC four-fifths (80%) adverse impact rule for layoffs / reductions in force.
 */
export function evaluateFourFifthsRule(groups: GroupCounts[]): FourFifthsAudit {
  const validGroups = groups.filter((g) => g.totalBefore > 0);
  if (validGroups.length === 0) {
    return { highestRetentionRate: 0, results: [], hasAnyRedFlag: false };
  }

  const withRates = validGroups.map((g) => {
    const safeLaidOff = Math.min(Math.max(g.laidOff, 0), g.totalBefore);
    const retained = g.totalBefore - safeLaidOff;
    const retentionRate = retained / g.totalBefore;
    return { ...g, retained, retentionRate };
  });

  const highestRetentionRate = Math.max(...withRates.map((g) => g.retentionRate));

  const results: GroupResult[] = withRates.map((g) => {
    const impactRatio =
      highestRetentionRate > 0 ? g.retentionRate / highestRetentionRate : 1;

    return {
      label: g.label,
      retained: g.retained,
      retentionRate: Number(g.retentionRate.toFixed(4)),
      impactRatio: Number(impactRatio.toFixed(4)),
      flaggedAdverseImpact: impactRatio < 0.8,
    };
  });

  return {
    highestRetentionRate: Number(highestRetentionRate.toFixed(4)),
    results,
    hasAnyRedFlag: results.some((r) => r.flaggedAdverseImpact),
  };
}
