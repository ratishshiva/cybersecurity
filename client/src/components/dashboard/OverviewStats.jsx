import { useSentinel } from "../../context/SentinelContext";
import StatChip from "../ui/StatChip";

export default function OverviewStats() {
  const { logs, alerts, incidents } = useSentinel();

  const highRisk = incidents.filter(i => i.risk === "High").length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

      <StatChip
        label="Total Logs"
        value={logs.length}
        icon="📄"
      />

      <StatChip
        label="Active Alerts"
        value={alerts.length}
        icon="🚨"
      />

      <StatChip
        label="High Risk Incidents"
        value={highRisk}
        icon="⚠️"
      />

    </div>
  );
}