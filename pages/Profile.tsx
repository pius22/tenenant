import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/Button';
import { UserCircle, Mail, Shield } from 'lucide-react';

export const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ name: user?.name || '', email: user?.email || '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(formData);
    setIsEditing(false);
  };

  if (!user) return null;

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold text-slate-900">My Profile</h2>

      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 text-center">
        <div className="w-24 h-24 bg-indigo-100 rounded-full mx-auto flex items-center justify-center text-indigo-600 text-3xl font-bold mb-4">
            {user.avatar ? <img src={user.avatar} className="w-full h-full rounded-full" alt="avatar"/> : user.name.charAt(0)}
        </div>
        <h3 className="text-xl font-bold text-slate-900">{user.name}</h3>
        <p className="text-slate-500">{user.role.toUpperCase()} • InsTenants</p>
      </div>

      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
        <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold">Personal Information</h3>
            <Button variant="outline" size="sm" onClick={() => setIsEditing(!isEditing)}>
                {isEditing ? 'Cancel' : 'Edit Profile'}
            </Button>
        </div>

        {isEditing ? (
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700">Full Name</label>
                    <input type="text" className="mt-1 w-full border rounded-md p-2" 
                           value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700">Email Address</label>
                    <input type="email" className="mt-1 w-full border rounded-md p-2" 
                           value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                </div>
                <div className="flex justify-end mt-4">
                    <Button type="submit">Save Changes</Button>
                </div>
            </form>
        ) : (
            <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg">
                    <UserCircle className="w-5 h-5 text-slate-400" />
                    <div>
                        <p className="text-xs text-slate-400">Full Name</p>
                        <p className="font-medium text-slate-900">{user.name}</p>
                    </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg">
                    <Mail className="w-5 h-5 text-slate-400" />
                    <div>
                        <p className="text-xs text-slate-400">Email Address</p>
                        <p className="font-medium text-slate-900">{user.email}</p>
                    </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg">
                    <Shield className="w-5 h-5 text-slate-400" />
                    <div>
                        <p className="text-xs text-slate-400">Role</p>
                        <p className="font-medium text-slate-900">{user.role}</p>
                    </div>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};
