import { useSentinel } from "../../context/SentinelContext";
import RiskBadge from "../ui/RiskBadge";

export default function RecentAlertsPanel() {
  const { alerts } = useSentinel();

  return (
    <div className="card p-4">
      <h3 className="font-semibold mb-3">Recent Alerts</h3>

      {alerts.length === 0 && (
        <p className="text-slate-400 text-sm">
          No alerts generated yet
        </p>
      )}

      <div className="space-y-3 text-sm">
        {alerts.slice(0, 5).map(alert => (
          <div
            key={alert.id}
            className="flex justify-between items-center border-b border-slate-800 pb-2"
          >
            <div>
              <p className="font-medium">{alert.message}</p>
              <p className="text-xs text-slate-400">
                {new Date(alert.createdAt).toLocaleTimeString()}
              </p>
            </div>

            <RiskBadge level={alert.risk} />
          </div>
        ))}
      </div>
    </div>
  );
}