import { useState, useEffect } from "react";
import { Dashboard } from "./Dashboard";
import { Timesheet } from "./Timesheet";
import { LeaveManagement } from "./LeaveManagement";
import { Profile } from "./Profile";
import { More } from "./More";
import { BottomNavigation } from "./BottomNavigation";
import { ManagerTimesheet } from "./ManagerTimesheet";
import { ManagerLeave } from "./ManagerLeave";
import { TeamOverview } from "./TeamOverview";
import { TeamReport } from "./TeamReport";
import { CreateEmployee } from "./CreateEmployee";

interface AuthenticatedAppProps {
  onLogout: () => void;
}

export function AuthenticatedApp({ onLogout }: AuthenticatedAppProps) {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [userRole, setUserRole] = useState<string>("employee");
  const [currentView, setCurrentView] = useState<string>("main");

  useEffect(() => {
    const role = localStorage.getItem("userRole") || "employee";
    setUserRole(role);
  }, []);

  const handleViewChange = (view: string) => {
    if (view === "timesheet-tab") {
      setActiveTab("timesheet");
      setCurrentView("main");
    } else if (view === "leave-tab") {
      setActiveTab("leave");
      setCurrentView("main");
    } else {
      setCurrentView(view);
    }
  };

  const handleBackToMain = () => {
    setCurrentView("main");
  };

  const renderContent = () => {
    // Handle special views first
    if (currentView === "team-overview") {
      return <TeamOverview onBack={handleBackToMain} />;
    }
    if (currentView === "team-report") {
      return <TeamReport onBack={handleBackToMain} />;
    }
    if (currentView === "create-employee") {
      return <CreateEmployee onBack={handleBackToMain} />;
    }

    // Handle main tab content
    switch (activeTab) {
      case "dashboard":
        return <Dashboard userRole={userRole} onViewChange={handleViewChange} />;
      case "timesheet":
        return (userRole === "manager" || userRole === "hr_manager") ? <ManagerTimesheet /> : <Timesheet />;
      case "leave":
        return (userRole === "manager" || userRole === "hr_manager") ? <ManagerLeave /> : <LeaveManagement />;
      case "profile":
        return <Profile />;
      case "more":
        return <More onLogout={onLogout} onViewChange={handleViewChange} userRole={userRole} />;
      default:
        return <Dashboard userRole={userRole} onViewChange={handleViewChange} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main Content */}
      <main className="pb-20 max-w-md mx-auto bg-white min-h-screen">
        {renderContent()}
      </main>

      {/* Bottom Navigation - Hide on special views */}
      {currentView === "main" && (
        <BottomNavigation 
          activeTab={activeTab} 
          onTabChange={setActiveTab}
          userRole={userRole}
        />
      )}
    </div>
  );
}