import type { ReactNode } from 'react';

export * from '@room-rental/shared';

export interface NavItem {
  href: string;
  label: string;
}

export interface Column<T> {
  key: keyof T & string;
  header: string;
  render?: (row: T) => ReactNode;
}
