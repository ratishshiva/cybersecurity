export function Table({ children, className = "" }) {
    return (
      <div className={`overflow-x-auto ${className}`}>
        <table className="w-full text-sm">
          {children}
        </table>
      </div>
    );
  }
  
  export function TableHead({ children }) {
    return (
      <thead className="text-slate-400 border-b border-slate-800">
        {children}
      </thead>
    );
  }
  
  export function TableRow({ children, className = "" }) {
    return (
      <tr className={`border-b border-slate-800 ${className}`}>
        {children}
      </tr>
    );
  }
  
  export function TableCell({ children, className = "" }) {
    return (
      <td className={`py-2 ${className}`}>
        {children}
      </td>
    );
  }
  
  export function TableHeader({ children, className = "" }) {
    return (
      <th className={`text-left py-2 ${className}`}>
        {children}
      </th>
    );
  }