import { PageHeader } from '@/components/layout/page-header';
import { Card } from '@/components/ui/card';

// Values come from GET /reports/dashboard once it is implemented.
const kpis = [
  'Total rooms',
  'Occupied rooms',
  'Active leases',
  'Outstanding',
  'Collected this month',
  'Expenses this month',
];

export default function DashboardPage() {
  return (
    <>
      <PageHeader title="Overview" />
      <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {kpis.map((label) => (
          <Card key={label}>
            <dt className="text-sm text-slate-600">{label}</dt>
            <dd className="mt-1 text-2xl font-semibold">–</dd>
          </Card>
        ))}
      </dl>
    </>
  );
}
