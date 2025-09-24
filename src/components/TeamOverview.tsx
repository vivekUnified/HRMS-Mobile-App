import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Progress } from "./ui/progress";
import { 
  Users, 
  Clock, 
  Calendar,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  ArrowLeft,
  Phone,
  Mail,
  MapPin
} from "lucide-react";

interface TeamOverviewProps {
  onBack: () => void;
}

export function TeamOverview({ onBack }: TeamOverviewProps) {
  const teamMembers = [
    {
      id: "1",
      name: "John Doe",
      role: "Frontend Developer",
      email: "john.doe@company.com",
      phone: "+1 (555) 123-4567",
      location: "New York, NY",
      avatar: "/api/placeholder/48/48",
      status: "active",
      todayHours: 8.0,
      weekHours: 35.5,
      leaveBalance: 12,
      pendingTimesheets: 0,
      pendingLeaves: 1,
      lastLogin: "2024-01-18T09:30:00Z",
      productivity: 92
    },
    {
      id: "2",
      name: "Alice Johnson",
      role: "Backend Developer",
      email: "alice.johnson@company.com",
      phone: "+1 (555) 234-5678",
      location: "San Francisco, CA",
      avatar: "/api/placeholder/48/48",
      status: "active",
      todayHours: 7.5,
      weekHours: 38.0,
      leaveBalance: 8,
      pendingTimesheets: 1,
      pendingLeaves: 0,
      lastLogin: "2024-01-18T08:45:00Z",
      productivity: 88
    },
    {
      id: "3",
      name: "Mike Chen",
      role: "Mobile Developer",
      email: "mike.chen@company.com",
      phone: "+1 (555) 345-6789",
      location: "Seattle, WA",
      avatar: "/api/placeholder/48/48",
      status: "on-leave",
      todayHours: 0,
      weekHours: 32.0,
      leaveBalance: 15,
      pendingTimesheets: 0,
      pendingLeaves: 0,
      lastLogin: "2024-01-17T17:00:00Z",
      productivity: 95
    },
    {
      id: "4",
      name: "Emily Davis",
      role: "QA Engineer",
      email: "emily.davis@company.com",
      phone: "+1 (555) 456-7890",
      location: "Austin, TX",
      avatar: "/api/placeholder/48/48",
      status: "active",
      todayHours: 6.0,
      weekHours: 30.0,
      leaveBalance: 20,
      pendingTimesheets: 2,
      pendingLeaves: 1,
      lastLogin: "2024-01-18T10:15:00Z",
      productivity: 85
    },
    {
      id: "5",
      name: "David Wilson",
      role: "DevOps Engineer",
      email: "david.wilson@company.com",
      phone: "+1 (555) 567-8901",
      location: "Chicago, IL",
      avatar: "/api/placeholder/48/48",
      status: "active",
      todayHours: 8.5,
      weekHours: 42.0,
      leaveBalance: 5,
      pendingTimesheets: 0,
      pendingLeaves: 0,
      lastLogin: "2024-01-18T07:30:00Z",
      productivity: 98
    }
  ];

  const [selectedMember, setSelectedMember] = useState<string | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-800";
      case "on-leave": return "bg-yellow-100 text-yellow-800";
      case "inactive": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getProductivityColor = (productivity: number) => {
    if (productivity >= 90) return "text-green-600";
    if (productivity >= 75) return "text-yellow-600";
    return "text-red-600";
  };

  const teamStats = {
    totalMembers: teamMembers.length,
    activeMembers: teamMembers.filter(m => m.status === "active").length,
    avgProductivity: Math.round(teamMembers.reduce((acc, m) => acc + m.productivity, 0) / teamMembers.length),
    totalPendingApprovals: teamMembers.reduce((acc, m) => acc + m.pendingTimesheets + m.pendingLeaves, 0)
  };

  const selectedMemberData = selectedMember ? teamMembers.find(m => m.id === selectedMember) : null;

  if (selectedMemberData) {
    return (
      <div className="p-4 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => setSelectedMember(null)}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Team
          </Button>
          <h1>Team Member Details</h1>
          <div />
        </div>

        {/* Member Profile */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start space-x-4">
              <Avatar className="w-16 h-16">
                <AvatarImage src={selectedMemberData.avatar} />
                <AvatarFallback>
                  {selectedMemberData.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="text-xl">{selectedMemberData.name}</h3>
                <p className="text-muted-foreground">{selectedMemberData.role}</p>
                <Badge className={`mt-2 ${getStatusColor(selectedMemberData.status)}`}>
                  {selectedMemberData.status}
                </Badge>
              </div>
              <div className="text-right">
                <p className={`text-2xl ${getProductivityColor(selectedMemberData.productivity)}`}>
                  {selectedMemberData.productivity}%
                </p>
                <p className="text-sm text-muted-foreground">Productivity</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card>
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center space-x-3">
              <Mail className="w-4 h-4 text-muted-foreground" />
              <span>{selectedMemberData.email}</span>
            </div>
            <div className="flex items-center space-x-3">
              <Phone className="w-4 h-4 text-muted-foreground" />
              <span>{selectedMemberData.phone}</span>
            </div>
            <div className="flex items-center space-x-3">
              <MapPin className="w-4 h-4 text-muted-foreground" />
              <span>{selectedMemberData.location}</span>
            </div>
          </CardContent>
        </Card>

        {/* Work Statistics */}
        <div className="grid grid-cols-2 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <Clock className="w-8 h-8 mx-auto mb-2 text-blue-500" />
              <p className="text-2xl">{selectedMemberData.todayHours}h</p>
              <p className="text-sm text-muted-foreground">Today</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <TrendingUp className="w-8 h-8 mx-auto mb-2 text-green-500" />
              <p className="text-2xl">{selectedMemberData.weekHours}h</p>
              <p className="text-sm text-muted-foreground">This Week</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Calendar className="w-8 h-8 mx-auto mb-2 text-purple-500" />
              <p className="text-2xl">{selectedMemberData.leaveBalance}</p>
              <p className="text-sm text-muted-foreground">Leave Days</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <AlertCircle className="w-8 h-8 mx-auto mb-2 text-orange-500" />
              <p className="text-2xl">{selectedMemberData.pendingTimesheets + selectedMemberData.pendingLeaves}</p>
              <p className="text-sm text-muted-foreground">Pending</p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Last login: {new Date(selectedMemberData.lastLogin).toLocaleString()}
            </p>
            {selectedMemberData.pendingTimesheets > 0 && (
              <p className="text-sm text-orange-600 mt-2">
                {selectedMemberData.pendingTimesheets} timesheet(s) pending approval
              </p>
            )}
            {selectedMemberData.pendingLeaves > 0 && (
              <p className="text-sm text-orange-600 mt-1">
                {selectedMemberData.pendingLeaves} leave request(s) pending approval
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <h1>Team Overview</h1>
        <div />
      </div>

      {/* Team Statistics */}
      <div className="grid grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <Users className="w-8 h-8 mx-auto mb-2 text-blue-500" />
            <p className="text-2xl">{teamStats.totalMembers}</p>
            <p className="text-sm text-muted-foreground">Total Members</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <CheckCircle className="w-8 h-8 mx-auto mb-2 text-green-500" />
            <p className="text-2xl">{teamStats.activeMembers}</p>
            <p className="text-sm text-muted-foreground">Active</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <TrendingUp className="w-8 h-8 mx-auto mb-2 text-purple-500" />
            <p className="text-2xl">{teamStats.avgProductivity}%</p>
            <p className="text-sm text-muted-foreground">Avg Productivity</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <AlertCircle className="w-8 h-8 mx-auto mb-2 text-orange-500" />
            <p className="text-2xl">{teamStats.totalPendingApprovals}</p>
            <p className="text-sm text-muted-foreground">Pending Items</p>
          </CardContent>
        </Card>
      </div>

      {/* Team Members */}
      <Card>
        <CardHeader>
          <CardTitle>Team Members ({teamMembers.length})</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {teamMembers.map((member) => (
            <div 
              key={member.id}
              className="flex items-center justify-between p-4 rounded-lg border hover:bg-gray-50 cursor-pointer"
              onClick={() => setSelectedMember(member.id)}
            >
              <div className="flex items-center space-x-3">
                <Avatar>
                  <AvatarImage src={member.avatar} />
                  <AvatarFallback>
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h4>{member.name}</h4>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                  <Badge className={`mt-1 ${getStatusColor(member.status)}`} size="sm">
                    {member.status}
                  </Badge>
                </div>
              </div>
              <div className="text-right">
                <p className={`${getProductivityColor(member.productivity)}`}>
                  {member.productivity}%
                </p>
                <div className="flex items-center space-x-2 mt-1">
                  <span className="text-sm text-muted-foreground">{member.todayHours}h today</span>
                  {(member.pendingTimesheets + member.pendingLeaves) > 0 && (
                    <Badge variant="destructive" size="sm">
                      {member.pendingTimesheets + member.pendingLeaves}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Productivity Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Team Productivity</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {teamMembers.map((member) => (
            <div key={member.id} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm">{member.name}</span>
                <span className={`text-sm ${getProductivityColor(member.productivity)}`}>
                  {member.productivity}%
                </span>
              </div>
              <Progress value={member.productivity} className="h-2" />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}