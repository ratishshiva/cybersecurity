import { useEffect } from "react";

export default function Toast({
  message,
  type = "info",
  onClose,
  duration = 3000
}) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose && onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const styles = {
    info: "bg-blue-600/20 text-blue-400",
    success: "bg-emerald-600/20 text-emerald-400",
    warning: "bg-yellow-600/20 text-yellow-400",
    danger: "bg-red-600/20 text-red-400"
  };

  return (
    <div className="fixed top-5 right-5 z-50">
      <div className={`px-4 py-3 rounded-lg shadow border border-slate-800 ${styles[type]}`}>
        {message}
      </div>
    </div>
  );
}