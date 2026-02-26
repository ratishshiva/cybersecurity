import { useSentinel } from "../../context/SentinelContext";
import Tag from "../ui/Tag";
import RiskBadge from "../ui/RiskBadge";

export default function ActivityTimeline() {
  const { logs } = useSentinel();

  return (
    <div className="card p-4">
      <h3 className="font-semibold mb-3">Activity Timeline</h3>

      {logs.length === 0 && (
        <p className="text-slate-400 text-sm">
          No activity yet
        </p>
      )}

      <div className="space-y-3 text-sm">
        {logs.slice(0, 8).map(log => (
          <div
            key={log.id}
            className="flex justify-between items-center border-b border-slate-800 pb-2"
          >
            <div className="flex items-center gap-2">
              <Tag variant={log.type === "login" ? "login" : log.type === "file_access" ? "file" : "network"}>
                {log.type}
              </Tag>

              <span className="text-slate-300">
                {log.message}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <RiskBadge level={log.risk} />

              <span className="text-xs text-slate-400">
                {new Date(log.timestamp).toLocaleTimeString()}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}