import React from 'react';
import { Bus } from '../types';
import { Wifi, Coffee, Zap, Star, ArrowRight, BusFront, ArrowLeft } from 'lucide-react';

interface BusListProps {
  buses: Bus[];
  onSelect: (bus: Bus) => void;
  onBack: () => void;
  destination: string;
  aiTip: string;
  isLoadingTip: boolean;
}

export const BusList: React.FC<BusListProps> = ({ buses, onSelect, onBack, destination, aiTip, isLoadingTip }) => {
  if (buses.length === 0) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-8">
        <button 
          onClick={onBack}
          className="mb-6 flex items-center text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors font-medium"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Search
        </button>
        <div className="text-center py-20 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
          <div className="inline-block p-4 rounded-full bg-slate-100 dark:bg-slate-700 mb-4">
            <BusFront className="h-8 w-8 text-slate-400 dark:text-slate-500" />
          </div>
          <h3 className="text-lg font-medium text-slate-900 dark:text-white">No buses found</h3>
          <p className="text-slate-500 dark:text-slate-400">Try changing your search criteria</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <button 
        onClick={onBack}
        className="mb-6 flex items-center text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors font-medium"
      >
        <ArrowLeft className="w-5 h-5 mr-2" />
        Back to Search
      </button>

      {/* AI Destination Guide */}
      <div className="mb-8 bg-gradient-to-r from-violet-600 to-fuchsia-600 dark:from-violet-700 dark:to-fuchsia-800 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden ring-1 ring-white/10">
        <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white opacity-10 rounded-full blur-xl"></div>
        <h2 className="text-2xl font-bold mb-2">Traveling to {destination}?</h2>
        <div className="prose prose-invert max-w-none">
          {isLoadingTip ? (
            <div className="flex items-center space-x-2 animate-pulse">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              <div className="w-2 h-2 bg-white rounded-full"></div>
              <div className="w-2 h-2 bg-white rounded-full"></div>
              <span className="text-sm opacity-80">Asking AI for travel tips...</span>
            </div>
          ) : (
             <p className="text-white/90 font-medium whitespace-pre-line">{aiTip}</p>
          )}
        </div>
      </div>

      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Available Buses ({buses.length})</h3>

      <div className="space-y-4">
        {buses.map((bus) => (
          <div 
            key={bus.id}
            className="group bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl hover:border-indigo-200 dark:hover:border-indigo-700 transition-all duration-300 overflow-hidden"
          >
            <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
              {/* Bus Info */}
              <div className="flex-1">
                <div className="flex items-center justify-between md:justify-start mb-2">
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white mr-3">{bus.name}</h4>
                  <div className="flex items-center bg-green-100 dark:bg-green-900/30 px-2 py-0.5 rounded text-xs font-bold text-green-700 dark:text-green-400">
                    <Star className="w-3 h-3 mr-1 fill-current" />
                    {bus.rating.toFixed(1)}
                  </div>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">{bus.type}</p>
                <div className="flex items-center space-x-3 text-xs text-slate-400 dark:text-slate-500">
                  <span className="flex items-center"><Wifi className="w-3 h-3 mr-1" /> WiFi</span>
                  <span className="flex items-center"><Coffee className="w-3 h-3 mr-1" /> Snacks</span>
                  <span className="flex items-center"><Zap className="w-3 h-3 mr-1" /> Charging</span>
                </div>
              </div>

              {/* Timing */}
              <div className="flex items-center justify-between md:justify-center flex-1 text-center border-t md:border-t-0 md:border-l md:border-r border-slate-100 dark:border-slate-700 pt-4 md:pt-0 md:px-6">
                <div className="text-left md:text-center">
                  <div className="text-lg font-semibold text-slate-800 dark:text-slate-200">{bus.departureTime}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{bus.source}</div>
                </div>
                <div className="flex flex-col items-center px-4">
                  <span className="text-xs text-slate-400 dark:text-slate-500 mb-1">{bus.duration}</span>
                  <div className="w-16 h-[1px] bg-slate-300 dark:bg-slate-600 relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-400"></div>
                  </div>
                </div>
                <div className="text-right md:text-center">
                  <div className="text-lg font-semibold text-slate-800 dark:text-slate-200">{bus.arrivalTime}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{destination}</div>
                </div>
              </div>

              {/* Price & CTA */}
              <div className="flex items-center justify-between md:flex-col md:items-end w-full md:w-auto mt-4 md:mt-0">
                <div className="mb-0 md:mb-2">
                  <span className="text-xs text-slate-400 dark:text-slate-500 block md:text-right">Starting from</span>
                  <span className="text-2xl font-bold text-slate-900 dark:text-white">₹{bus.price}</span>
                </div>
                <button 
                  onClick={() => onSelect(bus)}
                  className="inline-flex items-center px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white text-sm font-medium rounded-lg transition-colors shadow-lg shadow-indigo-200 dark:shadow-indigo-900/30"
                >
                  Select Seats
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};