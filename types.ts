export enum PaymentStatus {
  PENDING = 'Pending',
  PAID = 'Paid',
  OVERDUE = 'Overdue',
}

export enum TenantStatus {
  ACTIVE = 'Active',
  INACTIVE = 'Inactive',
  EVICTED = 'Evicted',
  OVERDUE = 'Overdue',
}

export enum PropertyStatus {
  AVAILABLE = 'Available',
  OCCUPIED = 'Occupied',
  MAINTENANCE = 'Maintenance',
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  avatar?: string;
}

export interface Property {
  id: string;
  name: string;
  address: string;
  landlordId: string;
  status: PropertyStatus;
  rentAmount: number;
}

export interface Tenant {
  id: string;
  name: string;
  email: string;
  phone: string;
  propertyId: string; // Linked to Property
  rentAmount: number;
  status: TenantStatus;
  leaseStartDate: string;
  leaseEndDate: string;
}

export interface Landlord {
  id: string;
  name: string;
  email: string;
  phone: string;
  propertiesOwned: string[]; // IDs or Names
}

export interface Payment {
  id: string;
  tenantId: string;
  tenantName: string; 
  amount: number;
  date: string;
  method: 'Bank Transfer' | 'Cash' | 'Credit Card' | 'Check';
  status: PaymentStatus;
}

export interface SystemSettings {
  currency: string;
  emailNotifications: boolean;
  paymentReminders: boolean;
  lateFees: boolean;
  theme: 'light' | 'dark';
}
