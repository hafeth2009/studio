'use client';

import * as React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { getQualificationSummary } from '@/app/actions';
import { LoaderCircle, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export type Employee = {
    id: string;
    nameAr: string;
    nameEn: string;
    branch: string;
    department: string;
    jobTitle: string;
    team: string;
    nationality: string;
    email?: string;
    phone?: string;
    status: string;
    photoUrl?: string;
    mobile?: string;
    city?: string;
    neighborhood?: string;
    street?: string;
    address?: string;
    identityNumber?: string;
  };

interface EmployeeDetailsDialogProps {
  employee: Employee;
  children: React.ReactNode;
}

export function EmployeeDetailsDialog({ employee, children }: EmployeeDetailsDialogProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [summary, setSummary] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const { toast } = useToast();

  const handleGenerateSummary = async () => {
    setIsLoading(true);
    setSummary('');
    const result = await getQualificationSummary(employee.id);
    setIsLoading(false);

    if (result.success && result.summary) {
      setSummary(result.summary);
      toast({
        title: 'Summary Generated',
        description: 'AI-powered qualification summary is ready.',
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle className="font-headline">{employee.nameEn}</DialogTitle>
          <DialogDescription>
            {employee.department} / {employee.jobTitle}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <p>
              <strong>Status:</strong> {employee.status}
            </p>
            <p>
              <strong>Nationality:</strong> {employee.nationality}
            </p>
            <p>
              <strong>Email:</strong> {employee.email || 'N/A'}
            </p>
            <p>
              <strong>Phone:</strong> {employee.phone || 'N/A'}
            </p>
          </div>
          
          <div className="mt-4 space-y-4">
            <Button onClick={handleGenerateSummary} disabled={isLoading}>
              {isLoading ? (
                <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" />
              )}
              {isLoading ? 'Generating...' : 'Summarize Qualifications (AI)'}
            </Button>

            {summary && (
              <Alert>
                <Sparkles className="h-4 w-4" />
                <AlertTitle className="font-headline">AI Summary</AlertTitle>
                <AlertDescription className="font-code text-sm">
                  {summary}
                </AlertDescription>
              </Alert>
            )}
          </div>
        </div>
        <DialogFooter>
          <Button variant="secondary" onClick={() => setIsOpen(false)}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
