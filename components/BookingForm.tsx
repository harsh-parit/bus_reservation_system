import React, { useState, useEffect } from 'react';
import { Bus, Passenger, User } from '../types';
import { Ticket as TicketIcon, CreditCard, User as UserIcon } from 'lucide-react';

interface BookingFormProps {
  bus: Bus;
  selectedSeats: string[];
  totalAmount: number;
  user: User | null;
  onSuccess: (passenger: Passenger) => void;
  onBack: () => void;
}

export const BookingForm: React.FC<BookingFormProps> = ({ bus, selectedSeats, totalAmount, user, onSuccess, onBack }) => {
  const [formData, setFormData] = useState<Passenger>({
    name: '',
    age: '',
    gender: 'Male',
    email: '',
    phone: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        name: user.name,
        email: user.email
      }));
    }
  }, [user]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      onSuccess(formData);
      setIsProcessing(false);
    }, 2000);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden border border-slate-200 dark:border-slate-700 transition-colors duration-300">
        <div className="bg-slate-900 dark:bg-slate-950 p-6 text-white flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">Passenger Details</h2>
            <p className="text-slate-400 text-sm mt-1">Complete your booking</p>
          </div>
          <div className="bg-white/10 p-3 rounded-lg">
            <UserIcon className="h-6 w-6" />
          </div>
        </div>

        <div className="p-8">
          {/* Summary Strip */}
          <div className="bg-slate-50 dark:bg-slate-900 rounded-lg p-4 mb-8 flex flex-wrap gap-4 justify-between items-center border border-slate-100 dark:border-slate-700 transition-colors">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide">Route</p>
              <p className="font-semibold text-slate-900 dark:text-white">{bus.source} - {bus.destination}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide">Seats</p>
              <p className="font-semibold text-indigo-600 dark:text-indigo-400">{selectedSeats.join(', ')}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide">Total</p>
              <p className="font-bold text-slate-900 dark:text-white">₹{totalAmount}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Full Name</label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Age</label>
                  <input
                    type="number"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                    placeholder="25"
                    value={formData.age}
                    onChange={e => setFormData({...formData, age: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Gender</label>
                  <select
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                    value={formData.gender}
                    onChange={e => setFormData({...formData, gender: e.target.value as any})}
                  >
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email Address</label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Phone Number</label>
                <input
                  type="tel"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                  placeholder="9876543210"
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                />
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={onBack}
                className="px-6 py-3 rounded-lg font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              >
                Go Back
              </button>
              <button
                type="submit"
                disabled={isProcessing}
                className="flex-1 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg shadow-indigo-200 dark:shadow-indigo-900/40 transition-all flex items-center justify-center"
              >
                {isProcessing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-3"></div>
                    Processing Payment...
                  </>
                ) : (
                  <>
                    Pay ₹{totalAmount}
                    <CreditCard className="ml-2 h-5 w-5" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};