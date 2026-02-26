export default function Button({
    children,
    onClick,
    variant = "primary",
    size = "md",
    className = ""
  }) {
    const base =
      "rounded-lg font-medium transition focus:outline-none";
  
    const variants = {
      primary: "bg-blue-600 hover:bg-blue-700 text-white",
      secondary: "bg-slate-800 hover:bg-slate-700 text-white",
      danger: "bg-red-600 hover:bg-red-700 text-white",
      ghost: "hover:bg-slate-800 text-slate-300"
    };
  
    const sizes = {
      sm: "px-3 py-1 text-sm",
      md: "px-4 py-2 text-sm",
      lg: "px-5 py-3"
    };
  
    return (
      <button
        onClick={onClick}
        className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      >
        {children}
      </button>
    );
  }