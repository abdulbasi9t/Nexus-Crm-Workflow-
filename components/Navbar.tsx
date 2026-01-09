
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login' || location.pathname === '/admin';

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">N</span>
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-900 to-blue-600">
                Nexus CRM
              </span>
            </Link>
          </div>
          
          <div className="flex items-center space-x-6">
            {!isLoginPage && (
              <Link 
                to="/login" 
                className="text-gray-600 hover:text-blue-600 font-semibold transition-colors text-sm"
              >
                Portal Login
              </Link>
            )}
            <button
              className="bg-blue-600 text-white px-5 py-2 rounded-full font-medium hover:bg-blue-700 transition-all transform hover:scale-105 shadow-md text-sm"
            >
              Contact Support
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
