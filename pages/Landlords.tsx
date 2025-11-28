import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { Landlord } from '../types';
import { Button } from '../components/Button';
import { Plus, Search, Trash2, Edit2, Building, Mail, Phone } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';

export const Landlords = () => {
  const { landlords, addLandlord, deleteLandlord, updateLandlord } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();

  const initialFormState: Partial<Landlord> = { name: '', email: '', phone: '', propertiesOwned: [] };
  const [formData, setFormData] = useState<Partial<Landlord>>(initialFormState);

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

  const filteredLandlords = landlords.filter(l => 
    l.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    l.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
        updateLandlord({ ...formData, id: editingId } as Landlord);
    } else {
        addLandlord({ ...formData, id: Date.now().toString() } as Landlord);
    }
    closeModal();
  };

  const handleEdit = (landlord: Landlord) => {
    setFormData(landlord);
    setEditingId(landlord.id);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Delete this landlord?')) deleteLandlord(id);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
            <h2 className="text-3xl font-bold text-slate-900">Landlords</h2>
            <p className="text-slate-500 text-sm mt-1">Manage property owners and contact info</p>
        </div>
        <Button onClick={() => { setEditingId(null); setFormData(initialFormState); setIsModalOpen(true); }}>
          <Plus className="w-4 h-4 mr-2" /> Add Landlord
        </Button>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search landlords..." 
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredLandlords.map((landlord) => (
          <div key={landlord.id} className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 hover:shadow-md transition-shadow flex flex-col">
            <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600">
                    <Building className="w-6 h-6" />
                </div>
                <div className="flex gap-2">
                    <button onClick={() => handleEdit(landlord)} className="text-slate-400 hover:text-indigo-600 p-1"><Edit2 className="w-4 h-4" /></button>
                    <button onClick={() => handleDelete(landlord.id)} className="text-slate-400 hover:text-red-600 p-1"><Trash2 className="w-4 h-4" /></button>
                </div>
            </div>
            
            <h3 className="text-lg font-bold text-slate-900">{landlord.name}</h3>
            
            <div className="mt-4 space-y-2 mb-6 flex-1">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Mail className="w-4 h-4 text-slate-400" /> {landlord.email}
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Phone className="w-4 h-4 text-slate-400" /> {landlord.phone}
                </div>
            </div>
            
            <div className="pt-4 border-t border-slate-100">
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Properties</div>
                <div className="flex flex-wrap gap-2">
                    {landlord.propertiesOwned.slice(0, 3).map((prop, idx) => (
                        <span key={idx} className="bg-slate-100 text-slate-600 px-2 py-1 rounded-md text-xs border border-slate-200">
                            {prop}
                        </span>
                    ))}
                    {landlord.propertiesOwned.length > 3 && (
                        <span className="bg-slate-100 text-slate-500 px-2 py-1 rounded-md text-xs border border-slate-200">+{landlord.propertiesOwned.length - 3}</span>
                    )}
                    {landlord.propertiesOwned.length === 0 && <span className="text-xs text-slate-400 italic">No properties listed</span>}
                </div>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-0 animate-in fade-in zoom-in-95">
             <div className="px-6 py-4 border-b border-slate-100 bg-slate-50">
                <h3 className="text-lg font-bold text-slate-900">{editingId ? 'Edit Landlord' : 'Add New Landlord'}</h3>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Name</label>
                    <input required type="text" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500" 
                           value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
                <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Email</label>
                    <input required type="email" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500" 
                           value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                </div>
                <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Phone</label>
                    <input required type="text" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500" 
                           value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                </div>
                <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Properties (comma separated)</label>
                    <input type="text" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500" 
                           value={formData.propertiesOwned?.join(', ')} 
                           onChange={e => setFormData({...formData, propertiesOwned: e.target.value.split(',').map(s => s.trim()).filter(Boolean)})} 
                           placeholder="e.g. Building A, Apartment 4B"
                           />
                </div>
                <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-slate-100">
                    <Button type="button" variant="secondary" onClick={closeModal}>Cancel</Button>
                    <Button type="submit">{editingId ? 'Update' : 'Create'}</Button>
                </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
