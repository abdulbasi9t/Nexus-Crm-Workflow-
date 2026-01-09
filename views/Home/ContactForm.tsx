
import React, { useState } from 'react';
import { BUDGET_OPTIONS, BudgetOption } from '../../types';
import { storageService } from '../../storageService';

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    budget: '' as BudgetOption | '',
    workDetails: '',
    discoverCall: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!formData.name || !formData.email || !formData.budget || !formData.workDetails) {
      setError('Please fill in all required fields.');
      return;
    }

    setIsSubmitting(true);
    
    try {
      await storageService.saveLead(formData as any);
      setIsSuccess(true);
      setFormData({
        name: '',
        email: '',
        budget: '',
        workDetails: '',
        discoverCall: false,
      });
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred saving your inquiry.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100" id="contact">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">Let's Grow Together</h3>
      
      {isSuccess && (
        <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-lg border border-green-100 animate-bounce">
          ✓ Your request has been sent! Our team will reach out shortly.
        </div>
      )}

      {error && (
        <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-lg border border-red-100">
          ⚠ {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
          <input
            type="text"
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="John Doe"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
          <input
            type="email"
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="john@example.com"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Project Budget *</label>
          <select
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white"
            value={formData.budget}
            onChange={(e) => setFormData({ ...formData, budget: e.target.value as BudgetOption })}
          >
            <option value="">Select a range</option>
            {BUDGET_OPTIONS.map(opt => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Work Details *</label>
          <textarea
            required
            rows={4}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            value={formData.workDetails}
            onChange={(e) => setFormData({ ...formData, workDetails: e.target.value })}
            placeholder="Tell us about your project or business needs..."
          />
        </div>

        <div className="flex items-center">
          <input
            type="checkbox"
            id="discoverCall"
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            checked={formData.discoverCall}
            onChange={(e) => setFormData({ ...formData, discoverCall: e.target.checked })}
          />
          <label htmlFor="discoverCall" className="ml-2 block text-sm text-gray-700">
            I'm interested in a 15-minute Discovery Call
          </label>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full py-3 px-6 text-white font-bold rounded-lg transition-all shadow-lg ${
            isSubmitting ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700 active:scale-95'
          }`}
        >
          {isSubmitting ? 'Sending...' : 'Send Inquiry'}
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
