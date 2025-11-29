import { Card } from "@/components/ui/card";

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
}

export const MetricCard = ({ title, value, subtitle }: MetricCardProps) => {
  return (
    <Card className="p-6 border-2">
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-wider text-muted-foreground font-mono">
          {title}
        </p>
        <p className="text-4xl font-bold font-mono">{value}</p>
        {subtitle && (
          <p className="text-sm text-muted-foreground font-mono">{subtitle}</p>
        )}
      </div>
    </Card>
  );
};
