import { useState } from "react";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { LeaveManagement } from "./LeaveManagement";
import { ManagerLeaveApproval } from "./ManagerLeaveApproval";
import { CheckSquare, Calendar, Bell } from "lucide-react";

export function ManagerLeave() {
  const [activeTab, setActiveTab] = useState("approvals");
  
  // Mock data for pending approvals count
  const pendingApprovalsCount = 2;

  return (
    <div className="h-full">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
        <TabsList className="grid w-9 grid-cols-2 mx-4 mt-4">
          <TabsTrigger value="approvals" className="flex items-center space-x-2">
            <CheckSquare className="w-4 h-4" />
            <span>Leave Requests</span>
            {pendingApprovalsCount > 0 && (
              <Badge variant="destructive" className="ml-1 h-5 min-w-5 text-xs">
                {pendingApprovalsCount}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="my-leave" className="flex items-center space-x-2">
            <Calendar className="w-4 h-4" />
            <span>My Leave</span>
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="approvals" className="flex-1 mt-0">
          <ManagerLeaveApproval />
        </TabsContent>
        
        <TabsContent value="my-leave" className="flex-1 mt-0">
          <LeaveManagement />
        </TabsContent>
      </Tabs>
    </div>
  );
}