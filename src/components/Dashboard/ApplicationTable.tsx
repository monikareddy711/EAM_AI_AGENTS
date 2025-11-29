import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

interface Application {
  applicationId: string;
  name: string;
  domain: string;
  techStack: string;
  cost: number;
  usage: string;
  migrationGroup: string;
}

interface ApplicationTableProps {
  applications: Application[];
}

export const ApplicationTable = ({ applications }: ApplicationTableProps) => {
  const getUsageBadgeVariant = (usage: string) => {
    switch (usage.toLowerCase()) {
      case "high":
        return "default";
      case "medium":
        return "secondary";
      case "low":
        return "outline";
      default:
        return "outline";
    }
  };

  return (
    <div className="border-2 rounded-sm overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50 hover:bg-muted/50">
            <TableHead className="font-mono font-bold">ID</TableHead>
            <TableHead className="font-mono font-bold">Name</TableHead>
            <TableHead className="font-mono font-bold">Domain</TableHead>
            <TableHead className="font-mono font-bold">Tech Stack</TableHead>
            <TableHead className="font-mono font-bold text-right">Cost</TableHead>
            <TableHead className="font-mono font-bold">Usage</TableHead>
            <TableHead className="font-mono font-bold">Migration Group</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {applications.map((app) => (
            <TableRow key={app.applicationId} className="font-mono">
              <TableCell className="font-medium">{app.applicationId}</TableCell>
              <TableCell>{app.name}</TableCell>
              <TableCell>{app.domain}</TableCell>
              <TableCell className="text-xs">{app.techStack}</TableCell>
              <TableCell className="text-right">
                ${app.cost.toLocaleString()}
              </TableCell>
              <TableCell>
                <Badge variant={getUsageBadgeVariant(app.usage)}>
                  {app.usage}
                </Badge>
              </TableCell>
              <TableCell>{app.migrationGroup}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
