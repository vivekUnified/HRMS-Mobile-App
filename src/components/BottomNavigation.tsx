import React from "react";
import {
  Home,
  Clock,
  Calendar,
  User,
  MoreHorizontal,
  CheckSquare,
} from "lucide-react";

interface BottomNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  userRole?: string;
}

export function BottomNavigation({
  activeTab,
  onTabChange,
  userRole = "employee",
}: BottomNavigationProps) {
  const isManagerRole = userRole === "manager" || userRole === "hr_manager";

  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    {
      id: "timesheet",
      label: isManagerRole ? "Approvals" : "Timesheet",
      icon: isManagerRole ? CheckSquare : Clock,
    },
    {
      id: "leave",
      label: isManagerRole ? "Leave Requests" : "Leave",
      icon: Calendar,
    },
    { id: "profile", label: "Profile", icon: User },
    { id: "more", label: "More", icon: MoreHorizontal },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 safe-area-padding-bottom">
      <div className="flex">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex-1 py-2 px-1 flex flex-col items-center justify-center min-h-[60px] transition-colors ${
                isActive
                  ? "text-primary bg-primary/5"
                  : "text-muted-foreground hover:text-primary"
              }`}
            >
              <Icon
                className={`w-5 h-5 mb-1 ${isActive ? "text-primary" : ""}`}
              />
              <span
                className={`text-xs font-medium ${
                  isActive ? "text-primary" : ""
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
