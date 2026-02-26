const API_BASE = "http://localhost:5001/api";

async function parseJson(res) {
  const text = await res.text();
  try {
    return text ? JSON.parse(text) : {};
  } catch {
    throw new Error("API server may not be running. Start it with: npm run server");
  }
}

export const api = {
  async register({ name, email, password }) {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password })
    });
    const data = await parseJson(res);
    if (!res.ok) throw new Error(data.error || "Failed to create account");
    return data;
  },
  async fetchLogs() {
    const res = await fetch(`${API_BASE}/logs`);
    if (!res.ok) throw new Error("Failed to fetch logs");
    return parseJson(res);
  },

  async fetchAlerts() {
    const res = await fetch(`${API_BASE}/alerts`);
    if (!res.ok) throw new Error("Failed to fetch alerts");
    return parseJson(res);
  },

  async fetchIncidents() {
    const res = await fetch(`${API_BASE}/incidents`);
    if (!res.ok) throw new Error("Failed to fetch incidents");
    return parseJson(res);
  },

  async createLog(log) {
    const res = await fetch(`${API_BASE}/logs`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(log)
    });
    if (!res.ok) throw new Error("Failed to create log");
    return parseJson(res);
  },

  async createIncident(data) {
    const res = await fetch(`${API_BASE}/incidents`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error("Failed to create incident");
    return parseJson(res);
  },

  async updateIncident(id, updates) {
    const res = await fetch(`${API_BASE}/incidents/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates)
    });
    if (!res.ok) throw new Error("Failed to update incident");
    return parseJson(res);
  }
};
