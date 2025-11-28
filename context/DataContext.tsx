import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Tenant, Landlord, Payment, SystemSettings, Property } from '../types';
import { MOCK_LANDLORDS, MOCK_PAYMENTS, MOCK_TENANTS, INITIAL_SETTINGS, MOCK_PROPERTIES } from '../constants';

interface DataContextType {
  tenants: Tenant[];
  landlords: Landlord[];
  payments: Payment[];
  properties: Property[];
  settings: SystemSettings;
  addTenant: (tenant: Tenant) => void;
  updateTenant: (tenant: Tenant) => void;
  deleteTenant: (id: string) => void;
  addLandlord: (landlord: Landlord) => void;
  updateLandlord: (landlord: Landlord) => void;
  deleteLandlord: (id: string) => void;
  addPayment: (payment: Payment) => void;
  addProperty: (property: Property) => void;
  updateProperty: (property: Property) => void;
  deleteProperty: (id: string) => void;
  updateSettings: (settings: Partial<SystemSettings>) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider = ({ children }: { children?: ReactNode }) => {
  const [tenants, setTenants] = useState<Tenant[]>(MOCK_TENANTS);
  const [landlords, setLandlords] = useState<Landlord[]>(MOCK_LANDLORDS);
  const [payments, setPayments] = useState<Payment[]>(MOCK_PAYMENTS);
  const [properties, setProperties] = useState<Property[]>(MOCK_PROPERTIES);
  const [settings, setSettings] = useState<SystemSettings>(INITIAL_SETTINGS);

  const addTenant = (tenant: Tenant) => setTenants([...tenants, tenant]);
  const updateTenant = (tenant: Tenant) => setTenants(tenants.map(t => t.id === tenant.id ? tenant : t));
  const deleteTenant = (id: string) => setTenants(tenants.filter(t => t.id !== id));

  const addLandlord = (landlord: Landlord) => setLandlords([...landlords, landlord]);
  const updateLandlord = (landlord: Landlord) => setLandlords(landlords.map(l => l.id === landlord.id ? landlord : l));
  const deleteLandlord = (id: string) => setLandlords(landlords.filter(l => l.id !== id));

  const addPayment = (payment: Payment) => setPayments([payment, ...payments]);
  
  const addProperty = (property: Property) => setProperties([...properties, property]);
  const updateProperty = (property: Property) => setProperties(properties.map(p => p.id === property.id ? property : p));
  const deleteProperty = (id: string) => setProperties(properties.filter(p => p.id !== id));

  const updateSettings = (newSettings: Partial<SystemSettings>) => setSettings({ ...settings, ...newSettings });

  return (
    <DataContext.Provider value={{
      tenants, landlords, payments, properties, settings,
      addTenant, updateTenant, deleteTenant,
      addLandlord, updateLandlord, deleteLandlord,
      addPayment,
      addProperty, updateProperty, deleteProperty,
      updateSettings
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used within DataProvider');
  return context;
};
