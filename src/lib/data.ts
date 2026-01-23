export type Employee = {
  id: string; // The firebase doc id
  nameAr: string;
  nameEn: string;
  branch?: string;
  department: string;
  jobTitle: string;
  team?: string;
  nationality: string;
  email?: string;
  phone?: string;
  status: 'Active' | 'Inactive';
  photoUrl?: string;
  mobile?: string;
  city?: string;
  neighborhood?: string;
  street?: string;
  address?: string;
};

export const employees: Employee[] = [
    {
        id: 'EMP001',
        nameAr: 'علي محمد علي باسودان',
        nameEn: 'Ali Mohammed Basudan',
        department: 'اداري',
        jobTitle: 'مدير القسم',
        nationality: 'الاردن',
        status: 'Active',
    },
    {
        id: 'EMP002',
        nameAr: 'عبدالعزيز محمد إبراهيم الناصر',
        nameEn: 'Abdulaziz Mohammed Ibrahim Al Nasser',
        department: 'اداري',
        jobTitle: 'سكرتير',
        nationality: 'سعودي',
        email: 'abdulaziz2004d@gmail.com',
        phone: '534366676',
        status: 'Active',
    },
    {
        id: 'EMP003',
        nameAr: 'مستقيم أحمد قرشي',
        nameEn: 'Mustaqeem Ahmad Qureshi',
        department: 'ارضي',
        jobTitle: 'عامل',
        nationality: 'الاردن',
        status: 'Active',
    },
    {
        id: 'EMP004',
        nameAr: 'توقير احمد ميرزا',
        nameEn: 'Touqeer Ahmed Mirza',
        department: 'ارضي',
        jobTitle: 'عامل',
        nationality: 'الاردن',
        status: 'Active',
    },
    {
        id: 'EMP005',
        nameAr: 'محمد اخلاق داد',
        nameEn: 'Muhammad Akhlaq Khaliq Dad',
        department: 'ارضي',
        jobTitle: 'عامل',
        nationality: 'الاردن',
        status: 'Active',
    },
    {
        id: 'EMP006',
        nameAr: 'عقيل زارين محمد',
        nameEn: 'Aaqil Zareen Muhammad Zareen',
        department: 'ارضي',
        jobTitle: 'عامل',
        nationality: 'الاردن',
        status: 'Inactive',
    },
    {
        id: 'EMP007',
        nameAr: 'شمس الدين جمال احمد',
        nameEn: 'Shamsuddin Jamil Ahmad',
        department: 'ارضي',
        jobTitle: 'عامل',
        nationality: 'الاردن',
        status: 'Active',
    }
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

export const expiredResidences: { name: string; date: string }[] = [];
  
export const expiredPassports: { name: string; date: string }[] = [];
  
export const expiredDrivingLicenses: { name: string; date: string }[] = [];

export type EmergencyFailure = {
    id: string;
    failureNumber: string;
    workOrderNumber?: string;
    failureDate: string;
    failureType: string;
    status: string;
    category: string;
    completionPercentage: number;
    materialsPercentage: number;
    itemsCount: number;
  };
  
  export const emergencyFailures: EmergencyFailure[] = [
      { id: '1', failureNumber: '6954970', failureDate: '2023-06-17', failureType: 'هوائي', category: 'ض. م.', status: 'انتهى العمل', completionPercentage: 100, materialsPercentage: 0, itemsCount: 1 },
      { id: '2', failureNumber: 'طوري مايو 2024', failureDate: '2024-05-01', failureType: 'هوائي', category: 'عدادات', status: 'انتهى العمل', completionPercentage: 8, materialsPercentage: 0, itemsCount: 0 },
      { id: '3', failureNumber: '2024-05-13-م. حسن', failureDate: '2024-05-13', failureType: 'هوائي', category: 'عدادات', status: 'انتهى العمل', completionPercentage: 100, materialsPercentage: 0, itemsCount: 3 },
  ];

export type Vehicle = {
  id: string;
  vehicleCode: string;
  plateNumber?: string;
  brand?: string;
  description: string;
  model?: number;
  endDate: string;
};

export const vehicles: Vehicle[] = [
    { id: '1', vehicleCode: '54', description: 'كمبرسور هواء + هلتي حفر', endDate: 'لا يوجد' },
    { id: '2', vehicleCode: '20', plateNumber: '1749', brand: 'ايسوزو', description: 'بكب', model: 2020, endDate: 'لا يوجد' },
    { id: '3', vehicleCode: '27', plateNumber: '2347', brand: 'ايسوزو', description: 'دينا سلة', model: 2020, endDate: 'لا يوجد' },
    { id: '4', vehicleCode: '21', plateNumber: '4853', brand: 'ايسوزو', description: 'بكب', model: 2017, endDate: 'لا يوجد' },
    { id: '5', vehicleCode: '22', plateNumber: '4855', brand: 'ايسوزو', description: 'بكب', model: 2017, endDate: 'لا يوجد' },
    { id: '6', vehicleCode: '23', plateNumber: '4409', brand: 'ايسوزو', description: 'دينا سلة', model: 2016, endDate: 'لا يوجد' },
    { id: '7', vehicleCode: '24', plateNumber: '2344', brand: 'ايسوزو', description: 'دينا سلة', model: 2020, endDate: 'لا يوجد' },
    { id: '8', vehicleCode: '25', plateNumber: '2345', brand: 'ايسوزو', description: 'دينا سلة', model: 2020, endDate: 'لا يوجد' },
    { id: '9', vehicleCode: '26', plateNumber: '2346', brand: 'ايسوزو', description: 'دينا سلة', model: 2020, endDate: 'لا يوجد' },
    { id: '10', vehicleCode: '28', plateNumber: '3500', brand: 'ايسوزو', description: 'دينا قلاب', model: 2016, endDate: 'لا يوجد' },
    { id: '11', vehicleCode: '29', plateNumber: '7477', brand: 'ايسوزو', description: 'شاحنة ونش', model: 2016, endDate: 'لا يوجد' },
];

export type Alert = {
    id: string;
    type: string;
    title: string;
    author: string;
    date: string;
    time: string;
    startDate: string;
    endDate: string;
  };
  
  export const alerts: Alert[] = [
      { id: '1', type: 'تنبيه', title: '2021120600', author: 'عمر عبد الله محمد بابكر', date: '2021-12-06', time: '09:34', startDate: '2021-12-06', endDate: 'غير محدد' },
      { id: '2', type: 'تنبيه', title: 'برنامج 2021120600', author: 'عثمان الشريف عثمان الباهي', date: '2021-12-06', time: '06:08', startDate: '2021-12-06', endDate: '2021-12-10' },
      { id: '3', type: 'تنبيه', title: 'عمل اجراء في السفارة الباكستانية', author: 'عمر عبدالله محمد بابكر', date: '2021-12-02', time: '11:35', startDate: '2021-12-05', endDate: '2021-12-05' },
      { id: '4', type: 'عاجل', title: 'تهور تسبب في عطل بالمعدة', author: 'عبد العزيز حفظ الله حفظ الله محمد', date: '2021-11-17', time: '07:53', startDate: '2021-11-17', endDate: '2021-11-30' }
  ];

export type Branch = {
    id: string;
    name: string;
    city: string;
};

export const branches: Branch[] = [
    { id: '1', name: 'شقراء', city: 'شقراء' },
];

export type AttendanceRecord = {
  id: string;
  employeeId: string;
  employeeNameAr: string;
  employeeNameEn: string;
  date: string;
  checkIn: string | null;
  checkOut: string | null;
  status: 'Present' | 'Absent' | 'Late' | 'On Leave';
  notes?: string;
};

export const attendanceRecords: AttendanceRecord[] = [
  { id: 'ATT001', employeeId: 'EMP001', employeeNameAr: 'علي محمد علي باسودان', employeeNameEn: 'Ali Mohammed Basudan', date: '2024-07-29', checkIn: '08:00 AM', checkOut: '05:00 PM', status: 'Present' },
  { id: 'ATT002', employeeId: 'EMP002', employeeNameAr: 'عبدالعزيز محمد إبراهيم الناصر', employeeNameEn: 'Abdulaziz Mohammed Ibrahim Al Nasser', date: '2024-07-29', checkIn: '08:15 AM', checkOut: '05:05 PM', status: 'Late', notes: 'Stuck in traffic' },
  { id: 'ATT003', employeeId: 'EMP003', employeeNameAr: 'مستقيم أحمد قرشي', employeeNameEn: 'Mustaqeem Ahmad Qureshi', date: '2024-07-29', checkIn: null, checkOut: null, status: 'Absent' },
  { id: 'ATT004', employeeId: 'EMP004', employeeNameAr: 'توقير احمد ميرزا', employeeNameEn: 'Touqeer Ahmed Mirza', date: '2024-07-29', checkIn: '07:55 AM', checkOut: '04:50 PM', status: 'Present' },
  { id: 'ATT005', employeeId: 'EMP005', employeeNameAr: 'محمد اخلاق داد', employeeNameEn: 'Muhammad Akhlaq Khaliq Dad', date: '2024-07-29', checkIn: null, checkOut: null, status: 'On Leave', notes: 'Annual Leave' },
];

export type StockMovementItem = {
    id: string;
    measurementNumber: string;
    name: string;
    district: string;
    receiptDate: string;
    duration: number;
    quantity: number;
};

export const stockMovements: StockMovementItem[] = [
    { id: '1', measurementNumber: '120202020', name: 'جرد', district: 'النزهة', receiptDate: '2020-11-01', duration: 1906, quantity: 201 },
    { id: '2', measurementNumber: '171111286-442', name: 'الشركة السعودية للكهرباء مغذي 6 النزهة', district: 'النزهة', receiptDate: '2020-12-22', duration: 1855, quantity: 3 },
    { id: '3', measurementNumber: '171044959-442', name: 'الشركة السعودية للكهرباء غرب شقراء الدائرة المفردة', district: 'مقابل الجامعة', receiptDate: '2020-12-22', duration: 1855, quantity: 1 },
    { id: '4', measurementNumber: '201013169-442', name: 'الشركة السعودية للكهرباء طريق القصيم', district: 'الطريق المستوي', receiptDate: '2020-12-23', duration: 1854, quantity: 5 },
    { id: '5', measurementNumber: '171047118-442', name: 'الشركة السعودية للكهرباء غرب شقراء الدائرة المذدوجة', district: 'مقابل الجامعة', receiptDate: '2020-12-24', duration: 1853, quantity: 2 },
    { id: '6', measurementNumber: '211015378-442', name: 'الشركة السعودية للكهرباء سوق الغنم', district: 'سوق الغنم', receiptDate: '2021-05-25', duration: 1701, quantity: 4 },
];
