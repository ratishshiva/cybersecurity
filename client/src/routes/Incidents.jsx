import { useSentinel } from "../context/SentinelContext";
import RiskBadge from "../components/ui/RiskBadge";

export default function Incidents() {
  const { incidents, updateIncidentStatus } = useSentinel();

  const updateStatus = (id, newStatus) => {
    updateIncidentStatus(id, newStatus);
  };

  return (
    <div className="space-y-6">

      {/* Page title */}
      <div>
        <h1 className="text-2xl font-bold">Incidents</h1>
        <p className="text-slate-400 text-sm">
          Track suspicious events and investigation workflow
        </p>
      </div>

      {/* Incident list */}
      <div className="card p-4 space-y-4">

        {incidents.length === 0 && (
          <p className="text-slate-400 text-sm">No incidents yet</p>
        )}

        {incidents.map(incident => (
          <div
            key={incident.id}
            className="border-b border-slate-800 pb-4 flex justify-between items-center"
          >
            <div>
              <p className="font-medium">Incident detected</p>

              <p className="text-xs text-slate-400">
                {new Date(incident.createdAt).toLocaleTimeString()}
              </p>

              <div className="flex gap-2 mt-2">
                <RiskBadge level={incident.risk} />

                <span className={`px-2 py-1 rounded text-xs status-${incident.status.toLowerCase()}`}>
                  {incident.status}
                </span>
              </div>
            </div>

            {/* Status buttons */}
            <div className="flex gap-2">
              <button
                onClick={() => updateStatus(incident.id, "Investigating")}
                className="px-2 py-1 text-xs bg-yellow-600/20 text-yellow-400 rounded"
              >
                Investigate
              </button>

              <button
                onClick={() => updateStatus(incident.id, "Resolved")}
                className="px-2 py-1 text-xs bg-emerald-600/20 text-emerald-400 rounded"
              >
                Resolve
              </button>
            </div>
          </div>
        ))}

      </div>

    </div>
  );
}