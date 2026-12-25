import type { HTMLAttributes } from 'react';

export type BadgeVariant = 'neutral' | 'accent' | 'success' | 'warning' | 'danger';

const textStyles: Record<BadgeVariant, string> = {
  neutral: 'text-neutral-600 bg-neutral-100',
  accent: 'text-blue-700 bg-blue-50',
  success: 'text-emerald-700 bg-emerald-50',
  warning: 'text-amber-700 bg-amber-50',
  danger: 'text-red-700 bg-red-50',
};

const dotStyles: Record<BadgeVariant, string> = {
  neutral: 'bg-neutral-400',
  accent: 'bg-blue-600',
  success: 'bg-emerald-600',
  warning: 'bg-amber-500',
  danger: 'bg-red-600',
};

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  dot?: boolean;
}

export function Badge({
  variant = 'neutral',
  dot = false,
  className = '',
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-medium ${textStyles[variant]} ${className}`}
      {...props}
    >
      {dot && <span className={`h-1.5 w-1.5 rounded-full ${dotStyles[variant]}`} />}
      {children}
    </span>
  );
}

const statusMap: Record<string, BadgeVariant> = {
  available: 'success',
  active: 'success',
  paid: 'success',
  occupied: 'accent',
  issued: 'accent',
  water: 'accent',
  pending: 'warning',
  maintenance: 'warning',
  partial: 'warning',
  partially_paid: 'warning',
  electricity: 'warning',
  draft: 'neutral',
  ended: 'neutral',
  cash: 'neutral',
  bank_transfer: 'neutral',
  card: 'neutral',
  e_wallet: 'neutral',
  terminated: 'danger',
  overdue: 'danger',
  cancelled: 'danger',
  void: 'danger',
};

const labelOverrides: Record<string, string> = {
  e_wallet: 'E-Wallet',
};

export function StatusBadge({ status, dot = true }: { status: string; dot?: boolean }) {
  const normalized = status.toLowerCase();
  const variant = statusMap[normalized] ?? 'neutral';
  const label =
    labelOverrides[normalized] ??
    normalized
      .split('_')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');

  return (
    <Badge variant={variant} dot={dot}>
      {label}
    </Badge>
  );
}
