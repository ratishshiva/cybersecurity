import { useSentinel } from "../../context/SentinelContext";
import { Table, TableHead, TableRow, TableCell, TableHeader } from "../ui/Table";
import Tag from "../ui/Tag";
import RiskBadge from "../ui/RiskBadge";

export default function LogsTable({ data }) {
  const { logs } = useSentinel();

  const source = data || logs;

  return (
    <div className="card p-4">
      <h3 className="font-semibold mb-3">Logs</h3>

      <Table>
        <TableHead>
          <TableRow>
            <TableHeader>Event</TableHeader>
            <TableHeader>Message</TableHeader>
            <TableHeader>Time</TableHeader>
            <TableHeader>Risk</TableHeader>
          </TableRow>
        </TableHead>

        <tbody>
          {source.length === 0 && (
            <TableRow>
              <TableCell colSpan="4" className="text-slate-400">
                No logs available
              </TableCell>
            </TableRow>
          )}

          {source.map(log => (
            <TableRow key={log.id}>
              <TableCell>
                <Tag
                  variant={
                    log.type === "login"
                      ? "login"
                      : log.type === "file_access"
                      ? "file"
                      : "network"
                  }
                >
                  {log.type}
                </Tag>
              </TableCell>

              <TableCell>{log.message}</TableCell>

              <TableCell className="text-slate-400">
                {new Date(log.timestamp).toLocaleTimeString()}
              </TableCell>

              <TableCell>
                <RiskBadge level={log.risk} />
              </TableCell>
            </TableRow>
          ))}
        </tbody>
      </Table>
    </div>
  );
}