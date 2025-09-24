import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { 
  ArrowLeft,
  Download,
  TrendingUp,
  TrendingDown,
  Clock,
  Calendar,
  DollarSign,
  Users,
  BarChart3,
  PieChart
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart as RechartsPieChart, Cell } from "recharts";

interface TeamReportProps {
  onBack: () => void;
}

export function TeamReport({ onBack }: TeamReportProps) {
  const [selectedPeriod, setSelectedPeriod] = useState("week");
  const [selectedReport, setSelectedReport] = useState("overview");

  const weeklyData = [
    { day: "Mon", hours: 32, billable: 28, nonBillable: 4 },
    { day: "Tue", hours: 35, billable: 30, nonBillable: 5 },
    { day: "Wed", hours: 38, billable: 33, nonBillable: 5 },
    { day: "Thu", hours: 34, billable: 29, nonBillable: 5 },
    { day: "Fri", hours: 30, billable: 25, nonBillable: 5 },
  ];

  const monthlyData = [
    { week: "Week 1", hours: 169, billable: 145, nonBillable: 24 },
    { week: "Week 2", hours: 172, billable: 148, nonBillable: 24 },
    { week: "Week 3", hours: 165, billable: 142, nonBillable: 23 },
    { week: "Week 4", hours: 168, billable: 144, nonBillable: 24 },
  ];

  const projectData = [
    { name: "Project Alpha", hours: 45, value: 45, color: "#8884d8" },
    { name: "Project Beta", hours: 35, value: 35, color: "#82ca9d" },
    { name: "Project Gamma", hours: 25, value: 25, color: "#ffc658" },
    { name: "Maintenance", hours: 15, value: 15, color: "#ff7c7c" },
    { name: "Training", hours: 10, value: 10, color: "#8dd1e1" }
  ];

  const teamMembers = [
    { name: "John Doe", totalHours: 40, billableHours: 35, productivity: 92, projects: 3 },
    { name: "Alice Johnson", totalHours: 38, billableHours: 33, productivity: 88, projects: 2 },
    { name: "Mike Chen", totalHours: 32, billableHours: 28, productivity: 95, projects: 2 },
    { name: "Emily Davis", totalHours: 30, billableHours: 25, productivity: 85, projects: 4 },
    { name: "David Wilson", totalHours: 42, billableHours: 38, productivity: 98, projects: 1 }
  ];

  const currentData = selectedPeriod === "week" ? weeklyData : monthlyData;

  const totalHours = teamMembers.reduce((acc, member) => acc + member.totalHours, 0);
  const totalBillableHours = teamMembers.reduce((acc, member) => acc + member.billableHours, 0);
  const avgProductivity = Math.round(teamMembers.reduce((acc, member) => acc + member.productivity, 0) / teamMembers.length);
  const billableRate = Math.round((totalBillableHours / totalHours) * 100);

  const exportData = () => {
    // Mock export functionality
    console.log("Exporting report data...");
  };

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <h1>Team Reports</h1>
        <Button variant="outline" size="sm" onClick={exportData}>
          <Download className="w-4 h-4 mr-1" />
          Export
        </Button>
      </div>

      {/* Filters */}
      <div className="flex space-x-3">
        <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="week">This Week</SelectItem>
            <SelectItem value="month">This Month</SelectItem>
          </SelectContent>
        </Select>
        <Select value={selectedReport} onValueChange={setSelectedReport}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="overview">Overview</SelectItem>
            <SelectItem value="productivity">Productivity</SelectItem>
            <SelectItem value="projects">Projects</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <Clock className="w-8 h-8 mx-auto mb-2 text-blue-500" />
            <p className="text-2xl">{totalHours}h</p>
            <p className="text-sm text-muted-foreground">Total Hours</p>
            <div className="flex items-center justify-center mt-1">
              <TrendingUp className="w-3 h-3 text-green-500 mr-1" />
              <span className="text-xs text-green-500">+5.2%</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <DollarSign className="w-8 h-8 mx-auto mb-2 text-green-500" />
            <p className="text-2xl">{totalBillableHours}h</p>
            <p className="text-sm text-muted-foreground">Billable Hours</p>
            <div className="flex items-center justify-center mt-1">
              <TrendingUp className="w-3 h-3 text-green-500 mr-1" />
              <span className="text-xs text-green-500">+3.8%</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <BarChart3 className="w-8 h-8 mx-auto mb-2 text-purple-500" />
            <p className="text-2xl">{avgProductivity}%</p>
            <p className="text-sm text-muted-foreground">Avg Productivity</p>
            <div className="flex items-center justify-center mt-1">
              <TrendingDown className="w-3 h-3 text-red-500 mr-1" />
              <span className="text-xs text-red-500">-1.2%</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <PieChart className="w-8 h-8 mx-auto mb-2 text-orange-500" />
            <p className="text-2xl">{billableRate}%</p>
            <p className="text-sm text-muted-foreground">Billable Rate</p>
            <div className="flex items-center justify-center mt-1">
              <TrendingUp className="w-3 h-3 text-green-500 mr-1" />
              <span className="text-xs text-green-500">+2.1%</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      {selectedReport === "overview" && (
        <Card>
          <CardHeader>
            <CardTitle>Hours Breakdown - {selectedPeriod === "week" ? "This Week" : "This Month"}</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={currentData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey={selectedPeriod === "week" ? "day" : "week"} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="billable" stackId="a" fill="#8884d8" name="Billable" />
                <Bar dataKey="nonBillable" stackId="a" fill="#82ca9d" name="Non-Billable" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}

      {selectedReport === "projects" && (
        <Card>
          <CardHeader>
            <CardTitle>Project Time Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <RechartsPieChart>
                <RechartsPieChart data={projectData} cx="50%" cy="50%" outerRadius={80} dataKey="value">
                  {projectData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </RechartsPieChart>
                <Tooltip formatter={(value) => [`${value} hours`, 'Hours']} />
                <Legend />
              </RechartsPieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {projectData.map((project, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div 
                      className="w-3 h-3 rounded" 
                      style={{ backgroundColor: project.color }}
                    />
                    <span className="text-sm">{project.name}</span>
                  </div>
                  <span className="text-sm">{project.hours}h</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Team Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Team Performance Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {teamMembers.map((member, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg border">
                <div>
                  <h4>{member.name}</h4>
                  <p className="text-sm text-muted-foreground">
                    {member.totalHours}h total • {member.billableHours}h billable • {member.projects} projects
                  </p>
                </div>
                <div className="text-right">
                  <Badge 
                    variant={member.productivity >= 90 ? "default" : member.productivity >= 75 ? "secondary" : "destructive"}
                  >
                    {member.productivity}%
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Insights */}
      <Card>
        <CardHeader>
          <CardTitle>Key Insights</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg">
            <TrendingUp className="w-5 h-5 text-green-600 mt-0.5" />
            <div>
              <p className="text-sm">Productivity is up 2.3% from last week</p>
              <p className="text-xs text-muted-foreground">Team is performing well across all projects</p>
            </div>
          </div>
          <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
            <Clock className="w-5 h-5 text-blue-600 mt-0.5" />
            <div>
              <p className="text-sm">Billable hours target achieved</p>
              <p className="text-xs text-muted-foreground">85% billable rate maintained this period</p>
            </div>
          </div>
          <div className="flex items-start space-x-3 p-3 bg-orange-50 rounded-lg">
            <Users className="w-5 h-5 text-orange-600 mt-0.5" />
            <div>
              <p className="text-sm">Consider workload balancing</p>
              <p className="text-xs text-muted-foreground">David Wilson has 25% more hours than team average</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}