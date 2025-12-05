export interface Bus {
  id: string;
  name: string;
  type: 'AC Sleeper' | 'Non-AC Seater' | 'Volvo Multi-Axle' | 'Electric AC';
  source: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  price: number;
  rating: number;
  totalSeats: number;
}

export interface Seat {
  id: string;
  row: number;
  col: number;
  isBooked: boolean;
  isLadies: boolean;
  price: number;
}

export interface User {
  name: string;
  email: string;
}

export interface Passenger {
  name: string;
  age: string;
  gender: 'Male' | 'Female' | 'Other';
  email: string;
  phone: string;
}

export interface TicketData {
  bus: Bus;
  seats: string[];
  passenger: Passenger;
  totalAmount: number;
  bookingId: string;
  date: string;
}

export enum AppStep {
  SEARCH = 'SEARCH',
  RESULTS = 'RESULTS',
  SEATS = 'SEATS',
  LOGIN = 'LOGIN',
  BOOKING = 'BOOKING',
  TICKET = 'TICKET'
}