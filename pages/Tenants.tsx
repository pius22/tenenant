import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { Tenant, TenantStatus } from '../types';
import { Button } from '../components/Button';
import { Plus, Search, Trash2, Edit2, User, Filter, ArrowUpDown, MoreHorizontal } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';

export const Tenants = () => {
  const { tenants, properties, addTenant, deleteTenant, updateTenant } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();

  // Initial Form State
  const initialFormState: Partial<Tenant> = {
    name: '', email: '', phone: '', propertyId: '', rentAmount: 0, status: TenantStatus.ACTIVE, leaseStartDate: '', leaseEndDate: ''
  };
  const [formData, setFormData] = useState<Partial<Tenant>>(initialFormState);

  // Handle URL Actions (Add via Sidebar)
  useEffect(() => {
    if (searchParams.get('action') === 'add') {
        setEditingId(null);
        setFormData(initialFormState);
        setIsModalOpen(true);
    }
  }, [searchParams]);

  const closeModal = () => {
    setIsModalOpen(false);
    setSearchParams({}); // Clear query params
  };

  const filteredTenants = tenants.filter(t => {
    const matchesSearch = t.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          t.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = statusFilter === 'All' || t.status === statusFilter;
    return matchesSearch && matchesFilter;
  });

  const getPropertyName = (id: string) => properties.find(p => p.id === id)?.name || 'Unassigned';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
        updateTenant({ ...formData, id: editingId } as Tenant);
    } else {
        addTenant({ ...formData, id: Date.now().toString() } as Tenant);
    }
    closeModal();
  };

  const handleEdit = (tenant: Tenant) => {
    setFormData(tenant);
    setEditingId(tenant.id);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this tenant?')) {
        deleteTenant(id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
            <h2 className="text-3xl font-bold text-slate-900">Tenants</h2>
            <p className="text-slate-500 text-sm mt-1">Manage your tenants and lease agreements</p>
        </div>
        <Button onClick={() => { setEditingId(null); setFormData(initialFormState); setIsModalOpen(true); }}>
          <Plus className="w-4 h-4 mr-2" /> Add Tenant
        </Button>
      </div>

      {/* Filters and Search Bar */}
      <div className="flex flex-col md:flex-row gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search by name, email..." 
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>
        <div className="flex gap-2">
            <select 
                className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-white text-slate-600"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
            >
                <option value="All">All Status</option>
                <option value={TenantStatus.ACTIVE}>Active</option>
                <option value={TenantStatus.INACTIVE}>Inactive</option>
                <option value={TenantStatus.OVERDUE}>Overdue</option>
            </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Tenant Details</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Property & Rent</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Lease Term</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredTenants.map((tenant) => (
                <tr key={tenant.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center text-indigo-600 border border-indigo-50">
                        <User className="w-5 h-5" />
                      </div>
                      <div>
                          <div className="font-semibold text-slate-900">{tenant.name}</div>
                          <div className="text-xs text-slate-500">{tenant.email}</div>
                          <div className="text-xs text-slate-500">{tenant.phone}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-slate-900">{getPropertyName(tenant.propertyId)}</div>
                    <div className="text-xs text-slate-500">Rent: ${tenant.rentAmount}/mo</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-slate-600">{new Date(tenant.leaseStartDate).toLocaleDateString()}</div>
                    <div className="text-xs text-slate-400">to {new Date(tenant.leaseEndDate).toLocaleDateString()}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border
                      ${tenant.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 
                        tenant.status === 'Inactive' ? 'bg-slate-100 text-slate-600 border-slate-200' : 
                        'bg-rose-50 text-rose-700 border-rose-200'}`}>
                      {tenant.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => handleEdit(tenant)} className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(tenant.id)} className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredTenants.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                    <div className="flex flex-col items-center justify-center">
                        <div className="bg-slate-100 p-4 rounded-full mb-3">
                            <User className="w-8 h-8 text-slate-400" />
                        </div>
                        <p className="font-medium">No tenants found</p>
                        <p className="text-sm mt-1">Try adjusting your search or filters</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 text-xs text-slate-500 flex justify-between items-center">
            <span>Showing {filteredTenants.length} tenants</span>
            <div className="flex gap-2">
                <button className="px-3 py-1 border border-slate-300 rounded bg-white hover:bg-slate-50 disabled:opacity-50" disabled>Previous</button>
                <button className="px-3 py-1 border border-slate-300 rounded bg-white hover:bg-slate-50 disabled:opacity-50" disabled>Next</button>
            </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-0 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
                <h3 className="text-lg font-bold text-slate-900">{editingId ? 'Edit Tenant' : 'Add New Tenant'}</h3>
                <button onClick={closeModal} className="text-slate-400 hover:text-slate-600"><Trash2 className="w-5 h-5 rotate-45" /></button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                        <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Full Name</label>
                        <input required type="text" className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none" 
                            value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="e.g. John Doe" />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Email</label>
                        <input required type="email" className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none" 
                            value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} placeholder="john@example.com" />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Phone</label>
                        <input required type="text" className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none" 
                            value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} placeholder="(555) 000-0000" />
                    </div>
                    <div className="col-span-2">
                        <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Property Unit</label>
                        <select className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                             value={formData.propertyId} onChange={e => setFormData({...formData, propertyId: e.target.value})}>
                             <option value="">Select Property</option>
                             {properties.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                        </select>
                    </div>
                     <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Rent Amount ($)</label>
                        <input required type="number" className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none" 
                            value={formData.rentAmount} onChange={e => setFormData({...formData, rentAmount: parseInt(e.target.value)})} />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Status</label>
                        <select className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                            value={formData.status} onChange={e => setFormData({...formData, status: e.target.value as TenantStatus})}>
                            <option value={TenantStatus.ACTIVE}>Active</option>
                            <option value={TenantStatus.INACTIVE}>Inactive</option>
                            <option value={TenantStatus.EVICTED}>Evicted</option>
                            <option value={TenantStatus.OVERDUE}>Overdue</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Lease Start</label>
                        <input required type="date" className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none" 
                            value={formData.leaseStartDate} onChange={e => setFormData({...formData, leaseStartDate: e.target.value})} />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Lease End</label>
                        <input required type="date" className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none" 
                            value={formData.leaseEndDate} onChange={e => setFormData({...formData, leaseEndDate: e.target.value})} />
                    </div>
                </div>
                
                <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-slate-100">
                    <Button type="button" variant="secondary" onClick={closeModal}>Cancel</Button>
                    <Button type="submit" className="w-32">{editingId ? 'Save Changes' : 'Add Tenant'}</Button>
                </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
