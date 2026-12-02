# US HR Compliance Toolkit

Zero-dependency TypeScript utilities and plain-English Markdown checklists for common U.S. workplace compliance checks—designed to run **100% client-side** with zero PII leaving the browser.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6.svg)](https://www.typescriptlang.org/)

> **Disclaimer:** This repository provides educational utilities and general HR documentation checklists. It is not legal advice. Consult qualified employment counsel for jurisdiction-specific decisions.

---

## What's Included

| Module | File | What It Does | Live Web Version |
| :--- | :--- | :--- | :--- |
| **EEOC Four-Fifths (80%) Rule** | [`src/four-fifths-rule.ts`](./src/four-fifths-rule.ts) | Evaluates group retention rates during layoffs / RIFs to flag statistical adverse impact (`< 0.80` ratio). | [WARN Act & Adverse Impact Checker](https://retaliationcheck.com/tools/warn-act-adverse-impact-checker) |
| **90-Day Retaliation Risk Scorer** | [`src/retaliation-risk.ts`](./src/retaliation-risk.ts) | Scores temporal proximity, pre-complaint documentation gaps, and decision-maker overlap before sending a PIP or warning. | [Retaliation Risk Calculator](https://retaliationcheck.com/tools/retaliation-risk-calculator) |
| **Caution vs. Written Warning Rubric** | [`src/discipline-track.ts`](./src/discipline-track.ts) | Declarative decision helper to separate informal coaching from formal progressive discipline. | [Caution vs. Warning Decider](https://retaliationcheck.com/tools/caution-vs-warning-decider) |
| **Pre-Send HR Review Checklist** | [`checklists/pre-send-hr-review.md`](./checklists/pre-send-hr-review.md) | 5-minute audit checklist for solo HR leads and managers before issuing warnings, PIPs, or terminations. | [RetaliationCheck](https://retaliationcheck.com) |

---

## Quick Usage

### 1. Check Layoff Adverse Impact (EEOC Four-Fifths Rule)

```ts
import { evaluateFourFifthsRule } from "./src";

const audit = evaluateFourFifthsRule([
  { label: "Under 40", totalBefore: 40, laidOff: 4 }, // 90% retained
  { label: "40 and Over", totalBefore: 20, laidOff: 6 }, // 70% retained
]);

console.log(audit.hasAnyRedFlag); // true (70 / 90 = 0.7778 < 0.80)
console.log(audit.results);
```

### 2. Score 90-Day Retaliation Risk Before Sending a Write-Up

```ts
import { computeBaselineRisk } from "./src";

const risk = computeBaselineRisk({
  daysSinceProtectedEvent: 18,
  hasPreEventDocumentation: false,
  sameManagerAsComplaint: true,
  actionType: "pip",
});

console.log(risk.tier); // "HIGH"
console.log(risk.flags);
```

### 3. Decide Between a Letter of Caution and a Written Warning

```ts
import { recommendDisciplineTrack } from "./src";

const decision = recommendDisciplineTrack({
  severity: "moderate",
  priorDocumentedCoaching: true,
  safetyOrComplianceImpact: false,
  protectedEventWithin90Days: true,
});

console.log(decision.recommendation); // "formal_written_warning"
console.log(decision.requiresHrReview); // true
```

---

## Related HR Compliance Guides & Templates

Maintained by the team behind [RetaliationCheck](https://retaliationcheck.com) (operated by DragonVerse Media Inc). If you prefer browser-based interactive tools or copy-paste HR documentation templates:

- **Guides & Benchmarks**
  - [What Legally Counts as an HR Violation (Illegal vs. Policy vs. Bad Management)](https://retaliationcheck.com/scenarios/hr-violation)
  - [Average Retaliation Lawsuit Settlement Amounts & EEOC Benchmarks](https://retaliationcheck.com/scenarios/average-settlement-for-retaliation-lawsuit)
- **Ready-to-Use Templates**
  - [Fact-Only Disciplinary Write-Up Template](https://retaliationcheck.com/templates/disciplinary-writeup-template)
  - [10-Minute Termination Meeting Script](https://retaliationcheck.com/templates/termination-meeting-script)
  - [Neutral HR Investigation Interview Script](https://retaliationcheck.com/templates/investigation-interview-script)

---

## License

MIT License. See [`LICENSE`](./LICENSE) for details.
