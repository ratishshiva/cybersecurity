const eventTypes = ["login", "file_access", "network_request"];

function randomType() {
  return eventTypes[Math.floor(Math.random() * eventTypes.length)];
}

function randomMessage(type) {
  if (type === "login") return "Login attempt detected";
  if (type === "file_access") return "Sensitive file accessed";
  return "Network request detected";
}

export function generateLog() {
  const type = randomType();

  return {
    id: crypto.randomUUID(),
    type,
    message: randomMessage(type),

    // ⭐ suspicious signals
    failedAttempts: Math.floor(Math.random() * 12),
    unknownIP: Math.random() > 0.7,

    timestamp: new Date().toISOString()
  };
}

export function generateLogs(count = 5) {
  return Array.from({ length: count }, generateLog);
}
