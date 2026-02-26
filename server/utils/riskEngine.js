import { RISK } from "./riskLevels.js";

// ⭐ Decide if alert needed
export function shouldGenerateAlert(risk) {
  return risk === RISK.MEDIUM || risk === RISK.HIGH;
}

// ⭐ Decide if incident needed
export function shouldCreateIncident(risk) {
  return risk === RISK.HIGH || risk === RISK.MEDIUM;
}

export function getRiskPriority(risk) {
  if (risk === RISK.HIGH) return 3;
  if (risk === RISK.MEDIUM) return 2;
  return 1;
}

export function getRiskExplanation(risk) {
  if (risk === RISK.HIGH) {
    return "Critical suspicious behaviour detected requiring immediate attention.";
  }

  if (risk === RISK.MEDIUM) {
    return "Potentially suspicious activity detected.";
  }

  return "Normal system activity.";
}