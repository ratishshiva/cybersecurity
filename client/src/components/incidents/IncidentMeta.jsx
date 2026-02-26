import RiskBadge from "../ui/RiskBadge";
import StatusPill from "../ui/StatusPill";
import Tag from "../ui/Tag";

export default function IncidentMeta({ incident, log }) {
  if (!incident) return null;

  return (
    <div className="card p-4 space-y-4">

      {/* Header */}
      <div className="flex justify-between items-center">
        <RiskBadge level={incident.risk} />
        <StatusPill status={incident.status} />
      </div>

      {/* Time */}
      <div>
        <p className="text-xs text-slate-400">Created</p>
        <p>{new Date(incident.createdAt).toLocaleString()}</p>
      </div>

      {/* Related event */}
      {log && (
        <div>
          <p className="text-xs text-slate-400 mb-1">Related Event</p>

          <div className="flex items-center gap-2">
            <Tag
              variant={
                log.type === "login"
                  ? "login"
                  : log.type === "file_access"
                  ? "file"
                  : "network"
              }
            >
              {log.type}
            </Tag>

            <span className="text-sm text-slate-300">
              {log.message}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}