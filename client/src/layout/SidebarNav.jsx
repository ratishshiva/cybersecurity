import { useState } from "react";

export default function SidebarNav({ setRoute }) {
  const [active, setActive] = useState("dashboard");

  const navItem = (label, route) => (
    <button
      onClick={() => {
        setRoute(route);
        setActive(route);
      }}
      className={`w-full text-left px-4 py-2 rounded-lg text-sm transition
        ${
          active === route
            ? "bg-blue-600 text-white"
            : "text-slate-400 hover:bg-slate-800"
        }`}
    >
      {label}
    </button>
  );

  return (
    <aside className="w-64 border-r border-slate-800 p-4 space-y-4">

      {/* Logo */}
      <div className="mb-6">
        <h2 className="text-xl font-bold">Sentinel Lite</h2>
        <p className="text-xs text-slate-400">Security Dashboard</p>
      </div>

      {/* Navigation */}
      <nav className="space-y-2">
        {navItem("Dashboard", "dashboard")}
        {navItem("Logs", "logs")}
        {navItem("Alerts", "alerts")}
        {navItem("Incidents", "incidents")}
        {navItem("Simulator", "simulator")}
      </nav>

    </aside>
  );
}