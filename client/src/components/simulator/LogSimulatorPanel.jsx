import { useSentinel } from "../../context/SentinelContext";
import Button from "../ui/Button";

export default function LogSimulatorPanel() {
  const { runSimulation } = useSentinel();

  return (
    <div className="card p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">

      <div>
        <h3 className="font-semibold">Log Simulator</h3>
        <p className="text-sm text-slate-400">
          Generate system activity to test detection pipeline
        </p>
      </div>

      <div className="flex gap-2">
        <Button onClick={runSimulation}>
          Generate Logs
        </Button>
      </div>

    </div>
  );
}