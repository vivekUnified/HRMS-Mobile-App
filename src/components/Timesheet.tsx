import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Checkbox } from "./ui/checkbox";
import { 
  Clock, 
  Plus, 
  Edit, 
  Trash2, 
  Calendar,
  Save,
  X
} from "lucide-react";

interface TimesheetEntry {
  id: string;
  sn: number;
  projectName: string;
  module: string;
  phase: string;
  activity: string;
  hours: number;
  billable: boolean;
  wfh: boolean;
  description: string;
}

export function Timesheet() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingEntry, setEditingEntry] = useState<TimesheetEntry | null>(null);
  
  const [formData, setFormData] = useState({
    projectName: "",
    module: "",
    phase: "",
    activity: "",
    hours: "",
    billable: false,
    wfh: false,
    description: ""
  });

  const [entries, setEntries] = useState<TimesheetEntry[]>([
    {
      id: "1",
      sn: 1,
      projectName: "ERP System [WO-2024-001]",
      module: "User Management",
      phase: "Development",
      activity: "Frontend Development",
      hours: 4,
      billable: true,
      wfh: false,
      description: "Implemented user registration and login components"
    },
    {
      id: "2", 
      sn: 2,
      projectName: "Mobile App [WO-2024-002]",
      module: "Authentication",
      phase: "Testing",
      activity: "Unit Testing",
      hours: 2.5,
      billable: true,
      wfh: true,
      description: "Created unit tests for authentication module"
    },
    {
      id: "3",
      sn: 3,
      projectName: "Internal Tools [WO-2024-003]",
      module: "Dashboard",
      phase: "Design",
      activity: "UI/UX Design",
      hours: 1.5,
      billable: false,
      wfh: false,
      description: "Designed dashboard wireframes and mockups"
    }
  ]);

  const projects = [
    "ERP System [WO-2024-001]",
    "Mobile App [WO-2024-002]", 
    "Internal Tools [WO-2024-003]",
    "Website Redesign [WO-2024-004]"
  ];

  const phases = ["Planning", "Design", "Development", "Testing", "Deployment", "Maintenance"];
  const activities = [
    "Frontend Development",
    "Backend Development", 
    "Database Design",
    "UI/UX Design",
    "Testing",
    "Code Review",
    "Documentation",
    "Meeting",
    "Research"
  ];

  const totalHours = entries.reduce((sum, entry) => sum + entry.hours, 0);
  const billableHours = entries.filter(entry => entry.billable).reduce((sum, entry) => sum + entry.hours, 0);
  const wfhHours = entries.filter(entry => entry.wfh).reduce((sum, entry) => sum + entry.hours, 0);

  const handleSubmit = () => {
    if (editingEntry) {
      // Update existing entry
      setEntries(entries.map(entry => 
        entry.id === editingEntry.id 
          ? {
              ...entry,
              projectName: formData.projectName,
              module: formData.module,
              phase: formData.phase,
              activity: formData.activity,
              hours: parseFloat(formData.hours) || 0,
              billable: formData.billable,
              wfh: formData.wfh,
              description: formData.description
            }
          : entry
      ));
      setEditingEntry(null);
    } else {
      // Add new entry
      const newEntry: TimesheetEntry = {
        id: Date.now().toString(),
        sn: entries.length + 1,
        projectName: formData.projectName,
        module: formData.module,
        phase: formData.phase,
        activity: formData.activity,
        hours: parseFloat(formData.hours) || 0,
        billable: formData.billable,
        wfh: formData.wfh,
        description: formData.description
      };
      setEntries([...entries, newEntry]);
    }
    
    // Reset form
    setFormData({
      projectName: "",
      module: "",
      phase: "",
      activity: "",
      hours: "",
      billable: false,
      wfh: false,
      description: ""
    });
    setShowAddForm(false);
  };

  const handleEdit = (entry: TimesheetEntry) => {
    setFormData({
      projectName: entry.projectName,
      module: entry.module,
      phase: entry.phase,
      activity: entry.activity,
      hours: entry.hours.toString(),
      billable: entry.billable,
      wfh: entry.wfh,
      description: entry.description
    });
    setEditingEntry(entry);
    setShowAddForm(true);
  };

  const handleDelete = (id: string) => {
    setEntries(entries.filter(entry => entry.id !== id));
  };

  const handleCancel = () => {
    setShowAddForm(false);
    setEditingEntry(null);
    setFormData({
      projectName: "",
      module: "",
      phase: "",
      activity: "",
      hours: "",
      billable: false,
      wfh: false,
      description: ""
    });
  };

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1>Timesheet</h1>
        <Button onClick={() => setShowAddForm(true)} size="sm">
          <Plus className="w-4 h-4 mr-2" />
          Add Entry
        </Button>
      </div>

      {/* Date Selector */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <Calendar className="w-5 h-5 text-muted-foreground" />
            <Input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="flex-1"
            />
          </div>
        </CardContent>
      </Card>

      {/* Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Daily Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <p className="font-semibold text-blue-600">{totalHours}h</p>
              <p className="text-sm text-blue-600">Total Hours</p>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <p className="font-semibold text-green-600">{billableHours}h</p>
              <p className="text-sm text-green-600">Billable</p>
            </div>
            <div className="text-center p-3 bg-purple-50 rounded-lg">
              <p className="font-semibold text-purple-600">{wfhHours}h</p>
              <p className="text-sm text-purple-600">Work From Home</p>
            </div>
            <div className="text-center p-3 bg-orange-50 rounded-lg">
              <p className="font-semibold text-orange-600">{entries.length}</p>
              <p className="text-sm text-orange-600">Entries</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Add/Edit Form */}
      {showAddForm && (
        <Card>
          <CardHeader>
            <CardTitle>{editingEntry ? 'Edit Entry' : 'Add Timesheet Entry'}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Project Name [WO]</Label>
              <Select value={formData.projectName} onValueChange={(value) => setFormData({...formData, projectName: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select project" />
                </SelectTrigger>
                <SelectContent>
                  {projects.map((project) => (
                    <SelectItem key={project} value={project}>{project}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Module</Label>
              <Input
                value={formData.module}
                onChange={(e) => setFormData({...formData, module: e.target.value})}
                placeholder="Enter module name"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Phase</Label>
                <Select value={formData.phase} onValueChange={(value) => setFormData({...formData, phase: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select phase" />
                  </SelectTrigger>
                  <SelectContent>
                    {phases.map((phase) => (
                      <SelectItem key={phase} value={phase}>{phase}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Activity</Label>
                <Select value={formData.activity} onValueChange={(value) => setFormData({...formData, activity: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select activity" />
                  </SelectTrigger>
                  <SelectContent>
                    {activities.map((activity) => (
                      <SelectItem key={activity} value={activity}>{activity}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label>Hours</Label>
              <Input
                type="number"
                step="0.5"
                min="0"
                max="24"
                value={formData.hours}
                onChange={(e) => setFormData({...formData, hours: e.target.value})}
                placeholder="Enter hours worked"
              />
            </div>

            <div className="flex gap-4">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="billable"
                  checked={formData.billable}
                  onCheckedChange={(checked) => setFormData({...formData, billable: !!checked})}
                />
                <Label htmlFor="billable">Billable</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="wfh"
                  checked={formData.wfh}
                  onCheckedChange={(checked) => setFormData({...formData, wfh: !!checked})}
                />
                <Label htmlFor="wfh">Work From Home</Label>
              </div>
            </div>

            <div>
              <Label>Description</Label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                placeholder="Describe the work performed..."
                rows={3}
              />
            </div>

            <div className="flex gap-2">
              <Button onClick={handleSubmit} className="flex-1">
                <Save className="w-4 h-4 mr-2" />
                {editingEntry ? 'Update' : 'Save'} Entry
              </Button>
              <Button variant="outline" onClick={handleCancel} className="flex-1">
                <X className="w-4 h-4 mr-2" />
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Timesheet Entries */}
      <Card>
        <CardHeader>
          <CardTitle>Timesheet Entries</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {entries.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <Clock className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No timesheet entries for this date</p>
                <p className="text-sm">Add your first entry to get started</p>
              </div>
            ) : (
              entries.map((entry) => (
                <div key={entry.id} className="border rounded-lg p-4 space-y-3">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline" className="text-xs">{entry.sn}</Badge>
                        <h4 className="font-medium">{entry.projectName}</h4>
                      </div>
                      <div className="text-sm text-muted-foreground space-y-1">
                        <p><span className="font-medium">Module:</span> {entry.module}</p>
                        <p><span className="font-medium">Phase:</span> {entry.phase} | <span className="font-medium">Activity:</span> {entry.activity}</p>
                        <p className="mt-2">{entry.description}</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <div className="flex items-center gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEdit(entry)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(entry.id)}
                        >
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </Button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center pt-2 border-t">
                    <div className="flex gap-2">
                      {entry.billable && <Badge variant="default" className="text-xs">Billable</Badge>}
                      {entry.wfh && <Badge variant="secondary" className="text-xs">WFH</Badge>}
                    </div>
                    <p className="font-semibold">{entry.hours}h</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}