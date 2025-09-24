import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Separator } from "./ui/separator";
import { 
  Clock, 
  Calendar,
  CheckCircle,
  XCircle,
  Eye,
  User,
  Loader2
} from "lucide-react";
import { useTimesheetEntries, useUpdateTimesheetEntry, type TimesheetEntry } from "../hooks/useData";

export function ManagerTimesheetApproval() {
  const { data: timesheets = [], isLoading, error } = useTimesheetEntries();
  const updateTimesheetEntry = useUpdateTimesheetEntry();
  const [selectedTimesheet, setSelectedTimesheet] = useState<TimesheetEntry | null>(null);

  const handleApprove = async (id: string) => {
    try {
      await updateTimesheetEntry.mutateAsync({ id, status: "approved" });
      setSelectedTimesheet(null);
    } catch (error) {
      console.error("Failed to approve timesheet:", error);
    }
  };

  const handleReject = async (id: string) => {
    try {
      await updateTimesheetEntry.mutateAsync({ id, status: "rejected" });
      setSelectedTimesheet(null);
    } catch (error) {
      console.error("Failed to reject timesheet:", error);
    }
  };

  const pendingTimesheets = timesheets.filter(ts => ts.status === "pending");
  const processedTimesheets = timesheets.filter(ts => ts.status !== "pending");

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
            <p className="text-destructive">Failed to load timesheets. Please try again.</p>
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

  if (selectedTimesheet) {
    return (
      <div className="p-3 sm:p-4 space-y-4 max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => setSelectedTimesheet(null)} className="p-2">
            ← Back
          </Button>
          <h1 className="text-lg sm:text-xl truncate mx-2">Timesheet Details</h1>
          <div className="w-16" />
        </div>

        {/* Employee Info */}
        <Card>
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-start space-x-3">
              <Avatar className="w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0">
                <AvatarImage src={selectedTimesheet.employeeAvatar} />
                <AvatarFallback>
                  {selectedTimesheet.employeeName.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <h3 className="truncate">{selectedTimesheet.employeeName}</h3>
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-xs sm:text-sm text-muted-foreground">
                  <span className="flex items-center space-x-1">
                    <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span>{new Date(selectedTimesheet.date).toLocaleDateString()}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span>{selectedTimesheet.totalHours} hours</span>
                  </span>
                </div>
              </div>
              <Badge className={`${getStatusColor(selectedTimesheet.status)} flex-shrink-0 text-xs`}>
                {selectedTimesheet.status}
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Timesheet Entries */}
        <div className="space-y-3">
          {selectedTimesheet.entries.map((entry, index) => (
            <Card key={index}>
              <CardContent className="p-3 sm:p-4">
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <h4 className="text-sm sm:text-base break-words">{entry.project}</h4>
                      <p className="text-xs sm:text-sm text-muted-foreground break-words">
                        {entry.module} • {entry.phase} • {entry.activity}
                      </p>
                    </div>
                    <div className="flex flex-col sm:items-end gap-2 flex-shrink-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant={entry.billable ? "default" : "secondary"} className="text-xs">
                          {entry.billable ? "Billable" : "Non-billable"}
                        </Badge>
                        {entry.wfh && <Badge variant="outline" className="text-xs">WFH</Badge>}
                      </div>
                      <p className="text-sm sm:text-base">{entry.hours} hours</p>
                    </div>
                  </div>
                  {entry.description && (
                    <>
                      <Separator />
                      <p className="text-xs sm:text-sm break-words">{entry.description}</p>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Actions */}
        {selectedTimesheet.status === "pending" && (
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button 
              variant="destructive" 
              className="flex-1 min-h-[44px]"
              onClick={() => handleReject(selectedTimesheet.id)}
              disabled={updateTimesheetEntry.isPending}
            >
              {updateTimesheetEntry.isPending ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <XCircle className="w-4 h-4 mr-2" />
              )}
              Reject
            </Button>
            <Button 
              className="flex-1 min-h-[44px]"
              onClick={() => handleApprove(selectedTimesheet.id)}
              disabled={updateTimesheetEntry.isPending}
            >
              {updateTimesheetEntry.isPending ? (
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
        <h1 className="text-xl sm:text-2xl">Team Timesheets</h1>
        <p className="text-sm sm:text-base text-muted-foreground">Review and approve team member timesheets</p>
      </div>

      {/* Pending Timesheets */}
      {pendingTimesheets.length > 0 && (
        <div className="space-y-3 sm:space-y-4">
          <h2 className="text-lg sm:text-xl">Pending Approval ({pendingTimesheets.length})</h2>
          <div className="space-y-3">
            {pendingTimesheets.map((timesheet) => (
              <Card key={timesheet.id} className="border-yellow-200">
                <CardContent className="p-3 sm:p-4">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex items-center space-x-3 min-w-0 flex-1">
                      <Avatar className="w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0">
                        <AvatarImage src={timesheet.employeeAvatar} />
                        <AvatarFallback>
                          {timesheet.employeeName.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0 flex-1">
                        <h3 className="truncate text-sm sm:text-base">{timesheet.employeeName}</h3>
                        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 text-xs sm:text-sm text-muted-foreground">
                          <span>{new Date(timesheet.date).toLocaleDateString()}</span>
                          <span>{timesheet.totalHours} hours</span>
                          <span>{timesheet.entries.length} entries</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between sm:justify-end space-x-2 flex-shrink-0">
                      <Badge className={`${getStatusColor(timesheet.status)} text-xs`}>
                        {timesheet.status}
                      </Badge>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => setSelectedTimesheet(timesheet)}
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

      {/* Processed Timesheets */}
      {processedTimesheets.length > 0 && (
        <div className="space-y-3 sm:space-y-4">
          <h2 className="text-lg sm:text-xl">Recent Activity</h2>
          <div className="space-y-3">
            {processedTimesheets.slice(0, 5).map((timesheet) => (
              <Card key={timesheet.id}>
                <CardContent className="p-3 sm:p-4">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex items-center space-x-3 min-w-0 flex-1">
                      <Avatar className="w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0">
                        <AvatarImage src={timesheet.employeeAvatar} />
                        <AvatarFallback>
                          {timesheet.employeeName.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0 flex-1">
                        <h3 className="truncate text-sm sm:text-base">{timesheet.employeeName}</h3>
                        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 text-xs sm:text-sm text-muted-foreground">
                          <span>{new Date(timesheet.date).toLocaleDateString()}</span>
                          <span>{timesheet.totalHours} hours</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between sm:justify-end space-x-2 flex-shrink-0">
                      <Badge className={`${getStatusColor(timesheet.status)} text-xs`}>
                        {timesheet.status}
                      </Badge>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => setSelectedTimesheet(timesheet)}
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

      {pendingTimesheets.length === 0 && processedTimesheets.length === 0 && (
        <Card>
          <CardContent className="p-6 sm:p-8 text-center">
            <User className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-base sm:text-lg mb-2">No Timesheets Available</h3>
            <p className="text-sm sm:text-base text-muted-foreground">
              Team members haven't submitted any timesheets yet.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}