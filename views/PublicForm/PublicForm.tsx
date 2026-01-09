
import React from 'react';
import ContactForm from '../Home/ContactForm';
import { Link } from 'react-router-dom';

const PublicForm: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="max-w-xl w-full">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-2 mb-4">
            <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-2xl">N</span>
            </div>
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-900 to-blue-600">
              Nexus CRM
            </span>
          </Link>
          <p className="text-gray-500 font-medium">Inquiry & Project Intake Portal</p>
        </div>
        
        <div className="animate-in fade-in zoom-in duration-500">
          <ContactForm />
        </div>
        
        <p className="text-center mt-8 text-sm text-gray-400">
          Securely powered by Nexus Enterprise Systems
        </p>
      </div>
    </div>
  );
};

export default PublicForm;
