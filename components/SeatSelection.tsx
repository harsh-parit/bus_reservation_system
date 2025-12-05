import React, { useState, useEffect } from 'react';
import { Bus, Seat } from '../types';
import { generateSeats } from '../services/mockData';
import { CheckCircle2 } from 'lucide-react';

interface SeatSelectionProps {
  bus: Bus;
  onConfirm: (selectedSeats: string[], total: number) => void;
  onBack: () => void;
}

export const SeatSelection: React.FC<SeatSelectionProps> = ({ bus, onConfirm, onBack }) => {
  const [seats, setSeats] = useState<Seat[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  useEffect(() => {
    // Generate fresh seat map when bus loads
    setSeats(generateSeats(bus.id));
  }, [bus]);

  const toggleSeat = (id: string) => {
    const seat = seats.find(s => s.id === id);
    if (!seat || seat.isBooked) return;

    if (selectedIds.includes(id)) {
      setSelectedIds(prev => prev.filter(sid => sid !== id));
    } else {
      if (selectedIds.length >= 6) {
        alert("You can only select up to 6 seats");
        return;
      }
      setSelectedIds(prev => [...prev, id]);
    }
  };

  const totalPrice = selectedIds.length * bus.price;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden flex flex-col lg:flex-row border border-slate-200 dark:border-slate-700 transition-colors duration-300">
        
        {/* Left: Seat Map */}
        <div className="p-6 lg:p-8 flex-1 bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
          <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-6 flex items-center">
            Select Seats
            <span className="ml-2 text-sm font-normal text-slate-500 dark:text-slate-400">
              (Lower Deck)
            </span>
          </h3>
          
          <div className="flex justify-center mb-8">
            <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm inline-block transition-colors">
              {/* Driver Icon */}
              <div className="flex justify-end mb-6 pr-2">
                <div className="w-8 h-8 rounded-full border-2 border-slate-300 dark:border-slate-600 flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full border-2 border-slate-300 dark:border-slate-600 border-t-transparent animate-spin-slow" style={{ animation: 'none' }}></div>
                  <span className="sr-only">Driver</span>
                </div>
              </div>

              <div className="grid grid-cols-5 gap-3">
                {seats.map((seat) => (
                  <button
                    key={seat.id}
                    onClick={() => toggleSeat(seat.id)}
                    disabled={seat.isBooked}
                    className={`
                      w-10 h-10 rounded-lg flex items-center justify-center text-xs font-bold transition-all duration-200
                      ${seat.col === 3 ? 'ml-8' : ''} /* Aisle gap */
                      ${
                        seat.isBooked
                          ? 'bg-slate-200 dark:bg-slate-700 text-slate-400 dark:text-slate-500 cursor-not-allowed'
                          : selectedIds.includes(seat.id)
                          ? 'bg-indigo-600 dark:bg-indigo-500 text-white shadow-lg shadow-indigo-200 dark:shadow-indigo-900/40 scale-110'
                          : seat.isLadies
                          ? 'bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400 border border-pink-200 dark:border-pink-800/50 hover:bg-pink-200 dark:hover:bg-pink-900/50'
                          : 'bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:border-indigo-400 dark:hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-400'
                      }
                    `}
                    title={`Seat ${seat.id}`}
                  >
                    {seat.id}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="flex justify-center flex-wrap gap-4 sm:gap-6 text-sm text-slate-600 dark:text-slate-400">
            <div className="flex items-center"><div className="w-4 h-4 rounded bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 mr-2"></div> Available</div>
            <div className="flex items-center"><div className="w-4 h-4 rounded bg-indigo-600 dark:bg-indigo-500 mr-2"></div> Selected</div>
            <div className="flex items-center"><div className="w-4 h-4 rounded bg-slate-200 dark:bg-slate-700 mr-2"></div> Booked</div>
            <div className="flex items-center"><div className="w-4 h-4 rounded bg-pink-100 dark:bg-pink-900/30 border border-pink-200 dark:border-pink-800/50 mr-2"></div> Ladies</div>
          </div>
        </div>

        {/* Right: Summary */}
        <div className="p-6 lg:p-8 w-full lg:w-80 bg-white dark:bg-slate-800 border-l border-slate-100 dark:border-slate-700 flex flex-col justify-between transition-colors duration-300">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">{bus.name}</h3>
            <div className="space-y-4 text-sm">
              <div className="flex justify-between text-slate-500 dark:text-slate-400">
                <span>Route</span>
                <span className="font-medium text-slate-900 dark:text-slate-200">{bus.source} → {bus.destination}</span>
              </div>
              <div className="flex justify-between text-slate-500 dark:text-slate-400">
                <span>Departure</span>
                <span className="font-medium text-slate-900 dark:text-slate-200">{bus.departureTime}</span>
              </div>
              <div className="flex justify-between text-slate-500 dark:text-slate-400">
                <span>Seat Price</span>
                <span className="font-medium text-slate-900 dark:text-slate-200">₹{bus.price}</span>
              </div>
              <div className="border-t border-slate-100 dark:border-slate-700 pt-4">
                <span className="text-slate-500 dark:text-slate-400 block mb-2">Selected Seats</span>
                {selectedIds.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {selectedIds.map(id => (
                      <span key={id} className="bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 px-2 py-1 rounded text-xs font-semibold">
                        {id}
                      </span>
                    ))}
                  </div>
                ) : (
                  <span className="text-slate-400 dark:text-slate-600 italic">None selected</span>
                )}
              </div>
            </div>
          </div>

          <div className="mt-8">
            <div className="flex justify-between items-center mb-6">
              <span className="text-slate-600 dark:text-slate-400">Total Amount</span>
              <span className="text-2xl font-bold text-slate-900 dark:text-white">₹{totalPrice}</span>
            </div>
            
            <button
              onClick={() => onConfirm(selectedIds, totalPrice)}
              disabled={selectedIds.length === 0}
              className={`w-full py-3 rounded-xl font-semibold flex items-center justify-center space-x-2 transition-all
                ${selectedIds.length > 0 
                  ? 'bg-slate-900 dark:bg-indigo-600 text-white shadow-lg hover:bg-slate-800 dark:hover:bg-indigo-500' 
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-400 dark:text-slate-500 cursor-not-allowed'}
              `}
            >
              <span>Continue Booking</span>
              <CheckCircle2 className="w-5 h-5" />
            </button>
            
            <button 
              onClick={onBack}
              className="w-full mt-3 py-3 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 font-medium transition-colors"
            >
              Back to Buses
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};