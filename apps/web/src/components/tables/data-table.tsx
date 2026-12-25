import type { Column } from '@/types';

interface DataTableProps<T extends { id: number }> {
  columns: Column<T>[];
  rows: T[];
  emptyMessage: string;
}

export function DataTable<T extends { id: number }>({
  columns,
  rows,
  emptyMessage,
}: DataTableProps<T>) {
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-slate-200 text-slate-600">
          <tr>
            {columns.map(({ key, header }) => (
              <th key={key} scope="col" className="px-4 py-3 font-medium">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-4 py-8 text-center text-slate-600">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr key={row.id} className="border-b border-slate-100 last:border-0">
                {columns.map(({ key, render }) => (
                  <td key={key} className="px-4 py-3">
                    {render ? render(row) : String(row[key] ?? '–')}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
