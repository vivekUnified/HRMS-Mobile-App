import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Switch } from "./ui/switch";
import { 
  Users, 
  DollarSign, 
  FileText, 
  Settings, 
  HelpCircle, 
  LogOut,
  Bell,
  Moon,
  Globe,
  Shield,
  Download,
  MessageSquare,
  Calculator,
  Calendar,
  BarChart3,
  UserPlus,
  Building2,
  ClipboardList
} from "lucide-react";

interface MoreProps {
  onLogout: () => void;
  onViewChange?: (view: string) => void;
  userRole?: string;
}

export function More({ onLogout }: MoreProps) {
  const userRole = localStorage.getItem("userRole") || "employee";
  
  const employeeMenuSections = [
    {
      title: "HR Services",
      items: [
        { 
          icon: Users, 
          label: "Employee Directory", 
          description: "Browse company directory",
          badge: null 
        },
        { 
          icon: DollarSign, 
          label: "Payroll & Salary", 
          description: "View salary details",
          badge: null 
        },
        { 
          icon: FileText, 
          label: "Documents", 
          description: "HR documents & forms",
          badge: "3" 
        },
        { 
          icon: Calculator, 
          label: "Tax Calculator", 
          description: "Calculate tax deductions",
          badge: null 
        },
        { 
          icon: BarChart3, 
          label: "Performance", 
          description: "View performance reviews",
          badge: null 
        }
      ]
    },
    {
      title: "Communication",
      items: [
        { 
          icon: MessageSquare, 
          label: "Company News", 
          description: "Latest announcements",
          badge: "2" 
        },
        { 
          icon: Calendar, 
          label: "Events", 
          description: "Company events & meetings",
          badge: null 
        },
        { 
          icon: HelpCircle, 
          label: "Help & Support", 
          description: "Get help and support",
          badge: null 
        }
      ]
    }
  ];

  const managerMenuSections = [
    {
      title: "Team Management",
      items: [
        { 
          icon: Users, 
          label: "Team Directory", 
          description: "Manage team members",
          badge: null 
        },
        { 
          icon: ClipboardList, 
          label: "Team Performance", 
          description: "View team analytics",
          badge: null 
        },
        { 
          icon: Calendar, 
          label: "Team Schedule", 
          description: "Manage team calendar",
          badge: "2" 
        }
      ]
    },
    {
      title: "HR Services",
      items: [
        { 
          icon: DollarSign, 
          label: "Payroll & Salary", 
          description: "View salary details",
          badge: null 
        },
        { 
          icon: FileText, 
          label: "Documents", 
          description: "HR documents & forms",
          badge: "3" 
        },
        { 
          icon: BarChart3, 
          label: "Reports", 
          description: "Generate team reports",
          badge: null 
        }
      ]
    },
    {
      title: "Communication",
      items: [
        { 
          icon: MessageSquare, 
          label: "Company News", 
          description: "Latest announcements",
          badge: "2" 
        },
        { 
          icon: HelpCircle, 
          label: "Help & Support", 
          description: "Get help and support",
          badge: null 
        }
      ]
    }
  ];

  const hrManagerMenuSections = [
    {
      title: "HR Administration",
      items: [
        { 
          icon: UserPlus, 
          label: "Create Employee", 
          description: "Add new team members",
          badge: null 
        },
        { 
          icon: Users, 
          label: "Employee Directory", 
          description: "Manage all employees",
          badge: null 
        },
        { 
          icon: Building2, 
          label: "Organization Chart", 
          description: "View company structure",
          badge: null 
        },
        { 
          icon: ClipboardList, 
          label: "HR Analytics", 
          description: "Company-wide analytics",
          badge: null 
        }
      ]
    },
    {
      title: "Payroll & Benefits",
      items: [
        { 
          icon: DollarSign, 
          label: "Payroll Management", 
          description: "Manage company payroll",
          badge: null 
        },
        { 
          icon: FileText, 
          label: "HR Documents", 
          description: "Manage HR policies",
          badge: "5" 
        },
        { 
          icon: Calculator, 
          label: "Benefits Calculator", 
          description: "Calculate employee benefits",
          badge: null 
        }
      ]
    },
    {
      title: "Communication",
      items: [
        { 
          icon: MessageSquare, 
          label: "Company News", 
          description: "Manage announcements",
          badge: "2" 
        },
        { 
          icon: Calendar, 
          label: "Events", 
          description: "Manage company events",
          badge: null 
        },
        { 
          icon: HelpCircle, 
          label: "Help & Support", 
          description: "Get help and support",
          badge: null 
        }
      ]
    }
  ];

  const getMenuSections = () => {
    if (userRole === "hr_manager") return hrManagerMenuSections;
    if (userRole === "manager") return managerMenuSections;
    return employeeMenuSections;
  };

  const getUserInfo = () => {
    if (userRole === "hr_manager") {
      return {
        name: "HR Admin",
        position: "Human Resources Manager",
        team: "HR Department",
        initials: "HA"
      };
    } else if (userRole === "manager") {
      return {
        name: "Sarah Wilson",
        position: "Engineering Manager",
        team: "Engineering Team",
        initials: "SW"
      };
    } else {
      return {
        name: "John Doe",
        position: "Senior Software Engineer",
        team: "Engineering Team",
        initials: "JD"
      };
    }
  };

  const menuSections = getMenuSections();
  const userInfo = getUserInfo();

  const settingsItems = [
    {
      icon: Bell,
      label: "Notifications",
      description: "Push notifications",
      type: "toggle",
      enabled: true
    },
    {
      icon: Moon,
      label: "Dark Mode", 
      description: "Toggle dark theme",
      type: "toggle",
      enabled: false
    },
    {
      icon: Globe,
      label: "Language",
      description: "English",
      type: "action"
    },
    {
      icon: Shield,
      label: "Privacy & Security",
      description: "Manage privacy settings", 
      type: "action"
    },
    {
      icon: Download,
      label: "Export Data",
      description: "Download your data",
      type: "action"
    }
  ];

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-2xl font-semibold">More</h1>

      {/* Profile Summary */}
      <Card className={`text-white ${
        userRole === "hr_manager" 
          ? "bg-gradient-to-r from-indigo-500 to-purple-600" 
          : userRole === "manager"
          ? "bg-gradient-to-r from-blue-500 to-cyan-600"
          : "bg-gradient-to-r from-purple-500 to-pink-500"
      }`}>
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-semibold">{userInfo.name}</h3>
              <p className="text-sm opacity-90">{userInfo.position}</p>
              <Badge variant="secondary" className="bg-white/20 text-white border-0 mt-1">
                {userInfo.team}
              </Badge>
              {userRole === "hr_manager" && (
                <Badge variant="secondary" className="bg-white/30 text-white border-0 mt-1 ml-2">
                  HR Manager
                </Badge>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Menu Sections */}
      {menuSections.map((section, sectionIndex) => (
        <Card key={sectionIndex}>
          <CardHeader>
            <CardTitle>{section.title}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {section.items.map((item, itemIndex) => (
              <Button 
                key={itemIndex}
                variant="ghost" 
                className="w-full h-auto p-4 justify-start"
              >
                <div className="flex items-center gap-3 w-full">
                  <item.icon className="w-5 h-5 text-muted-foreground" />
                  <div className="flex-1 text-left">
                    <p className="font-medium">{item.label}</p>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                  {item.badge && (
                    <Badge variant="destructive" className="text-xs">
                      {item.badge}
                    </Badge>
                  )}
                </div>
              </Button>
            ))}
          </CardContent>
        </Card>
      ))}

      {/* Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {settingsItems.map((item, index) => (
            <div key={index} className="flex items-center justify-between p-2">
              <div className="flex items-center gap-3">
                <item.icon className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="font-medium">{item.label}</p>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </div>
              {item.type === 'toggle' ? (
                <Switch defaultChecked={item.enabled} />
              ) : (
                <Button variant="ghost" size="sm">
                  <span className="sr-only">Open {item.label}</span>
                </Button>
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* App Info */}
      <Card>
        <CardContent className="p-4 text-center space-y-2">
          <h4 className="font-medium">HRMS Mobile App</h4>
          <p className="text-sm text-muted-foreground">Version 2.1.0</p>
          <p className="text-xs text-muted-foreground">© 2024 Company Name</p>
        </CardContent>
      </Card>

      {/* Logout */}
      <Button 
        variant="destructive" 
        className="w-full h-12"
        onClick={onLogout}
      >
        <LogOut className="w-4 h-4 mr-2" />
        Sign Out
      </Button>
    </div>
  );
}