export default function Card({
    children,
    className = ""
  }) {
    return (
      <div
        className={`bg-slate-900 border border-slate-800 rounded-xl shadow-sm ${className}`}
      >
        {children}
      </div>
    );
  }