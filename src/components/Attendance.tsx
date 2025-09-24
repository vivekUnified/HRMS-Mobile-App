import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { 
  Clock, 
  MapPin, 
  Calendar,
  CheckCircle,
  PlayCircle,
  StopCircle,
  Coffee
} from "lucide-react";

export function Attendance() {
  const [isCheckedIn, setIsCheckedIn] = useState(true);
  const [onBreak, setOnBreak] = useState(false);
  
  const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const currentDate = new Date().toLocaleDateString();

  const attendanceData = [
    {
      date: "Dec 19, 2024",
      checkIn: "09:15 AM",
      checkOut: "06:30 PM",
      workHours: "8h 45m",
      status: "Present"
    },
    {
      date: "Dec 18, 2024", 
      checkIn: "09:00 AM",
      checkOut: "06:15 PM",
      workHours: "8h 45m",
      status: "Present"
    },
    {
      date: "Dec 17, 2024",
      checkIn: "09:30 AM", 
      checkOut: "06:45 PM",
      workHours: "8h 45m",
      status: "Late"
    },
    {
      date: "Dec 16, 2024",
      checkIn: "-",
      checkOut: "-", 
      workHours: "0h",
      status: "Leave"
    }
  ];

  const handleCheckInOut = () => {
    setIsCheckedIn(!isCheckedIn);
    if (onBreak) setOnBreak(false);
  };

  const handleBreak = () => {
    setOnBreak(!onBreak);
  };

  return (
    <div className="p-4 space-y-6">
      {/* Current Status */}
      <Card className="bg-gradient-to-r from-green-500 to-blue-500 text-white">
        <CardContent className="p-6">
          <div className="text-center">
            <Clock className="w-12 h-12 mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">
              {isCheckedIn ? 'Checked In' : 'Checked Out'}
            </h2>
            <p className="text-3xl font-bold mb-2">{currentTime}</p>
            <p className="opacity-90">{currentDate}</p>
            
            {isCheckedIn && (
              <div className="mt-4 flex items-center justify-center gap-2">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">Office Location</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="space-y-3">
        <Button 
          onClick={handleCheckInOut}
          className={`w-full h-14 text-lg ${
            isCheckedIn 
              ? 'bg-red-500 hover:bg-red-600' 
              : 'bg-green-500 hover:bg-green-600'
          }`}
          disabled={onBreak}
        >
          {isCheckedIn ? (
            <>
              <StopCircle className="w-5 h-5 mr-2" />
              Check Out
            </>
          ) : (
            <>
              <PlayCircle className="w-5 h-5 mr-2" />
              Check In
            </>
          )}
        </Button>

        {isCheckedIn && (
          <Button 
            onClick={handleBreak}
            variant={onBreak ? "destructive" : "secondary"}
            className="w-full h-12"
          >
            <Coffee className="w-4 h-4 mr-2" />
            {onBreak ? 'End Break' : 'Start Break'}
          </Button>
        )}
      </div>

      {/* Today's Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Today's Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Check In</span>
              <span className="font-semibold">09:15 AM</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Current Status</span>
              <Badge variant={onBreak ? "secondary" : "default"}>
                {onBreak ? 'On Break' : 'Working'}
              </Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Hours Worked</span>
              <span className="font-semibold">7h 30m</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Break Time</span>
              <span className="font-semibold">45m</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Attendance */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Attendance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {attendanceData.map((record, index) => (
              <div key={index} className="border rounded-lg p-3 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium">{record.date}</span>
                  <Badge 
                    variant={
                      record.status === 'Present' ? 'default' : 
                      record.status === 'Late' ? 'secondary' : 'destructive'
                    }
                  >
                    {record.status}
                  </Badge>
                </div>
                <div className="grid grid-cols-3 gap-2 text-sm text-muted-foreground">
                  <div>
                    <p>In: {record.checkIn}</p>
                  </div>
                  <div>
                    <p>Out: {record.checkOut}</p>
                  </div>
                  <div>
                    <p>Hours: {record.workHours}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}