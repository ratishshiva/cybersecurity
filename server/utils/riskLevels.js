export const RISK = {
  LOW: "Low",
  MEDIUM: "Medium",
  HIGH: "High"
};

export function getRiskFromEvent(log) {
  if (log.failedAttempts >= 10) return RISK.HIGH;
  if (log.failedAttempts >= 5) return RISK.MEDIUM;
  if (log.type === "network_request" && log.unknownIP) return RISK.MEDIUM;
  return RISK.LOW;
}
