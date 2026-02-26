import RiskBadge from "../ui/RiskBadge";
import StatusPill from "../ui/StatusPill";

export default function IncidentSummaryRow({ incident, onInvestigate, onResolve }) {
  return (
    <div className="flex justify-between items-center border-b border-slate-800 pb-3">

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
        {onInvestigate && (
          <button
            onClick={() => onInvestigate(incident.id)}
            className="px-2 py-1 text-xs bg-yellow-600/20 text-yellow-400 rounded"
          >
            Investigate
          </button>
        )}

        {onResolve && (
          <button
            onClick={() => onResolve(incident.id)}
            className="px-2 py-1 text-xs bg-emerald-600/20 text-emerald-400 rounded"
          >
            Resolve
          </button>
        )}
      </div>

    </div>
  );
}