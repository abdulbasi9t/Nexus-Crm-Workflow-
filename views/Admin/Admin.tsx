
import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import Dashboard from './Dashboard';

const Admin: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Validate with user provided secret credentials
    if (email === 'Adminpanel0lol@gmail.com' && password === 'adminlol') {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('Invalid administrative credentials. Access denied.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      
      {!isAuthenticated ? (
        <div className="flex-grow flex items-center justify-center px-4 py-12">
          <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-10 border border-gray-100">
            <div className="text-center mb-10">
              <div className="w-20 h-20 gradient-bg rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl transform rotate-3">
                <span className="text-white text-4xl font-bold">N</span>
              </div>
              <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Nexus Admin</h2>
              <p className="text-gray-500 mt-2 font-medium">Secure Authorization Required</p>
            </div>

            {error && (
              <div className="mb-8 p-4 bg-red-50 text-red-700 rounded-xl border border-red-100 text-sm font-semibold animate-pulse">
                {error}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-4 border-2 border-gray-100 bg-gray-50 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-gray-900 font-medium"
                  placeholder="admin@nexus.cloud"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                  Passkey
                </label>
                <input
                  type="password"
                  required
                  className="w-full px-4 py-4 border-2 border-gray-100 bg-gray-50 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-gray-900 font-medium"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-gray-900 text-white font-extrabold rounded-2xl hover:bg-black transition-all transform hover:scale-[1.02] active:scale-95 shadow-2xl text-lg"
              >
                Unlock Terminal
              </button>
            </form>
          </div>
        </div>
      ) : (
        <div className="flex-grow animate-in fade-in slide-in-from-top-4 duration-700">
          <Dashboard />
        </div>
      )}
    </div>
  );
};

export default Admin;
