export default function TopBar() {
    return (
      <header className="h-16 border-b border-slate-800 flex items-center justify-between px-6">
  
        {/* Left */}
        <div>
          <p className="text-sm text-slate-400">Security Monitoring System</p>
          <h1 className="text-lg font-semibold">Sentinel Lite</h1>
        </div>
  
        {/* Right */}
        <div className="flex items-center gap-4">
  
          {/* System status */}
          <div className="flex items-center gap-2 text-xs">
            <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
            <span className="text-slate-400">System Active</span>
          </div>
  
          {/* User */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-sm">
              SA
            </div>
  
            <div className="text-sm">
              <p className="font-medium">Security Analyst</p>
              <p className="text-xs text-slate-400">Admin</p>
            </div>
          </div>
  
        </div>
      </header>
    );
  }