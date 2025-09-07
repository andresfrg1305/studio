"use client";

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { ChevronDown, FileDown } from 'lucide-react';

type AssignmentData = {
  id: string;
  userName: string;
  userHouse: string;
  vehiclePlate: string;
  spotNumber: string;
  startDate: Date;
  endDate: Date;
  paymentStatus: 'paid' | 'unpaid';
  status: 'active' | 'expired' | 'cancelled';
};

interface ParkingClientProps {
  data: AssignmentData[];
}

export function ParkingClient({ data }: ParkingClientProps) {
  const [filter, setFilter] = useState('');
  const [visibleColumns, setVisibleColumns] = useState({
    userHouse: true,
    userName: true,
    vehiclePlate: true,
    spotNumber: true,
    startDate: true,
    endDate: true,
    paymentStatus: true,
  });

  const filteredData = data.filter(item =>
    item.userName.toLowerCase().includes(filter.toLowerCase()) ||
    item.userHouse.toLowerCase().includes(filter.toLowerCase()) ||
    item.vehiclePlate.toLowerCase().includes(filter.toLowerCase()) ||
    item.spotNumber.toLowerCase().includes(filter.toLowerCase())
  );

  const paymentStatusVariant = {
    paid: 'default',
    unpaid: 'destructive',
  } as const;


  return (
    <div className="bg-card p-4 rounded-lg shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
            <Input
            placeholder="Buscar por nombre, casa, placa..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="max-w-sm"
            />
            <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" className="ml-auto">
                Columnas <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                {Object.keys(visibleColumns).map((key) => (
                <DropdownMenuCheckboxItem
                    key={key}
                    className="capitalize"
                    checked={visibleColumns[key as keyof typeof visibleColumns]}
                    onCheckedChange={(value) =>
                    setVisibleColumns(prev => ({ ...prev, [key]: !!value }))
                    }
                >
                    {key.replace(/([A-Z])/g, ' $1')}
                </DropdownMenuCheckboxItem>
                ))}
            </DropdownMenuContent>
            </DropdownMenu>
        </div>
        <div className="flex gap-2">
            <Button variant="outline"><FileDown className="mr-2 h-4 w-4" /> Exportar PDF</Button>
            <Button variant="outline"><FileDown className="mr-2 h-4 w-4" /> Exportar Excel</Button>
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90">Asignar Parqueadero</Button>
        </div>
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              {visibleColumns.userHouse && <TableHead>Casa</TableHead>}
              {visibleColumns.userName && <TableHead>Residente</TableHead>}
              {visibleColumns.vehiclePlate && <TableHead>Placa</TableHead>}
              {visibleColumns.spotNumber && <TableHead>Parqueadero</TableHead>}
              {visibleColumns.startDate && <TableHead>Inicio</TableHead>}
              {visibleColumns.endDate && <TableHead>Fin</TableHead>}
              {visibleColumns.paymentStatus && <TableHead>Estado Pago</TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredData.length > 0 ? (
              filteredData.map((item) => (
                <TableRow key={item.id}>
                  {visibleColumns.userHouse && <TableCell>{item.userHouse}</TableCell>}
                  {visibleColumns.userName && <TableCell className="font-medium">{item.userName}</TableCell>}
                  {visibleColumns.vehiclePlate && <TableCell>{item.vehiclePlate}</TableCell>}
                  {visibleColumns.spotNumber && <TableCell>{item.spotNumber}</TableCell>}
                  {visibleColumns.startDate && <TableCell>{item.startDate.toLocaleDateString()}</TableCell>}
                  {visibleColumns.endDate && <TableCell>{item.endDate.toLocaleDateString()}</TableCell>}
                  {visibleColumns.paymentStatus && (
                    <TableCell>
                      <Badge variant={paymentStatusVariant[item.paymentStatus]}>
                        {item.paymentStatus === 'paid' ? 'Pagado' : 'Pendiente'}
                      </Badge>
                    </TableCell>
                  )}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={Object.values(visibleColumns).filter(Boolean).length} className="h-24 text-center">
                  No se encontraron resultados.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
