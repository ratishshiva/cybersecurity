import { useSentinel } from "../context/SentinelContext";
import LogSimulatorPanel from "../components/simulator/LogSimulatorPanel";

export default function Dashboard() {
  const { logs, alerts, incidents } = useSentinel();

  const highRiskCount = incidents.filter(i => i.risk === "High").length;

  return (
    <div className="space-y-6">

      {/* Page title */}
      <div>
        <h1 className="text-2xl font-bold">Security Dashboard</h1>
        <p className="text-slate-400 text-sm">
          Monitor system activity and threat alerts
        </p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        <div className="card p-4">
          <p className="text-slate-400 text-sm">Total Logs</p>
          <h2 className="text-2xl font-bold">{logs.length}</h2>
        </div>

        <div className="card p-4">
          <p className="text-slate-400 text-sm">Active Alerts</p>
          <h2 className="text-2xl font-bold">{alerts.length}</h2>
        </div>

        <div className="card p-4">
          <p className="text-slate-400 text-sm">High Risk Incidents</p>
          <h2 className="text-2xl font-bold">{highRiskCount}</h2>
        </div>

      </div>

      {/* Simulator Quick Action */}
      <LogSimulatorPanel />

      {/* Recent Alerts */}
      <div className="card p-4">
        <h3 className="font-semibold mb-3">Recent Alerts</h3>

        {alerts.length === 0 && (
          <p className="text-slate-400 text-sm">No alerts yet</p>
        )}

        <div className="space-y-2">
          {alerts.slice(0, 5).map(alert => (
            <div
              key={alert.id}
              className="flex justify-between text-sm border-b border-slate-800 pb-2"
            >
              <span>{alert.message}</span>
              <span className={`px-2 py-1 rounded text-xs risk-${alert.risk.toLowerCase()}`}>
                {alert.risk}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="card p-4">
        <h3 className="font-semibold mb-3">Recent Activity</h3>

        {logs.length === 0 && (
          <p className="text-slate-400 text-sm">No activity yet</p>
        )}

        <div className="space-y-2 text-sm">
          {logs.slice(0, 6).map(log => (
            <div key={log.id} className="flex justify-between border-b border-slate-800 pb-2">
              <span className="capitalize">{log.type}</span>
              <span className="text-slate-400">{new Date(log.timestamp).toLocaleTimeString()}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}