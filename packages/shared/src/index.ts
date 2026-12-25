// Enum values must match the MySQL ENUM columns (database/schema.sql plus later migrations).

export enum Role {
  OWNER = 'OWNER',
  MANAGER = 'MANAGER',
  STAFF = 'STAFF',
}

export enum RoomStatus {
  AVAILABLE = 'AVAILABLE',
  OCCUPIED = 'OCCUPIED',
  MAINTENANCE = 'MAINTENANCE',
}

export enum LeaseStatus {
  DRAFT = 'DRAFT',
  ACTIVE = 'ACTIVE',
  ENDED = 'ENDED',
  TERMINATED = 'TERMINATED',
}

export enum MeterType {
  ELECTRICITY = 'ELECTRICITY',
  WATER = 'WATER',
}

export enum InvoiceStatus {
  DRAFT = 'DRAFT',
  ISSUED = 'ISSUED',
  PARTIALLY_PAID = 'PARTIALLY_PAID',
  PAID = 'PAID',
  OVERDUE = 'OVERDUE',
  VOID = 'VOID',
}

export enum PaymentMethod {
  CASH = 'CASH',
  BANK_TRANSFER = 'BANK_TRANSFER',
  CARD = 'CARD',
  E_WALLET = 'E_WALLET',
}

/** MySQL DECIMAL, sent as a string so no precision is lost. */
export type Decimal = string;
/** Calendar date, YYYY-MM-DD. */
export type DateString = string;
/** ISO 8601 timestamp. */
export type DateTimeString = string;

export interface User {
  id: number;
  email: string;
  fullName: string;
  role: Role;
  isActive: boolean;
}

export interface Property {
  id: number;
  ownerId: number;
  name: string;
  address: string;
}

/** Body for creating or replacing a property. The signed-in owner becomes its owner. */
export type PropertyInput = Omit<Property, 'id' | 'ownerId'>;

export interface Room {
  id: number;
  propertyId: number;
  propertyName: string;
  roomNumber: string;
  monthlyRent: Decimal;
  status: RoomStatus;
}

/** Body for creating or replacing a room. */
export type RoomInput = Omit<Room, 'id' | 'propertyName'>;

export interface Tenant {
  id: number;
  fullName: string;
  phone: string;
  email: string | null;
  idNumber: string | null;
}

/** Body for creating or replacing a tenant. */
export type TenantInput = Omit<Tenant, 'id'>;

export interface Lease {
  id: number;
  roomId: number;
  roomNumber: string;
  tenantId: number;
  tenantName: string;
  startDate: DateString;
  endDate: DateString | null;
  monthlyRent: Decimal;
  depositAmount: Decimal;
  status: LeaseStatus;
}

export interface Meter {
  id: number;
  roomId: number;
  roomNumber: string;
  type: MeterType;
  serialNumber: string | null;
  unitPrice: Decimal;
}

export interface MeterReading {
  id: number;
  meterId: number;
  readingDate: DateString;
  value: Decimal;
}

export interface Invoice {
  id: number;
  leaseId: number;
  invoiceNumber: string;
  periodStart: DateString;
  periodEnd: DateString;
  dueDate: DateString;
  totalAmount: Decimal;
  status: InvoiceStatus;
}

export interface InvoiceItem {
  id: number;
  invoiceId: number;
  description: string;
  quantity: Decimal;
  unitPrice: Decimal;
  amount: Decimal;
}

export interface Payment {
  id: number;
  invoiceId: number;
  invoiceNumber: string;
  amount: Decimal;
  method: PaymentMethod;
  reference: string | null;
  paidAt: DateTimeString;
}

export interface Expense {
  id: number;
  propertyId: number;
  category: string;
  description: string | null;
  amount: Decimal;
  expenseDate: DateString;
}

export interface DashboardSummary {
  totalRooms: number;
  occupiedRooms: number;
  activeLeases: number;
  outstandingAmount: Decimal;
  collectedThisMonth: Decimal;
  expensesThisMonth: Decimal;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface JwtPayload {
  /** User id, as a string per the JWT spec. */
  sub: string;
  email: string;
  role: Role;
}

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

/** Envelope for every successful API response. */
export interface ApiResponse<T> {
  data: T;
}

/** Body of every failed API response. */
export interface ApiErrorBody {
  statusCode: number;
  message: string | string[];
  path: string;
  timestamp: DateTimeString;
}
