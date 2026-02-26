export default function Tag({
    children,
    variant = "default",
    className = ""
  }) {
    const variants = {
      default: "bg-slate-800 text-slate-300",
      login: "bg-blue-600/20 text-blue-400",
      file: "bg-purple-600/20 text-purple-400",
      network: "bg-cyan-600/20 text-cyan-400"
    };
  
    return (
      <span
        className={`px-2 py-1 text-xs rounded-md font-medium ${variants[variant]} ${className}`}
      >
        {children}
      </span>
    );
  }