import { Landlord, Payment, PaymentStatus, Property, PropertyStatus, SystemSettings, Tenant, TenantStatus, User } from './types';

export const MOCK_USER: User = {
  id: 'u1',
  name: 'Admin User',
  email: 'admin@instenants.com',
  role: 'admin',
  avatar: 'https://picsum.photos/200',
};

export const INITIAL_SETTINGS: SystemSettings = {
  currency: 'USD',
  emailNotifications: true,
  paymentReminders: true,
  lateFees: true,
  theme: 'light',
};

export const MOCK_PROPERTIES: Property[] = [
  {
    id: 'prop1',
    name: 'Sunset Apts - Unit 101',
    address: '123 Sunset Blvd, Los Angeles, CA',
    landlordId: 'l1',
    status: PropertyStatus.OCCUPIED,
    rentAmount: 1200,
  },
  {
    id: 'prop2',
    name: 'Sunset Apts - Unit 102',
    address: '123 Sunset Blvd, Los Angeles, CA',
    landlordId: 'l1',
    status: PropertyStatus.OCCUPIED,
    rentAmount: 1250,
  },
  {
    id: 'prop3',
    name: 'Tech Plaza - Suite 205',
    address: '404 Silicon Way, San Jose, CA',
    landlordId: 'l1',
    status: PropertyStatus.OCCUPIED,
    rentAmount: 1100,
  },
  {
    id: 'prop4',
    name: 'Bunker 1 - Alpha',
    address: 'Unknown Location',
    landlordId: 'l2',
    status: PropertyStatus.AVAILABLE,
    rentAmount: 800,
  }
];

export const MOCK_TENANTS: Tenant[] = [
  {
    id: 't1',
    name: 'John Doe',
    email: 'john@example.com',
    phone: '555-0101',
    propertyId: 'prop1',
    rentAmount: 1200,
    status: TenantStatus.ACTIVE,
    leaseStartDate: '2023-01-01',
    leaseEndDate: '2024-01-01',
  },
  {
    id: 't2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    phone: '555-0102',
    propertyId: 'prop2',
    rentAmount: 1250,
    status: TenantStatus.ACTIVE,
    leaseStartDate: '2023-02-15',
    leaseEndDate: '2024-02-15',
  },
  {
    id: 't3',
    name: 'Robert Brown',
    email: 'bob@example.com',
    phone: '555-0103',
    propertyId: 'prop3',
    rentAmount: 1100,
    status: TenantStatus.OVERDUE,
    leaseStartDate: '2023-05-01',
    leaseEndDate: '2024-05-01',
  },
];

export const MOCK_LANDLORDS: Landlord[] = [
  {
    id: 'l1',
    name: 'Sarah Connor',
    email: 'sarah@skynet.prop',
    phone: '555-9999',
    propertiesOwned: ['Sunset Apts', 'Tech Plaza'],
  },
  {
    id: 'l2',
    name: 'Kyle Reese',
    email: 'kyle@resistance.re',
    phone: '555-8888',
    propertiesOwned: ['Bunkers'],
  },
];

export const MOCK_PAYMENTS: Payment[] = [
  {
    id: 'p1',
    tenantId: 't1',
    tenantName: 'John Doe',
    amount: 1200,
    date: '2023-10-01',
    method: 'Bank Transfer',
    status: PaymentStatus.PAID,
  },
  {
    id: 'p2',
    tenantId: 't2',
    tenantName: 'Jane Smith',
    amount: 1250,
    date: '2023-10-02',
    method: 'Credit Card',
    status: PaymentStatus.PAID,
  },
  {
    id: 'p3',
    tenantId: 't3',
    tenantName: 'Robert Brown',
    amount: 1100,
    date: '2023-10-05',
    method: 'Cash',
    status: PaymentStatus.PENDING,
  },
  {
    id: 'p4',
    tenantId: 't1',
    tenantName: 'John Doe',
    amount: 1200,
    date: '2023-11-01',
    method: 'Bank Transfer',
    status: PaymentStatus.PAID,
  },
];
