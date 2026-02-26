export default function StatChip({
    label,
    value,
    icon,
    className = ""
  }) {
    return (
      <div className={`card p-4 flex items-center justify-between ${className}`}>
        
        <div>
          <p className="text-sm text-slate-400">{label}</p>
          <h3 className="text-2xl font-bold">{value}</h3>
        </div>
  
        {icon && (
          <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-lg">
            {icon}
          </div>
        )}
      </div>
    );
  }