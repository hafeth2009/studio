'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useLocale } from '@/hooks/use-locale';
import { Printer } from 'lucide-react';
import Link from 'next/link';

// Mock data based on the image
const mainMeasurement = {
  id: '1',
  measurementNumber: '120202020',
  name: 'جرد',
  district: 'النزهة',
  receiptDate: '2020-11-01',
  duration: 1917,
  quantity: 201,
  description: 'المسمي', // Placeholder from image
};

const returnItems = [
  { id: '1', companyCode: '08121122', name: 'TERM KIT, RT, PM, 15KV, 50/16MM2,CU, I/D', unit: 'KIT', quantity: 3 },
  { id: '2', companyCode: '08121146', name: 'BOOT,RT ANG,HS,15KV,300-500/35MM2,AL', unit: 'KIT', quantity: 4 },
  { id: '3', companyCode: '08202017', name: 'BOLT,MACH,GS,20MM DIA,270MM LG,HEX (DELETED USE 08202015)', unit: 'EA', quantity: 2 },
  { id: '4', companyCode: '08301009', name: 'SWITCH,OHD,VERTICAL 33KV,3P', unit: 'EA', quantity: 1 },
  { id: '5', companyCode: '8101001', name: 'CNDCTR,BR,AL,2/0AWG,6AL,1ALWLD,67.44SQMM', unit: 'M', quantity: 32613 },
];

export default function CompanyReturnsPage() {
  const { t } = useLocale();

  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-center justify-between">
        <h1 className="font-headline text-2xl font-semibold">
          {t('company_returns_page.title')}
        </h1>
        <Button asChild variant="link">
            <Link href="/stock-movements">
                {t('company_returns_page.item_movements_link')}
            </Link>
        </Button>
      </header>

      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-3 items-center gap-4">
            <div className="flex items-center gap-2 rounded-md border p-2">
                <span className="whitespace-nowrap text-sm font-medium">{t('company_returns_page.measurements_count')}</span>
                <span className="font-bold">1</span>
            </div>
            <div className="col-span-2 flex items-center justify-end gap-2">
                 <Button variant="ghost" size="icon">
                    <Printer />
                    <span className="sr-only">{t('company_returns_page.print_button')}</span>
                </Button>
                <Input className="max-w-xs" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Table className="border">
        <TableHeader>
          <TableRow className="bg-muted/10">
            <TableHead className="w-[80px] text-center">{t('company_returns_page.quantity')}</TableHead>
            <TableHead className="w-[120px] text-center">{t('company_returns_page.duration')}</TableHead>
            <TableHead className="w-[150px]">{t('company_returns_page.receipt_date')}</TableHead>
            <TableHead>{t('company_returns_page.description')}</TableHead>
            <TableHead>{t('company_returns_page.district')}</TableHead>
            <TableHead>{t('company_returns_page.name')}</TableHead>
            <TableHead className="w-[150px]">{t('company_returns_page.measurement_number')}</TableHead>
            <TableHead className="w-[50px]">#</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
            <TableRow>
                <TableCell className="text-center">
                    <Badge variant="secondary" className="bg-green-100 text-green-800 text-base font-bold">{mainMeasurement.quantity}</Badge>
                </TableCell>
                <TableCell className="text-center">
                    <Badge variant="destructive" className="text-base font-bold">{mainMeasurement.duration}</Badge>
                </TableCell>
                <TableCell>{mainMeasurement.receiptDate}</TableCell>
                <TableCell>{mainMeasurement.description}</TableCell>
                <TableCell>{mainMeasurement.district}</TableCell>
                <TableCell>{mainMeasurement.name}</TableCell>
                <TableCell>
                    <Link href="#" className="font-medium text-primary hover:underline">
                        {mainMeasurement.measurementNumber}
                    </Link>
                </TableCell>
                <TableCell>1</TableCell>
            </TableRow>
        </TableBody>
      </Table>
      
      <div className="overflow-x-auto">
        <Table className="border">
            <TableHeader>
            <TableRow className="bg-muted/10">
                <TableHead className="w-[150px]"> </TableHead>
                <TableHead className="w-[150px]"> </TableHead>
                <TableHead className="w-[100px]">{t('company_returns_page.table_header_quantity')}</TableHead>
                <TableHead className="w-[100px]">{t('company_returns_page.table_header_unit')}</TableHead>
                <TableHead>{t('company_returns_page.table_header_item_name')}</TableHead>
                <TableHead className="w-[150px]">{t('company_returns_page.table_header_company_code')}</TableHead>
            </TableRow>
            </TableHeader>
            <TableBody>
            {returnItems.map((item) => (
                <TableRow key={item.id}>
                    <TableCell><Input readOnly /></TableCell>
                    <TableCell><Input readOnly /></TableCell>
                    <TableCell>{item.quantity}</TableCell>
                    <TableCell>{item.unit}</TableCell>
                    <TableCell>{item.name}</TableCell>
                    <TableCell>{item.companyCode}</TableCell>
                </TableRow>
            ))}
            </TableBody>
        </Table>
      </div>
    </div>
  );
}
