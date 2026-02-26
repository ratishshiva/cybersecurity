import { useSentinel } from "../context/SentinelContext";
import LogSimulatorPanel from "../components/simulator/LogSimulatorPanel";
import RiskBadge from "../components/ui/RiskBadge";

export default function Simulator() {
  const { logs } = useSentinel();

  return (
    <div className="space-y-6">

      {/* Title */}
      <div>
        <h1 className="text-2xl font-bold">Log Simulator</h1>
        <p className="text-slate-400 text-sm">
          Generate system activity events for threat detection
        </p>
      </div>

      {/* Simulator Control */}
      <LogSimulatorPanel />

      {/* Live Activity */}
      <div className="card p-4">
        <h3 className="font-semibold mb-3">Live Activity Stream</h3>

        {logs.length === 0 && (
          <p className="text-slate-400 text-sm">
            No activity yet. Generate logs to start.
          </p>
        )}

        <div className="space-y-2 text-sm">
          {logs.slice(0, 8).map(log => (
            <div
              key={log.id}
              className="flex justify-between border-b border-slate-800 pb-2"
            >
              <div>
                <p className="capitalize">{log.type}</p>
                <p className="text-slate-400 text-xs">{log.message}</p>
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

    </div>
  );
}