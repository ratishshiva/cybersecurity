export default function StatusPill({ status = "Open", className = "" }) {
    const styles = {
      Open: "bg-blue-600/20 text-blue-400",
      Investigating: "bg-yellow-600/20 text-yellow-400",
      Resolved: "bg-emerald-600/20 text-emerald-400"
    };
  
    return (
      <span
        className={`px-2 py-1 text-xs rounded-md font-medium ${styles[status]} ${className}`}
      >
        {status}
      </span>
    );
  }