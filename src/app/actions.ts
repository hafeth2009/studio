'use server';

import { summarizeEmployeeQualifications } from '@/ai/flows/summarize-employee-qualifications';

export async function getQualificationSummary(employeeId: string) {
  try {
    const result = await summarizeEmployeeQualifications({ employeeId });
    return { success: true, summary: result.summary };
  } catch (error) {
    console.error('Error generating qualification summary:', error);
    return { success: false, error: 'An error occurred while generating the summary. Please try again.' };
  }
}
