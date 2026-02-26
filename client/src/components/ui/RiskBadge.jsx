export default function RiskBadge({ level = "Low", className = "" }) {
    const styles = {
      Low: "bg-emerald-600/20 text-emerald-400",
      Medium: "bg-yellow-600/20 text-yellow-400",
      High: "bg-red-600/20 text-red-400"
    };
  
    return (
      <span
        className={`px-2 py-1 text-xs rounded-md font-medium ${styles[level]} ${className}`}
      >
        {level}
      </span>
    );
  }