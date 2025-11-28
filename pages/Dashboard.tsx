import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { 
  Users, 
  Building2, 
  DollarSign, 
  TrendingUp, 
  AlertTriangle,
  Sparkles,
  Home,
  ArrowUpRight
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { generateDashboardInsights } from '../services/geminiService';
import { Button } from '../components/Button';

export const Dashboard = () => {
  const { tenants, landlords, payments, properties } = useData();
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [isLoadingAi, setIsLoadingAi] = useState(false);

  const totalRevenue = payments.reduce((acc, curr) => acc + curr.amount, 0);
  const activeTenants = tenants.filter(t => t.status === 'Active').length;
  const overduePayments = payments.filter(p => p.status === 'Overdue' || p.status === 'Pending').length;
  const occupiedProperties = properties.filter(p => p.status === 'Occupied').length;
  const occupancyRate = properties.length > 0 ? Math.round((occupiedProperties / properties.length) * 100) : 0;

  // Chart Data Preparation
  const revenueData = payments.reduce((acc: any[], curr) => {
    const month = new Date(curr.date).toLocaleString('default', { month: 'short' });
    const existing = acc.find(i => i.name === month);
    if (existing) {
      existing.amount += curr.amount;
    } else {
      acc.push({ name: month, amount: curr.amount });
    }
    return acc;
  }, []).slice(-6);

  const tenantGrowthData = [
    { name: 'Jan', tenants: 10 },
    { name: 'Feb', tenants: 12 },
    { name: 'Mar', tenants: 11 },
    { name: 'Apr', tenants: 15 },
    { name: 'May', tenants: activeTenants },
  ];

  const handleGenerateInsights = async () => {
    setIsLoadingAi(true);
    const insight = await generateDashboardInsights(tenants, payments);
    setAiInsight(insight);
    setIsLoadingAi(false);
  };

  const StatCard = ({ title, value, icon: Icon, color, subtext, trend }: any) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 transition-all hover:shadow-md">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="text-2xl font-bold text-slate-900 mt-2">{value}</h3>
        </div>
        <div className={`p-3 rounded-xl ${color} bg-opacity-10`}>
          <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
        </div>
      </div>
      <div className="mt-4 flex items-center text-xs">
         {trend && <span className="text-emerald-600 font-medium flex items-center mr-2"><ArrowUpRight className="w-3 h-3 mr-1"/> {trend}</span>}
         <span className="text-slate-400">{subtext}</span>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
           <h2 className="text-3xl font-bold text-slate-900">Dashboard</h2>
           <p className="text-slate-500 mt-1">Welcome back, here's what's happening today.</p>
        </div>
        <Button onClick={handleGenerateInsights} disabled={isLoadingAi} className="flex items-center gap-2 shadow-sm">
            <Sparkles className="w-4 h-4" />
            {isLoadingAi ? 'Analyzing Data...' : 'Generate AI Insights'}
        </Button>
      </div>

      {aiInsight && (
        <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-100 p-6 rounded-xl animate-in fade-in slide-in-from-top-4 shadow-sm">
            <div className="flex items-start gap-3">
                <div className="p-2 bg-indigo-100 rounded-lg">
                   <Sparkles className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                    <h4 className="font-bold text-indigo-900">AI Analysis & Recommendations</h4>
                    <div className="mt-2 text-indigo-800 text-sm whitespace-pre-line leading-relaxed">
                        {aiInsight}
                    </div>
                </div>
            </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Properties" 
          value={properties.length} 
          icon={Home} 
          color="bg-indigo-500"
          subtext={`${occupancyRate}% Occupancy Rate`}
          trend="+2.5%"
        />
        <StatCard 
          title="Total Tenants" 
          value={tenants.length} 
          icon={Users} 
          color="bg-blue-500" 
          subtext={`${activeTenants} Active Leases`}
          trend="+12%"
        />
        <StatCard 
          title="Total Revenue" 
          value={`$${totalRevenue.toLocaleString()}`} 
          icon={DollarSign} 
          color="bg-emerald-500" 
          subtext="This Month"
          trend="+8.2%"
        />
        <StatCard 
          title="Pending Payments" 
          value={overduePayments} 
          icon={AlertTriangle} 
          color="bg-amber-500" 
          subtext="Requires Attention"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-6">
            <div>
                <h3 className="text-lg font-bold text-slate-900">Financial Performance</h3>
                <p className="text-sm text-slate-500">Monthly revenue overview</p>
            </div>
            <div className="p-2 bg-slate-50 rounded-lg">
                <TrendingUp className="w-5 h-5 text-slate-400" />
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{fontSize: 12, fill: '#64748b'}} axisLine={false} tickLine={false} />
                <YAxis tick={{fontSize: 12, fill: '#64748b'}} axisLine={false} tickLine={false} tickFormatter={(value) => `$${value}`} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="amount" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Tenant Growth / Stats */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-900 mb-2">Tenant Growth</h3>
          <p className="text-sm text-slate-500 mb-6">New leases per month</p>
          <div className="h-48 mb-6">
             <ResponsiveContainer width="100%" height="100%">
                <LineChart data={tenantGrowthData}>
                    <Line type="monotone" dataKey="tenants" stroke="#3b82f6" strokeWidth={3} dot={{r: 4}} />
                    <Tooltip contentStyle={{borderRadius: '8px', border: 'none'}} />
                </LineChart>
             </ResponsiveContainer>
          </div>
          
          <h3 className="text-lg font-bold text-slate-900 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {payments.slice(0, 3).map((payment) => (
              <div key={payment.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold text-xs">
                        $
                    </div>
                    <div>
                        <p className="font-semibold text-slate-900 text-sm">Payment Received</p>
                        <p className="text-xs text-slate-500">{payment.tenantName}</p>
                    </div>
                </div>
                <div className="text-right">
                    <p className="font-bold text-slate-900 text-sm">+${payment.amount}</p>
                    <p className="text-xs text-slate-500">{new Date(payment.date).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
