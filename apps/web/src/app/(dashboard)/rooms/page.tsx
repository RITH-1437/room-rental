import type { Metadata } from 'next';
import { RoomsTable } from './rooms-table';

export const metadata: Metadata = { title: 'Rooms' };

export default function RoomsPage() {
  return <RoomsTable />;
}
