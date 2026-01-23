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

export type Contractor = {
  id: string;
  name: string;
};

export const contractors: Contractor[] = [
    { id: 'CON-001', name: 'Al-Bawani Co.' },
    { id: 'CON-002', name: 'Saudi Binladin Group' },
    { id: 'CON-003', name: 'Nesma & Partners' },
];

export type Project = {
  id: string;
  name: string;
  contractor: string;
  startDate: string;
  endDate: string;
  status: 'Ongoing' | 'Completed' | 'Pending';
};

export const projects: Project[] = [
    { id: 'PROJ-001', name: 'Riyadh Metro Line 3', contractor: 'Al-Bawani Co.', startDate: '2022-01-10', endDate: '2025-12-31', status: 'Ongoing' },
    { id: 'PROJ-002', name: 'Jeddah Tower Construction', contractor: 'Saudi Binladin Group', startDate: '2021-06-15', endDate: '2026-06-30', status: 'Ongoing' },
    { id: 'PROJ-003', name: 'NEOM Infrastructure', contractor: 'Nesma & Partners', startDate: '2023-03-01', endDate: '2028-01-01', status: 'Ongoing' },
    { id: 'PROJ-004', name: 'Dammam Port Expansion', contractor: 'Al-Bawani Co.', startDate: '2020-09-01', endDate: '2023-12-20', status: 'Completed' },
];

export type Warehouse = {
    id: string;
    name: string;
    location: string;
    manager: string;
};

export const warehouses: Warehouse[] = [
    { id: 'WH-01', name: 'Riyadh Central Warehouse', location: 'Riyadh', manager: 'Abdullah Al-Ghamdi' },
    { id: 'WH-02', name: 'Jeddah Logistics Hub', location: 'Jeddah', manager: 'Mohammed Khan' },
];

export type Material = {
    id: string;
    name: string;
    warehouse: string;
    unit: string;
    stock: number;
    minStock: number;
};

export const materials: Material[] = [
    { id: 'MAT-001', name: 'Safety Helmets', warehouse: 'Riyadh Central Warehouse', unit: 'pcs', stock: 150, minStock: 50 },
    { id: 'MAT-002', name: 'Cement (Type I)', warehouse: 'Jeddah Logistics Hub', unit: 'ton', stock: 80, minStock: 20 },
    { id: 'MAT-003', name: 'Steel Rebar 16mm', warehouse: 'Riyadh Central Warehouse', unit: 'ton', stock: 45, minStock: 10 },
    { id: 'MAT-004', name: 'Welding Rods', warehouse: 'Jeddah Logistics Hub', unit: 'box', stock: 200, minStock: 100 },
];

export type Accident = {
    id: string;
    project: string;
    date: string;
    severity: 'Low' | 'Medium' | 'High';
    description: string;
};
export const accidents: Accident[] = [
    { id: 'ACC-001', project: 'Riyadh Metro Line 3', date: '2024-05-20', severity: 'Low', description: 'Minor slip and fall, no injury.' },
    { id: 'ACC-002', project: 'Jeddah Tower Construction', date: '2024-04-15', severity: 'Medium', description: 'Equipment malfunction, minor cuts.' },
];

export type NearMiss = {
    id: string;
    project: string;
    date: string;
    reportedBy: string;
    description: string;
};
export const nearMisses: NearMiss[] = [
    { id: 'NM-001', project: 'NEOM Infrastructure', date: '2024-05-18', reportedBy: 'Saleh Al-Amri', description: 'Falling object from scaffolding, no one was hit.' }
];

export type WorkPermit = {
    id: string;
    project: string;
    type: string;
    issueDate: string;
    expiryDate: string;
    status: 'Active' | 'Expired';
};
export const workPermits: WorkPermit[] = [
    { id: 'WP-001', project: 'Riyadh Metro Line 3', type: 'Hot Work', issueDate: '2024-06-01', expiryDate: '2024-06-08', status: 'Active' },
    { id: 'WP-002', project: 'Dammam Port Expansion', type: 'Confined Space Entry', issueDate: '2023-11-10', expiryDate: '2023-11-11', status: 'Expired' },
];

export type QualityReport = {
    id: string;
    project: string;
    date: string;
    inspector: string;
    status: 'Passed' | 'Failed';
};
export const qualityReports: QualityReport[] = [
    { id: 'QR-001', project: 'Jeddah Tower Construction', date: '2024-05-25', inspector: 'Noor Al-Mutairi', status: 'Passed' },
    { id: 'QR-002', project: 'Riyadh Metro Line 3', date: '2024-05-22', inspector: 'Noor Al-Mutairi', status: 'Failed' },
];

export type NonConformanceReport = {
    id: string;
    project: string;
    date: string;
    status: 'Open' | 'Closed';
};
export const nonConformanceReports: NonConformanceReport[] = [
    { id: 'NCR-015', project: 'Riyadh Metro Line 3', date: '2024-05-22', status: 'Open' },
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
