import { Bus, Seat } from '../types';

export const CITIES = [
  'Mumbai', 'Pune', 'Bangalore', 'Hyderabad', 'Chennai', 
  'Delhi', 'Jaipur', 'Ahmedabad', 'Goa', 'Indore'
];

export const generateBuses = (source: string, destination: string): Bus[] => {
  if (!source || !destination) return [];
  
  const busTypes = ['AC Sleeper', 'Non-AC Seater', 'Volvo Multi-Axle', 'Electric AC'] as const;
  const travelNames = ['Voyage Travels', 'SkyHigh Express', 'RoadRunners', 'GreenLine', 'CityConnect'];
  
  // Generate deterministic pseudo-random buses
  const count = 5 + Math.floor(Math.random() * 5); // 5 to 9 buses
  
  return Array.from({ length: count }).map((_, i) => ({
    id: `BUS-${Date.now()}-${i}`,
    name: travelNames[i % travelNames.length],
    type: busTypes[i % busTypes.length],
    source,
    destination,
    departureTime: `${10 + i}:00 ${i % 2 === 0 ? 'AM' : 'PM'}`,
    arrivalTime: `${(10 + i + 6) % 12 || 12}:30 ${i % 2 === 0 ? 'PM' : 'AM'}`,
    duration: '6h 30m',
    price: 500 + (i * 150),
    rating: 3.5 + (Math.random() * 1.5),
    totalSeats: 40
  }));
};

export const generateSeats = (busId: string): Seat[] => {
  // 4 columns, 10 rows = 40 seats
  const seats: Seat[] = [];
  const rows = 10;
  const cols = 4;
  
  for (let r = 1; r <= rows; r++) {
    for (let c = 1; c <= cols; c++) {
      // Randomly book some seats
      const isBooked = Math.random() < 0.3; 
      const isLadies = !isBooked && Math.random() < 0.1;
      
      // Determine label (e.g., 1A, 1B, 1C, 1D)
      const colLabel = String.fromCharCode(64 + c); // A, B, C, D
      
      seats.push({
        id: `${r}${colLabel}`,
        row: r,
        col: c,
        isBooked,
        isLadies,
        price: 0 // Will be set by bus price usually
      });
    }
  }
  return seats;
};