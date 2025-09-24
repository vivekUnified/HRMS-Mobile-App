import { useState } from "react";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { Timesheet } from "./Timesheet";
import { ManagerTimesheetApproval } from "./ManagerTimesheetApproval";
import { CheckSquare, Clock, Bell } from "lucide-react";

export function ManagerTimesheet() {
  const [activeTab, setActiveTab] = useState("approvals");
  
  // Mock data for pending approvals count
  const pendingApprovalsCount = 3;

  return (
    <div className="h-full">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
        <TabsList className="grid w-9 grid-cols-2 mx-4 mt-4">
          <TabsTrigger value="approvals" className="flex items-center space-x-2">
            <CheckSquare className="w-4 h-4" />
            <span>Approvals</span>
            {pendingApprovalsCount > 0 && (
              <Badge variant="destructive" className="ml-1 h-5 min-w-5 text-xs">
                {pendingApprovalsCount}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="my-timesheet" className="flex items-center space-x-2">
            <Clock className="w-4 h-4" />
            <span>My Timesheet</span>
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="approvals" className="flex-1 mt-0">
          <ManagerTimesheetApproval />
        </TabsContent>
        
        <TabsContent value="my-timesheet" className="flex-1 mt-0">
          <Timesheet />
        </TabsContent>
      </Tabs>
    </div>
  );
}