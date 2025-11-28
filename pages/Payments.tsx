import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { Payment, PaymentStatus } from '../types';
import { Button } from '../components/Button';
import { Plus, Search, CheckCircle, XCircle, Clock, CreditCard, DollarSign } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';

export const Payments = () => {
  const { payments, tenants, addPayment } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  
  const initialFormState: Partial<Payment> = {
    tenantId: '', amount: 0, date: new Date().toISOString().split('T')[0], method: 'Bank Transfer', status: PaymentStatus.PAID
  };
  const [formData, setFormData] = useState<Partial<Payment>>(initialFormState);

  useEffect(() => {
    if (searchParams.get('action') === 'add') {
        setFormData(initialFormState);
        setIsModalOpen(true);
    }
  }, [searchParams]);

  const closeModal = () => {
      setIsModalOpen(false);
      setSearchParams({});
  };

  const filteredPayments = payments.filter(p => 
    p.tenantName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const tenant = tenants.find(t => t.id === formData.tenantId);
    if (!tenant) return;

    addPayment({
        ...formData,
        id: Date.now().toString(),
        tenantName: tenant.name,
        amount: Number(formData.amount)
    } as Payment);
    
    closeModal();
  };

  const StatusBadge = ({ status }: { status: PaymentStatus }) => {
    const styles = {
        [PaymentStatus.PAID]: 'bg-green-100 text-green-700 border-green-200',
        [PaymentStatus.PENDING]: 'bg-amber-100 text-amber-700 border-amber-200',
        [PaymentStatus.OVERDUE]: 'bg-red-100 text-red-700 border-red-200',
    };
    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[status]}`}>
            {status}
        </span>
    );
  };

  const MethodIcon = ({ method }: { method: string }) => {
      if (method.includes('Card')) return <CreditCard className="w-4 h-4" />;
      return <DollarSign className="w-4 h-4" />;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
            <h2 className="text-3xl font-bold text-slate-900">Payments</h2>
            <p className="text-slate-500 text-sm mt-1">Track rent collection and financial history</p>
        </div>
        <Button onClick={() => { setFormData(initialFormState); setIsModalOpen(true); }}>
          <Plus className="w-4 h-4 mr-2" /> Record Payment
        </Button>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search by tenant name..." 
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Tenant</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Date</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Amount</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Method</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPayments.map((payment) => (
                <tr key={payment.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-900">{payment.tenantName}</td>
                   <td className="px-6 py-4 text-slate-600">{new Date(payment.date).toLocaleDateString()}</td>
                  <td className="px-6 py-4 font-mono text-slate-700 font-medium">${payment.amount.toFixed(2)}</td>
                 
                  <td className="px-6 py-4 text-slate-600">
                    <div className="flex items-center gap-2">
                        <MethodIcon method={payment.method} />
                        <span className="text-sm">{payment.method}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={payment.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-0 animate-in fade-in zoom-in-95">
            <div className="px-6 py-4 border-b border-slate-100 bg-slate-50">
                <h3 className="text-lg font-bold text-slate-900">Record Payment</h3>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Tenant</label>
                    <select required className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                        value={formData.tenantId} onChange={e => setFormData({...formData, tenantId: e.target.value})}>
                        <option value="">Select Tenant</option>
                        {tenants.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                    </select>
                </div>
                <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Amount ($)</label>
                    <input required type="number" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500" 
                           value={formData.amount} onChange={e => setFormData({...formData, amount: parseFloat(e.target.value)})} />
                </div>
                <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Date</label>
                    <input required type="date" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500" 
                           value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
                </div>
                <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Method</label>
                    <select className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                        value={formData.method} onChange={e => setFormData({...formData, method: e.target.value as any})}>
                        <option>Bank Transfer</option>
                        <option>Cash</option>
                        <option>Credit Card</option>
                        <option>Check</option>
                    </select>
                </div>
                <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Status</label>
                    <select className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                        value={formData.status} onChange={e => setFormData({...formData, status: e.target.value as PaymentStatus})}>
                        <option value={PaymentStatus.PAID}>Paid</option>
                        <option value={PaymentStatus.PENDING}>Pending</option>
                        <option value={PaymentStatus.OVERDUE}>Overdue</option>
                    </select>
                </div>
                <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-slate-100">
                    <Button type="button" variant="secondary" onClick={closeModal}>Cancel</Button>
                    <Button type="submit">Record Payment</Button>
                </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
