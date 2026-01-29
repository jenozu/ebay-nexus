"use client"
import { ColumnDef, flexRender, getCoreRowModel, useReactTable } from '@tanstack/react-table';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ShipOrderDialog } from '@/components/ship-order-dialog';

type Order = {
  orderId: string;
  buyer: { username: string };
  totalFeeBasisAmount: { value: string; currency: string };
  orderFulfillmentStatus: string;
  creationDate: string;
};

const columns: ColumnDef<Order>[] = [
  {
    accessorKey: 'orderId',
    header: 'Order ID',
    cell: ({ row }) => (
      <span className="font-mono text-sm">{row.getValue('orderId')}</span>
    ),
  },
  {
    accessorKey: 'buyer.username',
    header: 'Buyer',
  },
  {
    accessorKey: 'totalFeeBasisAmount.value',
    header: 'Total',
    cell: ({ row }) => {
      const order = row.original;
      return `$${order.totalFeeBasisAmount.value}`;
    },
  },
  {
    accessorKey: 'orderFulfillmentStatus',
    header: 'Status',
    cell: ({ row }) => (
      <Badge variant="secondary">
        {row.getValue('orderFulfillmentStatus')}
      </Badge>
    ),
  },
  {
    id: 'actions',
    cell: ({ row }) => <ShipOrderDialog order={row.original} />,
  },
];

export function OrdersTable({ orders }: { orders: Order[] }) {
  const table = useReactTable({
    data: orders,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="rounded-md border bg-white">
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead key={header.id}>
                  {flexRender(header.column.columnDef.header, header.getContext())}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center">
                No pending orders
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
