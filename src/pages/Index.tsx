import { MetricCard } from "@/components/Dashboard/MetricCard";
import { ApplicationTable } from "@/components/Dashboard/ApplicationTable";
import { ChatInterface } from "@/components/Chatbot/ChatInterface";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

const GOOGLE_SHEET_ID = "1BrPb70ay3hoMHnDuRpw9Kjedja3e8uEP0aobUzUx0jw";
const GOOGLE_SHEET_GID = "388053943";

interface Application {
  applicationId: string;
  name: string;
  domain: string;
  capabilities: string;
  techStack: string;
  vendorEndOfLife: string;
  containsPII: boolean;
  hasDLP: boolean;
  cost: number;
  usage: string;
  migrationGroup: string;
}

const fetchGoogleSheetData = async (): Promise<Application[]> => {
  const csvUrl = `https://docs.google.com/spreadsheets/d/${GOOGLE_SHEET_ID}/export?format=csv&gid=${GOOGLE_SHEET_GID}`;
  
  const response = await fetch(csvUrl);
  if (!response.ok) {
    throw new Error("Failed to fetch Google Sheets data");
  }
  
  const csvText = await response.text();
  const lines = csvText.split("\n");
  const headers = lines[0].split(",").map(h => h.trim().replace(/"/g, ""));
  
  const applications: Application[] = [];
  
  for (let i = 1; i < lines.length; i++) {
    if (!lines[i].trim()) continue;
    
    const values = lines[i].split(",").map(v => v.trim().replace(/"/g, ""));
    
    applications.push({
      applicationId: values[0] || "",
      name: values[1] || "",
      domain: values[2] || "",
      capabilities: values[3] || "",
      techStack: values[4] || "",
      vendorEndOfLife: values[5] || "",
      containsPII: values[6]?.toLowerCase() === "true",
      hasDLP: values[7]?.toLowerCase() === "true",
      cost: parseInt(values[8]) || 0,
      usage: values[9] || "",
      migrationGroup: values[10] || "",
    });
  }
  
  return applications;
};

const Index = () => {
  const { toast } = useToast();
  
  const { data: applications = [], isLoading, refetch, isRefetching } = useQuery({
    queryKey: ["applications"],
    queryFn: fetchGoogleSheetData,
    refetchOnWindowFocus: false,
  });

  const handleRefresh = async () => {
    toast({
      title: "Refreshing data...",
      description: "Fetching latest data from Google Sheets",
    });
    await refetch();
    toast({
      title: "Data refreshed",
      description: "Dashboard updated with latest data",
    });
  };

  const totalCost = applications.reduce((sum, app) => sum + app.cost, 0);
  const totalApps = applications.length;
  const highUsageApps = applications.filter((app) => app.usage === "high").length;

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="border-b-2 pb-6 flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-bold font-mono mb-2">
              Application Inventory Dashboard
            </h1>
            <p className="text-muted-foreground font-mono">
              Monitor and query your application portfolio
            </p>
          </div>
          <Button 
            onClick={handleRefresh} 
            variant="outline" 
            disabled={isLoading || isRefetching}
            className="gap-2"
          >
            <RefreshCw className={isRefetching ? "animate-spin" : ""} />
            Refresh
          </Button>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <MetricCard
            title="Total Applications"
            value={totalApps}
            subtitle="Active systems"
          />
          <MetricCard
            title="Total Annual Cost"
            value={`$${(totalCost / 1000).toFixed(0)}K`}
            subtitle="Combined budget"
          />
          <MetricCard
            title="High Usage"
            value={highUsageApps}
            subtitle="Critical systems"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Applications Table */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-2xl font-bold font-mono">Application Inventory</h2>
            {isLoading ? (
              <div className="border-2 rounded-sm p-8 text-center font-mono">
                Loading data from Google Sheets...
              </div>
            ) : (
              <ApplicationTable applications={applications} />
            )}
          </div>

          {/* Chatbot */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold font-mono">Chat Assistant</h2>
            <ChatInterface />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
