import React from 'react';
import { useData } from '../context/DataContext';
import { Button } from '../components/Button';
import { Bell, DollarSign, Moon, Save, ShieldAlert, Users } from 'lucide-react';

export const Settings = () => {
  const { settings, updateSettings } = useData();

  const Toggle = ({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) => (
    <label className="relative inline-flex items-center cursor-pointer">
        <input type="checkbox" className="sr-only peer" checked={checked} 
                onChange={e => onChange(e.target.checked)} />
        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
    </label>
  );

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-3xl font-bold text-slate-900">Settings</h2>
        <p className="text-slate-500 mt-1">Manage system configurations and preferences</p>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 divide-y divide-slate-100">
        
        <div className="p-6">
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Bell className="w-5 h-5 text-indigo-600" /> Notifications
            </h3>
            <div className="flex items-center justify-between">
                <div>
                    <p className="font-medium text-slate-900">Email Notifications</p>
                    <p className="text-sm text-slate-500">Receive digests and system alerts via email</p>
                </div>
                <Toggle checked={settings.emailNotifications} onChange={v => updateSettings({ emailNotifications: v })} />
            </div>
        </div>

        <div className="p-6">
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-indigo-600" /> Financials
            </h3>
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="font-medium text-slate-900">Automatic Payment Reminders</p>
                        <p className="text-sm text-slate-500">Send automated emails 3 days before due date</p>
                    </div>
                    <Toggle checked={settings.paymentReminders} onChange={v => updateSettings({ paymentReminders: v })} />
                </div>
                 <div className="flex items-center justify-between">
                    <div>
                        <p className="font-medium text-slate-900">Late Fees</p>
                        <p className="text-sm text-slate-500">Automatically apply late fees to overdue invoices</p>
                    </div>
                    <Toggle checked={settings.lateFees} onChange={v => updateSettings({ lateFees: v })} />
                </div>
            </div>
        </div>

        <div className="p-6">
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Users className="w-5 h-5 text-indigo-600" /> User Roles & Permissions
            </h3>
            <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-slate-900">Admin Access</span>
                    <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full">Current Role</span>
                </div>
                <p className="text-sm text-slate-500">You have full access to all modules including settings and user management.</p>
            </div>
        </div>

        <div className="p-6">
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Moon className="w-5 h-5 text-indigo-600" /> Appearance
            </h3>
            <div className="flex items-center justify-between">
                <div>
                    <p className="font-medium text-slate-900">Dark Mode</p>
                    <p className="text-sm text-slate-500">Switch between light and dark themes</p>
                </div>
                <Toggle checked={settings.theme === 'dark'} onChange={v => updateSettings({ theme: v ? 'dark' : 'light' })} />
            </div>
        </div>
      </div>

      <div className="flex justify-end">
        <Button className="flex items-center gap-2 w-32">
            <Save className="w-4 h-4" /> Save
        </Button>
      </div>
    </div>
  );
};
