'use server';

/**
 * @fileOverview Summarizes an employee's qualifications based on uploaded documents.
 *
 * - summarizeEmployeeQualifications - A function that takes employee ID and returns a summary of qualifications.
 * - SummarizeEmployeeQualificationsInput - The input type for the summarizeEmployeeQualifications function.
 * - SummarizeEmployeeQualificationsOutput - The return type for the summarizeEmployeeQualifications function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { getEmployeeDocuments } from '@/services/employee-documents';
import { readPdf } from '@/services/pdf-reader';

const SummarizeEmployeeQualificationsInputSchema = z.object({
  employeeId: z.string().describe('The ID of the employee to summarize qualifications for.'),
});
export type SummarizeEmployeeQualificationsInput = z.infer<typeof SummarizeEmployeeQualificationsInputSchema>;

const SummarizeEmployeeQualificationsOutputSchema = z.object({
  summary: z.string().describe('A summary of the employee qualifications based on the provided documents.'),
});
export type SummarizeEmployeeQualificationsOutput = z.infer<typeof SummarizeEmployeeQualificationsOutputSchema>;

export async function summarizeEmployeeQualifications(input: SummarizeEmployeeQualificationsInput): Promise<SummarizeEmployeeQualificationsOutput> {
  return summarizeEmployeeQualificationsFlow(input);
}

const summarizeEmployeeQualificationsPrompt = ai.definePrompt({
  name: 'summarizeEmployeeQualificationsPrompt',
  input: {schema: SummarizeEmployeeQualificationsInputSchema},
  output: {schema: SummarizeEmployeeQualificationsOutputSchema},
  prompt: `You are an expert HR assistant.

You are provided a series of documents related to an employee.

You will summarize the qualifications of this employee based on these documents.

Documents:
{{#each documents}}
Document Name: {{this.name}}
Content: {{this.content}}
\n---\n{{/each}}`,
});

const summarizeEmployeeQualificationsFlow = ai.defineFlow(
  {
    name: 'summarizeEmployeeQualificationsFlow',
    inputSchema: SummarizeEmployeeQualificationsInputSchema,
    outputSchema: SummarizeEmployeeQualificationsOutputSchema,
  },
  async input => {
    const documents = await getEmployeeDocuments(input.employeeId);
    const documentContents = await Promise.all(
      documents.map(async document => ({
        name: document.fileName,
        content: await readPdf(document.dataUri),
      }))
    );

    const {output} = await summarizeEmployeeQualificationsPrompt({
      ...input,
      documents: documentContents,
    });
    return output!;
  }
);
