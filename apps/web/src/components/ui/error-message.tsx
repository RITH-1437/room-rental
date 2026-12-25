import type { ReactNode } from 'react';
import { AlertCircleIcon } from '@/components/ui/icons';

export function ErrorMessage({ children }: { children: ReactNode }) {
  return (
    <div
      role="alert"
      className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-700"
    >
      <AlertCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
      <span>{children}</span>
    </div>
  );
}
