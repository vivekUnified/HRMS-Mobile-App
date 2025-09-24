import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Textarea } from "./ui/textarea";
import { Separator } from "./ui/separator";
import { 
  Calendar,
  CheckCircle,
  XCircle,
  Eye,
  User,
  Clock,
  MessageSquare,
  Loader2
} from "lucide-react";
import { useLeaveRequests, useUpdateLeaveRequest, type LeaveRequest } from "../hooks/useData";

export function ManagerLeaveApproval() {
  const { data: leaveRequests = [], isLoading, error } = useLeaveRequests();
  const updateLeaveRequest = useUpdateLeaveRequest();
  const [selectedRequest, setSelectedRequest] = useState<LeaveRequest | null>(null);
  const [managerComments, setManagerComments] = useState("");

  const handleApprove = async (id: string) => {
    try {
      await updateLeaveRequest.mutateAsync({
        id,
        status: "approved",
        comments: managerComments || "Approved"
      });
      setSelectedRequest(null);
      setManagerComments("");
    } catch (error) {
      console.error("Failed to approve leave request:", error);
    }
  };

  const handleReject = async (id: string) => {
    try {
      await updateLeaveRequest.mutateAsync({
        id,
        status: "rejected",
        comments: managerComments || "Rejected"
      });
      setSelectedRequest(null);
      setManagerComments("");
    } catch (error) {
      console.error("Failed to reject leave request:", error);
    }
  };

  const pendingRequests = leaveRequests.filter(req => req.status === "pending");
  const processedRequests = leaveRequests.filter(req => req.status !== "pending");

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4">
        <Card>
          <CardContent className="p-8 text-center">
            <p className="text-destructive">Failed to load leave requests. Please try again.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved": return "bg-green-100 text-green-800";
      case "rejected": return "bg-red-100 text-red-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getLeaveTypeColor = (type: string) => {
    switch (type) {
      case "Annual Leave": return "bg-blue-100 text-blue-800";
      case "Sick Leave": return "bg-red-100 text-red-800";
      case "Personal Leave": return "bg-purple-100 text-purple-800";
      case "Maternity Leave": return "bg-pink-100 text-pink-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  if (selectedRequest) {
    return (
      <div className="p-3 sm:p-4 space-y-4 max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => setSelectedRequest(null)} className="p-2">
            ← Back
          </Button>
          <h1 className="text-lg sm:text-xl truncate mx-2">Leave Request Details</h1>
          <div className="w-16" />
        </div>

        {/* Employee Info */}
        <Card>
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-start space-x-3 mb-4">
              <Avatar className="w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0">
                <AvatarImage src={selectedRequest.employeeAvatar} />
                <AvatarFallback>
                  {selectedRequest.employeeName.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <h3 className="truncate">{selectedRequest.employeeName}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Submitted {new Date(selectedRequest.submittedAt).toLocaleDateString()}
                </p>
              </div>
              <Badge className={`${getStatusColor(selectedRequest.status)} flex-shrink-0 text-xs`}>
                {selectedRequest.status}
              </Badge>
            </div>

            <Separator className="my-4" />

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="space-y-1">
                  <p className="text-xs sm:text-sm text-muted-foreground">Leave Type</p>
                  <Badge className={`${getLeaveTypeColor(selectedRequest.leaveType)} text-xs`}>
                    {selectedRequest.leaveType}
                  </Badge>
                </div>
                <div className="space-y-1">
                  <p className="text-xs sm:text-sm text-muted-foreground">Duration</p>
                  <p className="text-sm sm:text-base">{selectedRequest.days} day{selectedRequest.days > 1 ? 's' : ''}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="space-y-1">
                  <p className="text-xs sm:text-sm text-muted-foreground">Start Date</p>
                  <p className="text-sm sm:text-base">{new Date(selectedRequest.startDate).toLocaleDateString()}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs sm:text-sm text-muted-foreground">End Date</p>
                  <p className="text-sm sm:text-base">{new Date(selectedRequest.endDate).toLocaleDateString()}</p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs sm:text-sm text-muted-foreground">Reason</p>
                <p className="text-sm sm:text-base leading-relaxed break-words">{selectedRequest.reason}</p>
              </div>

              {selectedRequest.managerComments && (
                <div className="space-y-2">
                  <p className="text-xs sm:text-sm text-muted-foreground">Manager Comments</p>
                  <p className="text-sm sm:text-base leading-relaxed break-words">{selectedRequest.managerComments}</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Manager Comments */}
        {selectedRequest.status === "pending" && (
          <Card>
            <CardHeader className="p-3 sm:p-6">
              <CardTitle className="flex items-center space-x-2 text-base sm:text-lg">
                <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Manager Comments</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3 sm:p-6 pt-0 sm:pt-0">
              <Textarea
                placeholder="Add comments for the employee (optional)..."
                value={managerComments}
                onChange={(e) => setManagerComments(e.target.value)}
                rows={3}
                className="resize-none text-sm sm:text-base"
              />
            </CardContent>
          </Card>
        )}

        {/* Actions */}
        {selectedRequest.status === "pending" && (
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button 
              variant="destructive" 
              className="flex-1 min-h-[44px]"
              onClick={() => handleReject(selectedRequest.id)}
              disabled={updateLeaveRequest.isPending}
            >
              {updateLeaveRequest.isPending ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <XCircle className="w-4 h-4 mr-2" />
              )}
              Reject
            </Button>
            <Button 
              className="flex-1 min-h-[44px]"
              onClick={() => handleApprove(selectedRequest.id)}
              disabled={updateLeaveRequest.isPending}
            >
              {updateLeaveRequest.isPending ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <CheckCircle className="w-4 h-4 mr-2" />
              )}
              Approve
            </Button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="p-3 sm:p-4 space-y-4 sm:space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-xl sm:text-2xl">Team Leave Requests</h1>
        <p className="text-sm sm:text-base text-muted-foreground">Review and approve team member leave requests</p>
      </div>

      {/* Pending Requests */}
      {pendingRequests.length > 0 && (
        <div className="space-y-3 sm:space-y-4">
          <h2 className="text-lg sm:text-xl">Pending Approval ({pendingRequests.length})</h2>
          <div className="space-y-3">
            {pendingRequests.map((request) => (
              <Card key={request.id} className="border-yellow-200">
                <CardContent className="p-3 sm:p-4">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex items-center space-x-3 min-w-0 flex-1">
                      <Avatar className="w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0">
                        <AvatarImage src={request.employeeAvatar} />
                        <AvatarFallback>
                          {request.employeeName.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0 flex-1">
                        <h3 className="truncate text-sm sm:text-base">{request.employeeName}</h3>
                        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 text-xs sm:text-sm text-muted-foreground">
                          <span className="flex items-center space-x-1">
                            <Calendar className="w-3 h-3" />
                            <span>{new Date(request.startDate).toLocaleDateString()}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Clock className="w-3 h-3" />
                            <span>{request.days} day{request.days > 1 ? 's' : ''}</span>
                          </span>
                        </div>
                        <Badge className={`${getLeaveTypeColor(request.leaveType)} mt-1 text-xs`} size="sm">
                          {request.leaveType}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex items-center justify-between sm:justify-end space-x-2 flex-shrink-0">
                      <Badge className={`${getStatusColor(request.status)} text-xs`}>
                        {request.status}
                      </Badge>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => setSelectedRequest(request)}
                        className="min-h-[36px] text-xs sm:text-sm"
                      >
                        <Eye className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                        Review
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Processed Requests */}
      {processedRequests.length > 0 && (
        <div className="space-y-3 sm:space-y-4">
          <h2 className="text-lg sm:text-xl">Recent Activity</h2>
          <div className="space-y-3">
            {processedRequests.slice(0, 5).map((request) => (
              <Card key={request.id}>
                <CardContent className="p-3 sm:p-4">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex items-center space-x-3 min-w-0 flex-1">
                      <Avatar className="w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0">
                        <AvatarImage src={request.employeeAvatar} />
                        <AvatarFallback>
                          {request.employeeName.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0 flex-1">
                        <h3 className="truncate text-sm sm:text-base">{request.employeeName}</h3>
                        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 text-xs sm:text-sm text-muted-foreground">
                          <span>{new Date(request.startDate).toLocaleDateString()}</span>
                          <span>{request.days} day{request.days > 1 ? 's' : ''}</span>
                        </div>
                        <Badge className={`${getLeaveTypeColor(request.leaveType)} mt-1 text-xs`} size="sm">
                          {request.leaveType}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex items-center justify-between sm:justify-end space-x-2 flex-shrink-0">
                      <Badge className={`${getStatusColor(request.status)} text-xs`}>
                        {request.status}
                      </Badge>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => setSelectedRequest(request)}
                        className="min-h-[36px] text-xs sm:text-sm"
                      >
                        <Eye className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                        View
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {pendingRequests.length === 0 && processedRequests.length === 0 && (
        <Card>
          <CardContent className="p-6 sm:p-8 text-center">
            <User className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-base sm:text-lg mb-2">No Leave Requests</h3>
            <p className="text-sm sm:text-base text-muted-foreground">
              Team members haven't submitted any leave requests yet.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}