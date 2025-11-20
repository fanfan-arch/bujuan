import React, { useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { MockBackend } from '../services/mockBackend';
import { UserProfile } from '../types';
import { useAuth } from '../contexts/AuthContext';

export const AdminDashboard: React.FC = () => {
  const { t } = useLanguage();
  const { logout } = useAuth();
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setLoading(true);
    const data = await MockBackend.getUsers();
    setUsers(data);
    setLoading(false);
  };

  const toggleBan = async (userId: string) => {
    await MockBackend.toggleUserStatus(userId);
    await loadUsers(); // Refresh list
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 pb-24">
      <div className="flex justify-between items-center mb-8 pt-4">
        <h1 className="text-3xl font-bold text-white">
          <span className="text-brand-red">■</span> {t('admin_panel')}
        </h1>
        <button 
            onClick={logout}
            className="px-4 py-2 rounded-full border border-gray-700 text-sm text-gray-400 hover:text-white hover:border-white transition-colors"
        >
            {t('logout')}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
         <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
            <h3 className="text-gray-500 text-xs uppercase tracking-wider mb-2">Total Users</h3>
            <p className="text-4xl font-mono font-bold">{users.length}</p>
         </div>
         <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
            <h3 className="text-gray-500 text-xs uppercase tracking-wider mb-2">Active</h3>
            <p className="text-4xl font-mono font-bold text-brand-neon">
                {users.filter(u => u.status === 'active').length}
            </p>
         </div>
         <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
            <h3 className="text-gray-500 text-xs uppercase tracking-wider mb-2">Banned</h3>
            <p className="text-4xl font-mono font-bold text-brand-red">
                {users.filter(u => u.status === 'banned').length}
            </p>
         </div>
      </div>

      <div className="bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden">
        <div className="p-6 border-b border-gray-800">
            <h2 className="font-bold text-lg">{t('user_management')}</h2>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead className="bg-gray-800 text-xs uppercase text-gray-400">
                    <tr>
                        <th className="p-4">User</th>
                        <th className="p-4">Email</th>
                        <th className="p-4">{t('role')}</th>
                        <th className="p-4">{t('status')}</th>
                        <th className="p-4 text-right">{t('actions')}</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                    {users.map(user => (
                        <tr key={user.id} className="hover:bg-gray-800/50 transition-colors">
                            <td className="p-4 flex items-center space-x-3">
                                <img src={user.avatarUrl} className="w-8 h-8 rounded-full bg-gray-700" />
                                <span className="font-medium">{user.name}</span>
                            </td>
                            <td className="p-4 text-gray-400 text-sm">{user.email}</td>
                            <td className="p-4">
                                <span className={`text-xs px-2 py-1 rounded border ${
                                    user.role === 'admin' ? 'border-brand-gold text-brand-gold' : 'border-gray-600 text-gray-400'
                                }`}>
                                    {user.role}
                                </span>
                            </td>
                            <td className="p-4">
                                <span className={`text-xs px-2 py-1 rounded font-bold ${
                                    user.status === 'active' ? 'bg-brand-neon/10 text-brand-neon' : 'bg-brand-red/10 text-brand-red'
                                }`}>
                                    {user.status}
                                </span>
                            </td>
                            <td className="p-4 text-right">
                                {user.role !== 'admin' && (
                                    <button 
                                        onClick={() => toggleBan(user.id)}
                                        className={`text-xs px-3 py-1 rounded transition-colors ${
                                            user.status === 'active' 
                                            ? 'bg-brand-red/20 text-brand-red hover:bg-brand-red hover:text-black' 
                                            : 'bg-brand-neon/20 text-brand-neon hover:bg-brand-neon hover:text-black'
                                        }`}
                                    >
                                        {user.status === 'active' ? t('ban') : t('unban')}
                                    </button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};