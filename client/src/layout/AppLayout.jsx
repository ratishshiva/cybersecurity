import SidebarNav from "./SidebarNav";
import TopBar from "./TopBar";

export default function AppLayout({ children, setRoute }) {
  return (
    <div className="flex min-h-screen bg-slate-950 text-white">

      {/* Sidebar */}
      <SidebarNav setRoute={setRoute} />

      {/* Main area */}
      <div className="flex-1 flex flex-col">

        {/* Top bar */}
        <TopBar />

        {/* Page content */}
        <main className="p-6">
          {children}
        </main>

      </div>
    </div>
  );
}