import { useState } from "react";
import Button from "../ui/Button";

export default function LogsFilterBar({ onFilter }) {
  const [risk, setRisk] = useState("");
  const [type, setType] = useState("");
  const [search, setSearch] = useState("");

  const applyFilters = () => {
    onFilter({
      risk,
      type,
      search
    });
  };

  return (
    <div className="card p-4 flex flex-col md:flex-row gap-3 items-start md:items-center">

      {/* Search */}
      <input
        type="text"
        placeholder="Search logs..."
        className="bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm w-full md:w-60"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Event type */}
      <select
        className="bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm"
        value={type}
        onChange={(e) => setType(e.target.value)}
      >
        <option value="">All Types</option>
        <option value="login">Login</option>
        <option value="file_access">File Access</option>
        <option value="network_request">Network</option>
      </select>

      {/* Risk */}
      <select
        className="bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm"
        value={risk}
        onChange={(e) => setRisk(e.target.value)}
      >
        <option value="">All Risk</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      <Button onClick={applyFilters}>
        Apply
      </Button>

    </div>
  );
}