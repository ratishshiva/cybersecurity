import { useSentinel } from "../context/SentinelContext";
import RiskBadge from "../components/ui/RiskBadge";

export default function IncidentDetails() {
  const { incidents, logs, updateIncidentStatus } = useSentinel();

  // hackathon simple → show first incident
  const incident = incidents[0];

  if (!incident) {
    return (
      <div className="text-slate-400">
        No incident selected
      </div>
    );
  }

  const relatedLog = logs.find(l => l.id === incident.logId);

  const updateStatus = (status) => {
    updateIncidentStatus(incident.id, status);
  };

  return (
    <div className="space-y-6">

      {/* Title */}
      <div>
        <h1 className="text-2xl font-bold">Incident Details</h1>
        <p className="text-slate-400 text-sm">
          Detailed view of detected security event
        </p>
      </div>

      {/* Incident card */}
      <div className="card p-6 space-y-4">

        <div className="flex justify-between items-center">
          <RiskBadge level={incident.risk} />

          <span className={`px-2 py-1 rounded text-xs status-${incident.status.toLowerCase()}`}>
            {incident.status}
          </span>
        </div>

        <div>
          <p className="text-sm text-slate-400">Created</p>
          <p>{new Date(incident.createdAt).toLocaleString()}</p>
        </div>

        {/* Related log */}
        {relatedLog && (
          <div className="border-t border-slate-800 pt-4">
            <p className="text-sm text-slate-400">Related Event</p>

            <p className="capitalize">{relatedLog.type}</p>
            <p className="text-slate-400 text-sm">{relatedLog.message}</p>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3 pt-4">
          <button
            onClick={() => updateStatus("Investigating")}
            className="px-3 py-2 bg-yellow-600/20 text-yellow-400 rounded"
          >
            Mark Investigating
          </button>

          <button
            onClick={() => updateStatus("Resolved")}
            className="px-3 py-2 bg-emerald-600/20 text-emerald-400 rounded"
          >
            Mark Resolved
          </button>
        </div>

      </div>
    </div>
  );
}