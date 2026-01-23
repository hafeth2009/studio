export type Employee = {
  id: string;
  name: string;
  project: string;
  status: 'Active' | 'Inactive';
  contractEndDate: string;
  role: string;
};

export const employees: Employee[] = [
  {
    id: 'EMP001',
    name: 'Saleh Al-Amri',
    project: 'Riyadh Metro Line 3',
    status: 'Active',
    contractEndDate: '2025-08-15',
    role: 'HSE Officer',
  },
  {
    id: 'EMP002',
    name: 'Fatima Al-Zahrani',
    project: 'Jeddah Tower Construction',
    status: 'Active',
    contractEndDate: '2026-01-20',
    role: 'Project Manager',
  },
  {
    id: 'EMP003',
    name: 'Abdullah Al-Ghamdi',
    project: 'NEOM Infrastructure',
    status: 'Inactive',
    contractEndDate: '2024-03-10',
    role: 'Warehouse Manager',
  },
  {
    id: 'EMP004',
    name: 'Noor Al-Mutairi',
    project: 'Dammam Port Expansion',
    status: 'Active',
    contractEndDate: '2025-11-30',
    role: 'Quality Officer',
  },
  {
    id: 'EMP005',
    name: 'Khalid Al-Qahtani',
    project: 'Riyadh Metro Line 3',
    status: 'Active',
    contractEndDate: '2026-06-01',
    role: 'HR Specialist',
  },
];

export const statsCards = [
  {
    title: 'Total Employees',
    value: '1,254',
    change: 2.5,
    icon: 'Users',
  },
  {
    title: 'Low Stock Items',
    value: '12',
    change: 5.1,
    icon: 'PackageX',
  },
  {
    title: 'Open Safety Reports',
    value: '3',
    change: -10.2,
    icon: 'HardHat',
  },
  {
    title: 'Pending Quality Checks',
    value: '8',
    change: 1.5,
    icon: 'BadgeCheck',
  },
];

export const monthlyOverviewData = [
  { month: 'Jan', incidents: 5, reports: 30 },
  { month: 'Feb', incidents: 3, reports: 25 },
  { month: 'Mar', incidents: 6, reports: 40 },
  { month: 'Apr', incidents: 2, reports: 22 },
  { month: 'May', incidents: 4, reports: 35 },
  { month: 'Jun', incidents: 1, reports: 38 },
];

export const recentActivities = [
  {
    key: 'ncr_raised',
    description: 'New NCR (#NCR-015) was raised for Project X.',
    timestamp: '2 hours ago',
  },
  {
    key: 'employee_added',
    description: 'Employee Ahmed Ali was added to the system.',
    timestamp: '1 day ago',
  },
  {
    key: 'low_stock',
    description: 'Stock for "Safety Helmets" is below the minimum level.',
    timestamp: '3 days ago',
  },
];
