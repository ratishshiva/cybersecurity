import { detectionRules } from "./detectionRules.js";
import { RISK } from "./riskLevels.js";

// ⭐ Evaluate a single log against rules
export function evaluateLog(log) {
  let highestRisk = RISK.LOW;
  let matchedRule = null;

  for (const rule of detectionRules) {
    if (rule.check(log)) {
      matchedRule = rule.name;

      // choose highest risk
      if (rule.risk === RISK.HIGH) {
        highestRisk = RISK.HIGH;
        break;
      }

      if (rule.risk === RISK.MEDIUM && highestRisk !== RISK.HIGH) {
        highestRisk = RISK.MEDIUM;
      }
    }
  }

  return {
    risk: highestRisk,
    rule: matchedRule
  };
}

// ⭐ Evaluate multiple logs
export function evaluateLogs(logs) {
  return logs.map(log => {
    const result = evaluateLog(log);

    return {
      ...log,
      risk: result.risk,
      matchedRule: result.rule
    };
  });
}