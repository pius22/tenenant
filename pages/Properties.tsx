import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { Property, PropertyStatus } from '../types';
import { Button } from '../components/Button';
import { Plus, Search, Trash2, Edit2, Home, MapPin } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';

export const Properties = () => {
  const { properties, landlords, addProperty, deleteProperty, updateProperty } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();

  const initialFormState: Partial<Property> = {
    name: '', address: '', landlordId: '', status: PropertyStatus.AVAILABLE, rentAmount: 0
  };
  const [formData, setFormData] = useState<Partial<Property>>(initialFormState);

  useEffect(() => {
    if (searchParams.get('action') === 'add') {
        setEditingId(null);
        setFormData(initialFormState);
        setIsModalOpen(true);
    }
  }, [searchParams]);

  const closeModal = () => {
    setIsModalOpen(false);
    setSearchParams({});
  };

  const filteredProperties = properties.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getLandlordName = (id: string) => landlords.find(l => l.id === id)?.name || 'Unknown';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
        updateProperty({ ...formData, id: editingId } as Property);
    } else {
        addProperty({ ...formData, id: Date.now().toString() } as Property);
    }
    closeModal();
  };

  const handleEdit = (property: Property) => {
    setFormData(property);
    setEditingId(property.id);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Delete this property?')) deleteProperty(id);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
            <h2 className="text-3xl font-bold text-slate-900">Properties</h2>
            <p className="text-slate-500 text-sm mt-1">Manage your real estate assets</p>
        </div>
        <Button onClick={() => { setEditingId(null); setFormData(initialFormState); setIsModalOpen(true); }}>
          <Plus className="w-4 h-4 mr-2" /> Add Property
        </Button>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search properties by name or address..." 
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProperties.map((prop) => (
          <div key={prop.id} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-shadow group">
            <div className="h-32 bg-slate-200 flex items-center justify-center relative">
                <Home className="w-12 h-12 text-slate-400" />
                <div className="absolute top-3 right-3">
                     <span className={`px-2 py-1 text-xs font-bold rounded-md shadow-sm 
                        ${prop.status === PropertyStatus.AVAILABLE ? 'bg-green-500 text-white' : 
                          prop.status === PropertyStatus.MAINTENANCE ? 'bg-amber-500 text-white' : 'bg-slate-800 text-white'}`}>
                        {prop.status}
                     </span>
                </div>
            </div>
            <div className="p-5">
                <h3 className="font-bold text-lg text-slate-900 mb-1">{prop.name}</h3>
                <div className="flex items-start gap-2 text-slate-500 text-sm mb-4">
                    <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>{prop.address}</span>
                </div>
                
                <div className="flex justify-between items-center text-sm pt-4 border-t border-slate-100">
                    <div>
                        <span className="text-slate-400 text-xs block uppercase">Landlord</span>
                        <span className="font-medium text-slate-700">{getLandlordName(prop.landlordId)}</span>
                    </div>
                    <div className="text-right">
                        <span className="text-slate-400 text-xs block uppercase">Rent</span>
                        <span className="font-bold text-indigo-600">${prop.rentAmount}</span>
                    </div>
                </div>

                <div className="mt-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button size="sm" variant="secondary" className="flex-1" onClick={() => handleEdit(prop)}>Edit</Button>
                    <Button size="sm" variant="outline" className="text-red-500 hover:text-red-700 hover:bg-red-50" onClick={() => handleDelete(prop.id)}>Delete</Button>
                </div>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-0 animate-in fade-in zoom-in-95">
            <div className="px-6 py-4 border-b border-slate-100 bg-slate-50">
                <h3 className="text-lg font-bold text-slate-900">{editingId ? 'Edit Property' : 'Add New Property'}</h3>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Property Name</label>
                    <input required type="text" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500" 
                           value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="e.g. Sunset Apts #101" />
                </div>
                <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Address</label>
                    <input required type="text" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500" 
                           value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} placeholder="123 Main St..." />
                </div>
                <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Landlord Owner</label>
                    <select className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                        value={formData.landlordId} onChange={e => setFormData({...formData, landlordId: e.target.value})}>
                        <option value="">Select Landlord</option>
                        {landlords.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
                    </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Status</label>
                        <select className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                            value={formData.status} onChange={e => setFormData({...formData, status: e.target.value as PropertyStatus})}>
                            <option value={PropertyStatus.AVAILABLE}>Available</option>
                            <option value={PropertyStatus.OCCUPIED}>Occupied</option>
                            <option value={PropertyStatus.MAINTENANCE}>Maintenance</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Rent Amount</label>
                        <input required type="number" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500" 
                           value={formData.rentAmount} onChange={e => setFormData({...formData, rentAmount: parseInt(e.target.value)})} />
                    </div>
                </div>
                <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-slate-100">
                    <Button type="button" variant="secondary" onClick={closeModal}>Cancel</Button>
                    <Button type="submit">{editingId ? 'Save Property' : 'Add Property'}</Button>
                </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
