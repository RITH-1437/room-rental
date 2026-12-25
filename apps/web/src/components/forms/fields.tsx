import type { InputHTMLAttributes, SelectHTMLAttributes } from 'react';

const controlClass =
  'mt-1.5 w-full rounded-lg border border-neutral-200 bg-white px-3.5 py-2.5 text-sm font-normal text-neutral-900 placeholder:text-neutral-400 transition-all duration-150 focus:border-neutral-900 focus:ring-4 focus:ring-neutral-900/10 focus:outline-none';

interface FieldProps {
  label: string;
  name: string;
}

export function TextField({
  label,
  required,
  ...props
}: FieldProps & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block text-xs font-medium text-neutral-600">
      {label}
      {!required && <span className="font-normal text-neutral-400"> (optional)</span>}
      <input required={required} className={controlClass} {...props} />
    </label>
  );
}

export function SelectField({
  label,
  ...props
}: FieldProps & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <label className="block text-xs font-medium text-neutral-600">
      {label}
      <select className={controlClass} {...props} />
    </label>
  );
}
