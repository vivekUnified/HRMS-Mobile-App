import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { 
  Clock, 
  Calendar, 
  Users, 
  TrendingUp, 
  CheckCircle, 
  XCircle,
  CalendarDays,
  Timer,
  UserPlus
} from "lucide-react";

interface DashboardProps {
  userRole?: string;
  onViewChange?: (view: string) => void;
}

export function Dashboard({ userRole = "employee", onViewChange }: DashboardProps) {
  const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const currentDate = new Date().toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  const todayStats = {
    totalHours: "8.0h",
    billableHours: "6.5h", 
    entries: "3",
    status: "Complete"
  };

  const weeklyStats = [
    { day: "Mon", hours: "8h", status: "complete" },
    { day: "Tue", hours: "7.5h", status: "complete" },
    { day: "Wed", hours: "8h", status: "complete" },
    { day: "Thu", hours: "6h", status: "active" },
    { day: "Fri", hours: "0h", status: "pending" },
  ];

  const employeeActions = [
    { icon: Clock, label: "Add Timesheet", color: "bg-blue-500", action: null },
    { icon: Calendar, label: "Apply Leave", color: "bg-green-500", action: null },
    { icon: Timer, label: "View Reports", color: "bg-purple-500", action: null },
    { icon: Users, label: "Team", color: "bg-orange-500", action: null },
  ];

  const managerActions = [
    { icon: CheckCircle, label: "Approve Timesheets", color: "bg-blue-500", action: "timesheet-tab" },
    { icon: Calendar, label: "Review Leave Requests", color: "bg-green-500", action: "leave-tab" },
    { icon: Users, label: "Team Overview", color: "bg-purple-500", action: "team-overview" },
    { icon: Timer, label: "Team Reports", color: "bg-orange-500", action: "team-report" },
  ];

  const hrManagerActions = [
    { icon: CheckCircle, label: "Approve Timesheets", color: "bg-blue-500", action: "timesheet-tab" },
    { icon: Calendar, label: "Review Leave Requests", color: "bg-green-500", action: "leave-tab" },
    { icon: UserPlus, label: "Create Employee", color: "bg-indigo-500", action: "create-employee" },
    { icon: Users, label: "Team Overview", color: "bg-purple-500", action: "team-overview" },
  ];

  const getQuickActions = () => {
    if (userRole === "hr_manager") return hrManagerActions;
    if (userRole === "manager") return managerActions;
    return employeeActions;
  };

  const quickActions = getQuickActions();

  const handleQuickAction = (action: string | null) => {
    if (!action || !onViewChange) return;
    onViewChange(action);
  };

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Good Morning!</h1>
          <p className="text-muted-foreground">{currentDate}</p>
          {userRole === "manager" && (
            <Badge variant="secondary" className="mt-1">
              Manager Dashboard
            </Badge>
          )}
          {userRole === "hr_manager" && (
            <Badge variant="secondary" className="mt-1 bg-indigo-100 text-indigo-800">
              HR Manager Dashboard
            </Badge>
          )}
        </div>
        <Avatar className="w-12 h-12">
          <AvatarImage src="/api/placeholder/48/48" />
          <AvatarFallback>
            {userRole === "hr_manager" ? "HA" : userRole === "manager" ? "SW" : "JD"}
          </AvatarFallback>
        </Avatar>
      </div>

      {/* Current Status Card */}
      <Card className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">
                {(userRole === "manager" || userRole === "hr_manager") ? "Team Status" : "Today's Total"}
              </p>
              <p className="text-2xl font-bold">
                {(userRole === "manager" || userRole === "hr_manager") ? "5 Pending" : "8.0 hours"}
              </p>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant="secondary" className="bg-white/20 text-white border-0">
                  {(userRole === "manager" || userRole === "hr_manager") ? "3 Team Members" : "3 Entries"}
                </Badge>
                <span className="text-sm opacity-90">
                  {(userRole === "manager" || userRole === "hr_manager") ? "Need approval" : "Logged today"}
                </span>
              </div>
            </div>
            <div className="text-center">
              <Clock className="w-8 h-8 mx-auto mb-1" />
              <p className="text-sm opacity-90">
                {(userRole === "manager" || userRole === "hr_manager") ? "Approvals" : "Timesheet"}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Today's Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CalendarDays className="w-5 h-5" />
            Today's Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <p className="text-sm text-muted-foreground">Total Hours</p>
              <p className="font-semibold text-blue-600">{todayStats.totalHours}</p>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <p className="text-sm text-muted-foreground">Billable Hours</p>
              <p className="font-semibold text-green-600">{todayStats.billableHours}</p>
            </div>
            <div className="text-center p-3 bg-purple-50 rounded-lg">
              <p className="text-sm text-muted-foreground">Entries</p>
              <p className="font-semibold text-purple-600">{todayStats.entries}</p>
            </div>
            <div className="text-center p-3 bg-orange-50 rounded-lg">
              <p className="text-sm text-muted-foreground">Status</p>
              <p className="font-semibold text-orange-600">{todayStats.status}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Weekly Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            This Week
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {weeklyStats.map((day, index) => (
              <div key={index} className="flex items-center justify-between p-2 rounded-lg bg-gray-50">
                <div className="flex items-center gap-3">
                  <span className="font-medium w-8">{day.day}</span>
                  {day.status === 'complete' && <CheckCircle className="w-4 h-4 text-green-500" />}
                  {day.status === 'active' && <Clock className="w-4 h-4 text-blue-500" />}
                  {day.status === 'pending' && <XCircle className="w-4 h-4 text-gray-400" />}
                </div>
                <span className="font-semibold">{day.hours}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((action, index) => (
              <Button 
                key={index} 
                variant="outline" 
                className="h-16 flex-col gap-2 border-2 hover:border-primary"
                onClick={() => handleQuickAction(action.action)}
              >
                <action.icon className="w-5 h-5" />
                <span className="text-sm">{action.label}</span>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}