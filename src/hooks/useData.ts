import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

import timesheetEntries from "../data/timesheetEntries.json";
import leaveRequests from "../data/leaveRequests.json";
// Types
export interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  position: string;
  role: 'Employee' | 'Manager' | 'HR Manager';
  managerId: string | null;
  managerName: string | null;
  joiningDate: string;
  address: string;
  avatar: string | null;
}

export interface LeaveRequest {
  id: string;
  employeeName: string;
  employeeId?: string;
  employeeAvatar?: string;
  leaveType: string;
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
  managerComments?: string;
}

export interface TimesheetEntry {
  id: string;
  employeeName: string;
  employeeId?: string;
  employeeAvatar?: string;
  date: string;
  totalHours: number;
  entries: {
    project: string;
    module: string;
    phase: string;
    activity: string;
    hours: number;
    billable: boolean;
    wfh: boolean;
    description: string;
  }[];
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
}

export interface LeaveBalance {
  casual: { used: number; total: number };
  sick: { used: number; total: number };
  annual: { used: number; total: number };
  maternity: { used: number; total: number };
}

export interface LeaveHistoryItem {
  id: number;
  type: string;
  startDate: string;
  endDate: string;
  days: number;
  status: string;
  reason: string;
}

export interface DashboardStats {
  employee: {
    weeklyHours: number;
    pendingLeaves: number;
    approvedTimesheets: number;
    totalProjects: number;
  };
  manager: {
    teamSize: number;
    pendingApprovals: number;
    completedReviews: number;
    teamHours: number;
  };
  hrManager: {
    totalEmployees: number;
    pendingRequests: number;
    activeProjects: number;
    departmentCount: number;
  };
}

// Simulated API functions (in a real app, these would be actual API calls)
const fetchEmployees = async (): Promise<Employee[]> => {
  const response = await fetch('/data/employees.json');
  if (!response.ok) {
    throw new Error('Failed to fetch employees');
  }
  return response.json();
};

const fetchLeaveRequests = async (): Promise<LeaveRequest[]> => {
  // const response = await fetch('/data/leaveRequests.json');
  // if (!response.ok) {
  //   throw new Error('Failed to fetch leave requests');
  // }
  return leaveRequests;
};

const fetchTimesheetEntries = async (): Promise<TimesheetEntry[]> => {
  // const response = await fetch('/data/timesheetEntries.json');
  // if (!response.ok) {
  //   throw new Error('Failed to fetch timesheet entries');
  // }
  return timesheetEntries;
};

const fetchLeaveBalance = async (employeeId: string): Promise<LeaveBalance> => {
  const response = await fetch('/data/leaveBalance.json');
  if (!response.ok) {
    throw new Error('Failed to fetch leave balance');
  }
  const data = await response.json();
  return data[employeeId] || {
    casual: { used: 0, total: 12 },
    sick: { used: 0, total: 10 },
    annual: { used: 0, total: 21 },
    maternity: { used: 0, total: 90 }
  };
};

const fetchLeaveHistory = async (employeeId: string): Promise<LeaveHistoryItem[]> => {
  const response = await fetch('/data/leaveHistory.json');
  if (!response.ok) {
    throw new Error('Failed to fetch leave history');
  }
  const data = await response.json();
  return data[employeeId] || [];
};

const fetchDashboardStats = async (): Promise<DashboardStats> => {
  const response = await fetch('/data/dashboardStats.json');
  if (!response.ok) {
    throw new Error('Failed to fetch dashboard stats');
  }
  return response.json();
};

// Custom hooks
export const useEmployees = () => {
  return useQuery({
    queryKey: ['employees'],
    queryFn: fetchEmployees,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useLeaveRequests = () => {
  return useQuery({
    queryKey: ['leaveRequests'],
    queryFn: fetchLeaveRequests,
    staleTime: 1 * 60 * 1000, // 1 minute
  });
};

export const useTimesheetEntries = () => {
  return useQuery({
    queryKey: ['timesheetEntries'],
    queryFn: fetchTimesheetEntries,
    staleTime: 1 * 60 * 1000, // 1 minute
  });
};

export const useLeaveBalance = (employeeId: string) => {
  return useQuery({
    queryKey: ['leaveBalance', employeeId],
    queryFn: () => fetchLeaveBalance(employeeId),
    staleTime: 5 * 60 * 1000, // 5 minutes
    enabled: !!employeeId,
  });
};

export const useLeaveHistory = (employeeId: string) => {
  return useQuery({
    queryKey: ['leaveHistory', employeeId],
    queryFn: () => fetchLeaveHistory(employeeId),
    staleTime: 5 * 60 * 1000, // 5 minutes
    enabled: !!employeeId,
  });
};

export const useDashboardStats = () => {
  return useQuery({
    queryKey: ['dashboardStats'],
    queryFn: fetchDashboardStats,
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
};

// Mutations for updating data
export const useUpdateLeaveRequest = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, status, comments }: { id: string; status: 'approved' | 'rejected'; comments?: string }) => {
      // In a real app, this would be an API call
      // For now, we'll simulate it by updating the cached data
      return { id, status, comments };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['leaveRequests'] });
    },
  });
};

export const useUpdateTimesheetEntry = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, status }: { id: string; status: 'approved' | 'rejected' }) => {
      // In a real app, this would be an API call
      // For now, we'll simulate it by updating the cached data
      return { id, status };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['timesheetEntries'] });
    },
  });
};

export const useCreateEmployee = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (employeeData: Omit<Employee, 'id'>) => {
      // In a real app, this would be an API call
      // For now, we'll simulate it
      const newEmployee: Employee = {
        ...employeeData,
        id: `EMP${String(Date.now()).slice(-3)}`,
      };
      return newEmployee;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employees'] });
    },
  });
};