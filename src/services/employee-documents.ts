// In a real app, this would fetch document URLs or data from a database/storage.

export type EmployeeDocument = {
  fileName: string;
  dataUri: string; // This would typically be a URL or a base64 string
};

export async function getEmployeeDocuments(employeeId: string): Promise<EmployeeDocument[]> {
  console.log(`Fetching mock documents for employee: ${employeeId}`);

  // Simulating a network delay
  await new Promise(resolve => setTimeout(resolve, 500));

  return Promise.resolve([
    { fileName: 'employee_cv.pdf', dataUri: 'mock-uri-cv' },
    { fileName: 'employment_contract.pdf', dataUri: 'mock-uri-contract' },
    { fileName: 'safety_certificate.pdf', dataUri: 'mock-uri-certificate' },
  ]);
}
