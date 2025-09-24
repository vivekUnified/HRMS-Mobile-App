import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Briefcase,
  Edit,
  Save,
  X,
  Building,
  CreditCard,
  Shield
} from "lucide-react";

export function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: "John Doe",
    email: "john.doe@company.com", 
    phone: "+1 (555) 123-4567",
    address: "123 Main St, New York, NY 10001",
    joinDate: "January 15, 2020",
    position: "Senior Software Engineer",
    department: "Engineering",
    employeeId: "EMP001",
    manager: "Sarah Johnson",
    salary: "$95,000",
    emergencyContact: "Jane Doe - +1 (555) 987-6543"
  });

  const handleSave = () => {
    setIsEditing(false);
    // Save profile data logic here
  };

  const handleCancel = () => {
    setIsEditing(false);
    // Reset any unsaved changes
  };

  const profileSections = [
    {
      title: "Personal Information",
      icon: User,
      fields: [
        { key: "name", label: "Full Name", icon: User },
        { key: "email", label: "Email", icon: Mail },
        { key: "phone", label: "Phone", icon: Phone },
        { key: "address", label: "Address", icon: MapPin }
      ]
    },
    {
      title: "Employment Details", 
      icon: Briefcase,
      fields: [
        { key: "employeeId", label: "Employee ID", icon: CreditCard },
        { key: "position", label: "Position", icon: Briefcase },
        { key: "department", label: "Department", icon: Building },
        { key: "joinDate", label: "Join Date", icon: Calendar },
        { key: "manager", label: "Manager", icon: Shield }
      ]
    }
  ];

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">Profile</h1>
        <Button 
          onClick={isEditing ? handleSave : () => setIsEditing(true)}
          size="sm"
        >
          {isEditing ? (
            <>
              <Save className="w-4 h-4 mr-2" />
              Save
            </>
          ) : (
            <>
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </>
          )}
        </Button>
      </div>

      {/* Profile Header Card */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col items-center text-center space-y-4">
            <Avatar className="w-24 h-24">
              <AvatarImage src="/api/placeholder/96/96" />
              <AvatarFallback className="text-2xl">JD</AvatarFallback>
            </Avatar>
            
            {isEditing ? (
              <div className="space-y-2 w-full max-w-sm">
                <Input
                  value={profileData.name}
                  onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                  className="text-center font-semibold"
                />
              </div>
            ) : (
              <div>
                <h2 className="text-xl font-semibold">{profileData.name}</h2>
                <p className="text-muted-foreground">{profileData.position}</p>
              </div>
            )}

            <div className="flex gap-2">
              <Badge variant="secondary">{profileData.department}</Badge>
              <Badge variant="outline">ID: {profileData.employeeId}</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Editable Profile Sections */}
      {profileSections.map((section, sectionIndex) => (
        <Card key={sectionIndex}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <section.icon className="w-5 h-5" />
              {section.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {section.fields.map((field, fieldIndex) => (
              <div key={fieldIndex} className="space-y-2">
                <Label className="flex items-center gap-2">
                  <field.icon className="w-4 h-4" />
                  {field.label}
                </Label>
                {isEditing ? (
                  <Input
                    value={profileData[field.key]}
                    onChange={(e) => setProfileData({
                      ...profileData,
                      [field.key]: e.target.value
                    })}
                  />
                ) : (
                  <p className="text-muted-foreground pl-6">{profileData[field.key]}</p>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      ))}

      {/* Quick Stats */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Stats</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <p className="text-2xl font-bold text-blue-600">4</p>
              <p className="text-sm text-blue-600">Years at Company</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <p className="text-2xl font-bold text-green-600">12</p>
              <p className="text-sm text-green-600">Leave Days Remaining</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <p className="text-2xl font-bold text-purple-600">98%</p>
              <p className="text-sm text-purple-600">Attendance Rate</p>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <p className="text-2xl font-bold text-orange-600">5</p>
              <p className="text-sm text-orange-600">Team Members</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Cancel Button when Editing */}
      {isEditing && (
        <Button 
          variant="outline" 
          onClick={handleCancel}
          className="w-full"
        >
          <X className="w-4 h-4 mr-2" />
          Cancel Changes
        </Button>
      )}
    </div>
  );
}