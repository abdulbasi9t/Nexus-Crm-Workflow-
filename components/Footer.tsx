
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Nexus CRM</h3>
            <p className="text-gray-400">
              Modern lead management for scaling enterprises and innovative teams.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-gray-200">Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Documentation</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-gray-200">Contact</h4>
            <p className="text-gray-400">support@nexuscrm.cloud</p>
            <p className="text-gray-400">+1 (555) 902-1234</p>
          </div>
        </div>
        <div className="pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Nexus CRM System. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
