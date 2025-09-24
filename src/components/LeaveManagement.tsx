import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Calendar, Plus, Clock, CheckCircle, XCircle, AlertCircle } from "lucide-react";

export function LeaveManagement() {
  const [showApplyForm, setShowApplyForm] = useState(false);
  const [leaveType, setLeaveType] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");

  const leaveBalance = {
    casual: { used: 8, total: 12 },
    sick: { used: 3, total: 10 }, 
    annual: { used: 15, total: 21 },
    maternity: { used: 0, total: 90 }
  };

  const leaveHistory = [
    {
      id: 1,
      type: "Annual Leave",
      startDate: "Dec 25, 2024",
      endDate: "Dec 27, 2024", 
      days: 3,
      status: "Approved",
      reason: "Christmas holidays"
    },
    {
      id: 2,
      type: "Sick Leave", 
      startDate: "Dec 15, 2024",
      endDate: "Dec 15, 2024",
      days: 1,
      status: "Approved", 
      reason: "Medical appointment"
    },
    {
      id: 3,
      type: "Casual Leave",
      startDate: "Dec 10, 2024", 
      endDate: "Dec 11, 2024",
      days: 2,
      status: "Pending",
      reason: "Personal work"
    },
    {
      id: 4,
      type: "Annual Leave",
      startDate: "Nov 20, 2024",
      endDate: "Nov 22, 2024", 
      days: 3,
      status: "Rejected",
      reason: "Family function"
    }
  ];

  const handleSubmitLeave = () => {
    // Handle leave application submission
    console.log({ leaveType, startDate, endDate, reason });
    setShowApplyForm(false);
    // Reset form
    setLeaveType("");
    setStartDate("");
    setEndDate("");
    setReason("");
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Approved':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'Pending':
        return <Clock className="w-4 h-4 text-yellow-500" />;
      case 'Rejected':
        return <XCircle className="w-4 h-4 text-red-500" />;
      default:
        return <AlertCircle className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Approved':
        return 'default';
      case 'Pending': 
        return 'secondary';
      case 'Rejected':
        return 'destructive';
      default:
        return 'outline';
    }
  };

  return (
    <div className="p-4 space-y-6">
      {/* Header with Apply Button */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">Leave Management</h1>
        <Button onClick={() => setShowApplyForm(!showApplyForm)}>
          <Plus className="w-4 h-4 mr-2" />
          Apply Leave
        </Button>
      </div>

      {/* Apply Leave Form */}
      {showApplyForm && (
        <Card>
          <CardHeader>
            <CardTitle>Apply for Leave</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="leave-type">Leave Type</Label>
              <Select value={leaveType} onValueChange={setLeaveType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select leave type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="casual">Casual Leave</SelectItem>
                  <SelectItem value="sick">Sick Leave</SelectItem>
                  <SelectItem value="annual">Annual Leave</SelectItem>
                  <SelectItem value="maternity">Maternity Leave</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="start-date">Start Date</Label>
                <Input
                  id="start-date"
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="end-date">End Date</Label>
                <Input
                  id="end-date"
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="reason">Reason</Label>
              <Textarea
                id="reason"
                placeholder="Please provide a reason for your leave..."
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />
            </div>

            <div className="flex gap-2">
              <Button onClick={handleSubmitLeave} className="flex-1">
                Submit Application
              </Button>
              <Button 
                variant="outline" 
                onClick={() => setShowApplyForm(false)}
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Leave Balance */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Leave Balance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-blue-50 rounded-lg">
              <h4 className="font-medium text-blue-700">Casual Leave</h4>
              <p className="text-2xl font-bold text-blue-600">
                {leaveBalance.casual.total - leaveBalance.casual.used}
              </p>
              <p className="text-sm text-blue-600">
                of {leaveBalance.casual.total} remaining
              </p>
            </div>

            <div className="p-3 bg-green-50 rounded-lg">
              <h4 className="font-medium text-green-700">Sick Leave</h4>
              <p className="text-2xl font-bold text-green-600">
                {leaveBalance.sick.total - leaveBalance.sick.used}
              </p>
              <p className="text-sm text-green-600">
                of {leaveBalance.sick.total} remaining
              </p>
            </div>

            <div className="p-3 bg-purple-50 rounded-lg">
              <h4 className="font-medium text-purple-700">Annual Leave</h4>
              <p className="text-2xl font-bold text-purple-600">
                {leaveBalance.annual.total - leaveBalance.annual.used}
              </p>
              <p className="text-sm text-purple-600">
                of {leaveBalance.annual.total} remaining
              </p>
            </div>

            <div className="p-3 bg-pink-50 rounded-lg">
              <h4 className="font-medium text-pink-700">Maternity</h4>
              <p className="text-2xl font-bold text-pink-600">
                {leaveBalance.maternity.total - leaveBalance.maternity.used}
              </p>
              <p className="text-sm text-pink-600">
                of {leaveBalance.maternity.total} remaining
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Leave History */}
      <Card>
        <CardHeader>
          <CardTitle>Leave History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {leaveHistory.map((leave) => (
              <div key={leave.id} className="border rounded-lg p-4 space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-medium">{leave.type}</h4>
                    <p className="text-sm text-muted-foreground">
                      {leave.startDate} - {leave.endDate} ({leave.days} days)
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {getStatusIcon(leave.status)}
                    <Badge variant={getStatusColor(leave.status)}>
                      {leave.status}
                    </Badge>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">{leave.reason}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}