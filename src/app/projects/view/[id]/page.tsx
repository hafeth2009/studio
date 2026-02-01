'use client';

import { useFirestore, useDoc, useMemoFirebase, deleteDocumentNonBlocking, WithId } from '@/firebase';
import { doc } from 'firebase/firestore';
import { useParams, useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useLocale } from '@/hooks/use-locale';
import {
  Home,
  LoaderCircle,
  FilePen,
  Trash2,
  Building,
  MapPin,
  Calendar,
  Hourglass,
  Tag,
  List,
  CheckCircle,
  Wrench,
} from 'lucide-react';
import Link from 'next/link';
import type { Measurement } from '@/app/projects/page';
import { ProgressCircle } from '@/components/ui/progress-circle';

function DetailItem({ label, value, icon }: { label: string; value?: string | number | null; icon: React.ElementType }) {
    const Icon = icon;
    if (!value && typeof value !== 'number') return null;
    return (
      <div className="flex items-start gap-4">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
            <Icon className="size-5" />
        </div>
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="font-semibold">{value}</p>
        </div>
      </div>
    );
  }

export default function ViewProjectPage() {
  const { t } = useLocale();
  const firestore = useFirestore();
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();
  const projectId = params.id as string;
  
  const projectDocRef = useMemoFirebase(
    () => (firestore && projectId ? doc(firestore, 'projects', projectId) : null),
    [firestore, projectId]
  );
  const { data: project, isLoading } = useDoc<Measurement>(projectDocRef);

  const handleDelete = async () => {
    if (!projectDocRef) return;
    if (window.confirm(t('projects_page.delete_confirm'))) {
      try {
        await deleteDocumentNonBlocking(projectDocRef);
        toast({
          title: t('projects_page.delete_toast.success_title'),
          description: t('projects_page.delete_toast.success_description'),
        });
        router.push('/projects');
      } catch (error) {
        // Error is handled globally
      }
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <LoaderCircle className="animate-spin" />
        <span className="ms-2">{t('projects_page.view_page.loading')}</span>
      </div>
    );
  }

  if (!project) {
    return (
        <div className="flex h-64 flex-col items-center justify-center gap-4">
            <p>{t('projects_page.view_page.not_found')}</p>
            <Button asChild>
                <Link href="/projects">{t('projects_page.view_page.back_to_projects')}</Link>
            </Button>
        </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <header>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/" className="flex items-center gap-2">
                  <Home className="size-4" />
                  {t('nav.main_screen')}
                </Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/projects">{t('nav.measurements')}</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{project.name}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </header>

      <Card>
        <CardHeader className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex-1 space-y-1">
                <CardTitle className="text-2xl font-bold text-primary">{project.name}</CardTitle>
                <CardDescription className="text-base">#{project.measurementNumber}</CardDescription>
            </div>
             <div className="flex w-full shrink-0 gap-2 sm:w-auto">
                <Button asChild>
                    <Link href={`/projects/edit/${project.id}`}>
                        <FilePen className="me-2"/>
                        {t('projects_page.view_page.edit_button')}
                    </Link>
                </Button>
                <Button variant="destructive" onClick={handleDelete}>
                    <Trash2 className="me-2"/>
                    {t('projects_page.view_page.delete_button')}
                </Button>
            </div>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-x-4 gap-y-8 pt-2 md:grid-cols-3 lg:grid-cols-4">
            <DetailItem label={t('projects_page.table.city')} value={project.city} icon={Building} />
            <DetailItem label={t('projects_page.table.district')} value={project.district} icon={MapPin} />
            <DetailItem label={t('projects_page.table.receipt_date')} value={project.receiptDate} icon={Calendar} />
            <DetailItem label={t('projects_page.table.duration')} value={`${project.duration} ${t('projects_page.view_page.days')}`} icon={Hourglass} />
            <DetailItem label={t('projects_page.table.measurement_type')} value={t(`projects_page.measurement_types.${project.type}` as any)} icon={Wrench} />
            <DetailItem label={t('projects_page.add_page.form.category')} value={project.category} icon={Tag} />
            <DetailItem label={t('projects_page.table.status')} value={project.status} icon={CheckCircle} />
            <DetailItem label={t('projects_page.table.items')} value={project.itemsCount} icon={List} />
        </CardContent>
      </Card>
      
       <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle>{t('projects_page.table.completion_percentage')}</CardTitle>
                </CardHeader>
                <CardContent className="flex items-center justify-center p-10">
                    <ProgressCircle percentage={project.completionPercentage} size={150} strokeWidth={12} variant="completion" />
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>{t('projects_page.table.materials_percentage')}</CardTitle>
                </CardHeader>
                <CardContent className="flex items-center justify-center p-10">
                    <ProgressCircle percentage={project.materialsPercentage} size={150} strokeWidth={12} variant="materials" />
                </CardContent>
            </Card>
       </div>
    </div>
  );
}
