import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { generateLogs } from "../components/utils/fakeData";
import { getRiskFromEvent } from "../components/utils/riskLevels";
import { api } from "../components/services/api";

const SentinelContext = createContext();

export function SentinelProvider({ children }) {
  const [logs, setLogs] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [incidents, setIncidents] = useState([]);
  const [useApi, setUseApi] = useState(true);

  const fetchFromApi = useCallback(async () => {
    try {
      const [logsRes, alertsRes, incidentsRes] = await Promise.all([
        api.fetchLogs(),
        api.fetchAlerts(),
        api.fetchIncidents()
      ]);
      setLogs(logsRes);
      setAlerts(alertsRes);
      setIncidents(incidentsRes);
      setUseApi(true);
    } catch {
      setUseApi(false);
    }
  }, []);

  useEffect(() => {
    fetchFromApi();
  }, [fetchFromApi]);

  const runSimulation = async () => {
    const newLogs = generateLogs(5);

    if (useApi) {
      try {
        for (const log of newLogs) {
          await api.createLog({
            type: log.type,
            message: log.message,
            failedAttempts: log.failedAttempts,
            unknownIP: log.unknownIP
          });
        }
        await fetchFromApi();
      } catch {
        // fallback to in-memory if API fails
        runSimulationInMemory(newLogs);
      }
    } else {
      runSimulationInMemory(newLogs);
    }
  };

  const runSimulationInMemory = (newLogs) => {
    const enriched = newLogs.map((log) => {
      const risk = getRiskFromEvent(log);

      if (risk !== "Low") {
        const alert = {
          id: crypto.randomUUID(),
          logId: log.id,
          risk,
          message: `${risk} risk detected`,
          createdAt: new Date().toISOString()
        };
        setAlerts((prev) => [alert, ...prev]);

        const incident = {
          id: crypto.randomUUID(),
          logId: log.id,
          risk,
          status: "Open",
          createdAt: new Date().toISOString()
        };
        setIncidents((prev) => [incident, ...prev]);
      }

      return { ...log, risk };
    });
    setLogs((prev) => [...enriched, ...prev]);
  };

  const updateIncidentStatus = async (id, status) => {
    if (useApi) {
      try {
        await api.updateIncident(id, { status });
        await fetchFromApi();
      } catch {
        setIncidents((prev) =>
          prev.map((i) => (i.id === id ? { ...i, status } : i))
        );
      }
    } else {
      setIncidents((prev) =>
        prev.map((i) => (i.id === id ? { ...i, status } : i))
      );
    }
  };

  return (
    <SentinelContext.Provider
      value={{
        logs,
        alerts,
        incidents,
        setIncidents,
        updateIncidentStatus,
        runSimulation,
        fetchFromApi
      }}
    >
      {children}
    </SentinelContext.Provider>
  );
}

export const useSentinel = () => useContext(SentinelContext);
