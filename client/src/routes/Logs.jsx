import { useSentinel } from "../context/SentinelContext";
import RiskBadge from "../components/ui/RiskBadge";

export default function Logs() {
  const { logs } = useSentinel();

  return (
    <div className="space-y-6">

      {/* Page title */}
      <div>
        <h1 className="text-2xl font-bold">Logs Monitoring</h1>
        <p className="text-slate-400 text-sm">
          View system activity logs and risk classification
        </p>
      </div>

      {/* Logs table */}
      <div className="card p-4 overflow-x-auto">
        <table className="w-full text-sm">

          <thead className="text-slate-400 border-b border-slate-800">
            <tr>
              <th className="text-left py-2">Event</th>
              <th className="text-left py-2">Message</th>
              <th className="text-left py-2">Time</th>
              <th className="text-left py-2">Risk</th>
            </tr>
          </thead>

          <tbody>
            {logs.length === 0 && (
              <tr>
                <td colSpan="4" className="py-4 text-slate-400">
                  No logs generated yet
                </td>
              </tr>
            )}

            {logs.map(log => (
              <tr key={log.id} className="border-b border-slate-800">
                <td className="py-2 capitalize">{log.type}</td>

                <td className="py-2">{log.message}</td>

                <td className="py-2 text-slate-400">
                  {new Date(log.timestamp).toLocaleTimeString()}
                </td>

                <td className="py-2">
                  <RiskBadge level={log.risk} />
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  );
}