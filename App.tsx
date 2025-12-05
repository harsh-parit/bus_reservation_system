import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { BusList } from './components/BusList';
import { SeatSelection } from './components/SeatSelection';
import { BookingForm } from './components/BookingForm';
import { Ticket } from './components/Ticket';
import { Login } from './components/Login';
import { generateBuses, CITIES } from './services/mockData';
import { getDestinationGuide } from './services/geminiService';
import { Bus, AppStep, Passenger, TicketData, User } from './types';
import { MapPin, Calendar, Search, ArrowRightLeft } from 'lucide-react';

const App = () => {
  // State
  const [step, setStep] = useState<AppStep>(AppStep.SEARCH);
  const [previousStep, setPreviousStep] = useState<AppStep>(AppStep.SEARCH);
  const [user, setUser] = useState<User | null>(null);
  
  const [searchParams, setSearchParams] = useState({
    from: 'Mumbai',
    to: 'Pune',
    date: new Date().toISOString().split('T')[0]
  });
  const [buses, setBuses] = useState<Bus[]>([]);
  const [selectedBus, setSelectedBus] = useState<Bus | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [bookingAmount, setBookingAmount] = useState(0);
  const [ticket, setTicket] = useState<TicketData | null>(null);
  
  // AI Tip State
  const [aiTip, setAiTip] = useState<string>("");
  const [loadingTip, setLoadingTip] = useState(false);

  // Search Handler
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchParams.from === searchParams.to) {
      alert("Source and Destination cannot be same");
      return;
    }
    const results = generateBuses(searchParams.from, searchParams.to);
    setBuses(results);
    setStep(AppStep.RESULTS);

    // Fetch AI Tip
    setLoadingTip(true);
    getDestinationGuide(searchParams.to).then(tip => {
        setAiTip(tip);
        setLoadingTip(false);
    });
  };

  const swapCities = () => {
    setSearchParams(prev => ({
      ...prev,
      from: prev.to,
      to: prev.from
    }));
  };

  const handleBusSelect = (bus: Bus) => {
    setSelectedBus(bus);
    setSelectedSeats([]); // Clear seats when selecting a new bus
    setStep(AppStep.SEATS);
  };

  const handleSeatConfirm = (seats: string[], amount: number) => {
    setSelectedSeats(seats);
    setBookingAmount(amount);
    
    // Check if user is logged in before proceeding to booking
    if (user) {
      setStep(AppStep.BOOKING);
    } else {
      setPreviousStep(AppStep.SEATS);
      setStep(AppStep.LOGIN);
    }
  };

  // Triggered from Header
  const handleSignIn = () => {
    setPreviousStep(step);
    setStep(AppStep.LOGIN);
  };

  const handleLoginSuccess = (userData: User) => {
    setUser(userData);
    
    // If we have selected seats and came from seat selection (intent to book), go to booking
    if (previousStep === AppStep.SEATS && selectedSeats.length > 0) {
        setStep(AppStep.BOOKING);
    } else {
        // Otherwise go back to where we were
        setStep(previousStep);
    }
  };

  const handleBookingSuccess = (passenger: Passenger) => {
    if (!selectedBus) return;
    
    const newTicket: TicketData = {
      bus: selectedBus,
      seats: selectedSeats,
      passenger,
      totalAmount: bookingAmount,
      bookingId: `VYG${Math.floor(100000 + Math.random() * 900000)}`,
      date: searchParams.date
    };
    
    setTicket(newTicket);
    setStep(AppStep.TICKET);
  };

  const resetApp = () => {
    setStep(AppStep.SEARCH);
    setBuses([]);
    setSelectedBus(null);
    setSelectedSeats([]);
    setTicket(null);
    setPreviousStep(AppStep.SEARCH);
  };

  const handleLogout = () => {
    setUser(null);
    if (step !== AppStep.SEARCH && step !== AppStep.RESULTS) {
       setStep(AppStep.SEARCH);
    }
  };

  // Render Functions
  const renderSearch = () => (
    <div className="relative min-h-[calc(100vh-64px)] flex items-center justify-center overflow-hidden">
      {/* Background Gradient & Pattern */}
      <div className="absolute inset-0 bg-slate-900">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 opacity-90"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2069&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay opacity-30"></div>
      </div>

      <div className="relative z-10 w-full max-w-5xl px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
            Journey with <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Comfort</span>
          </h1>
          <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto">
            India's most modern bus booking platform. Fast, secure, and powered by AI to guide your travel.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 md:p-8 rounded-3xl shadow-2xl">
          <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative group z-20 mb-4 md:mb-0">
              <label className="text-xs text-indigo-200 uppercase font-semibold pl-1 mb-1 block">From</label>
              <div className="relative">
                <MapPin className="absolute left-4 top-3.5 h-5 w-5 text-indigo-300 group-focus-within:text-white transition-colors" />
                <select 
                  className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-slate-600 text-white rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-transparent outline-none appearance-none cursor-pointer hover:bg-slate-800/70 transition-colors"
                  value={searchParams.from}
                  onChange={e => setSearchParams({...searchParams, from: e.target.value})}
                >
                  {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                
                {/* Swap Button */}
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 md:top-1/2 md:-right-2 md:bottom-auto md:left-auto md:translate-x-1/2 md:-translate-y-1/2 z-30">
                  <button
                    type="button"
                    onClick={swapCities}
                    className="p-2 rounded-full bg-slate-700 text-white border border-slate-500 shadow-lg hover:bg-indigo-500 hover:border-indigo-400 transition-all active:scale-90"
                    title="Swap locations"
                  >
                    <ArrowRightLeft className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="relative group">
              <label className="text-xs text-indigo-200 uppercase font-semibold pl-1 mb-1 block">To</label>
              <div className="relative">
                <MapPin className="absolute left-4 top-3.5 h-5 w-5 text-indigo-300 group-focus-within:text-white transition-colors" />
                <select 
                   className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-slate-600 text-white rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-transparent outline-none appearance-none cursor-pointer hover:bg-slate-800/70 transition-colors"
                  value={searchParams.to}
                  onChange={e => setSearchParams({...searchParams, to: e.target.value})}
                >
                  {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>

            <div className="relative group">
              <label className="text-xs text-indigo-200 uppercase font-semibold pl-1 mb-1 block">Date</label>
              <div className="relative">
                <Calendar className="absolute left-4 top-3.5 h-5 w-5 text-indigo-300 group-focus-within:text-white transition-colors" />
                <input 
                  type="date" 
                  className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-slate-600 text-white rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-transparent outline-none hover:bg-slate-800/70 transition-colors"
                  value={searchParams.date}
                  onChange={e => setSearchParams({...searchParams, date: e.target.value})}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
            </div>

            <div className="flex items-end">
              <button 
                type="submit"
                className="w-full py-3.5 bg-indigo-500 hover:bg-indigo-400 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/30 transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <Search className="w-5 h-5" />
                Search Buses
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );

  return (
    <Layout reset={resetApp} user={user} onLogout={handleLogout} onSignIn={handleSignIn}>
      {step === AppStep.SEARCH && renderSearch()}
      
      {step === AppStep.RESULTS && (
        <BusList 
          buses={buses} 
          onSelect={handleBusSelect} 
          onBack={() => setStep(AppStep.SEARCH)}
          destination={searchParams.to} 
          aiTip={aiTip}
          isLoadingTip={loadingTip}
        />
      )}

      {step === AppStep.SEATS && selectedBus && (
        <SeatSelection 
          bus={selectedBus} 
          onConfirm={handleSeatConfirm}
          onBack={() => setStep(AppStep.RESULTS)}
        />
      )}

      {step === AppStep.LOGIN && (
        <Login 
          onLogin={handleLoginSuccess}
          onBack={() => setStep(previousStep)}
        />
      )}

      {step === AppStep.BOOKING && selectedBus && (
        <BookingForm 
          bus={selectedBus}
          selectedSeats={selectedSeats}
          totalAmount={bookingAmount}
          user={user}
          onSuccess={handleBookingSuccess}
          onBack={() => setStep(AppStep.SEATS)}
        />
      )}

      {step === AppStep.TICKET && ticket && (
        <Ticket data={ticket} onHome={resetApp} />
      )}
    </Layout>
  );
};

export default App;