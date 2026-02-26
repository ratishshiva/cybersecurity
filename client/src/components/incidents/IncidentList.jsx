import { useSentinel } from "../../context/SentinelContext";
import RiskBadge from "../ui/RiskBadge";
import StatusPill from "../ui/StatusPill";

export default function IncidentList() {
  const { incidents, updateIncidentStatus } = useSentinel();

  const updateStatus = (id, status) => {
    updateIncidentStatus(id, status);
  };

  return (
    <div className="card p-4">
      <h3 className="font-semibold mb-3">Incidents</h3>

      {incidents.length === 0 && (
        <p className="text-slate-400 text-sm">
          No incidents detected yet
        </p>
      )}

      <div className="space-y-4">
        {incidents.map(incident => (
          <div
            key={incident.id}
            className="flex justify-between items-center border-b border-slate-800 pb-3"
          >
            <div>
              <p className="font-medium">Security Incident</p>

              <div className="flex gap-2 mt-2">
                <RiskBadge level={incident.risk} />
                <StatusPill status={incident.status} />
              </div>

              <p className="text-xs text-slate-400 mt-1">
                {new Date(incident.createdAt).toLocaleTimeString()}
              </p>
            </div>

            {/* Actions */}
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