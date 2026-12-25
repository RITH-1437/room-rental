import type { HTMLAttributes } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
}

export function Card({ interactive = false, className = '', ...props }: CardProps) {
  return (
    <div
      className={`rounded-xl border border-neutral-200/85 bg-white p-5 shadow-[var(--shadow-subtle)] ${
        interactive ? 'card-interactive' : ''
      } ${className}`}
      {...props}
    />
  );
}
