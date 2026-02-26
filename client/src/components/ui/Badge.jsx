export default function Badge({
    children,
    variant = "default",
    className = ""
  }) {
    const variants = {
      default: "bg-slate-800 text-slate-300",
      info: "bg-blue-600/20 text-blue-400",
      success: "bg-emerald-600/20 text-emerald-400",
      warning: "bg-yellow-600/20 text-yellow-400",
      danger: "bg-red-600/20 text-red-400"
    };
  
    return (
      <span
        className={`px-2 py-1 text-xs rounded-md ${variants[variant]} ${className}`}
      >
        {children}
      </span>
    );
  }