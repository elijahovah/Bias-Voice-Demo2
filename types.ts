export interface LogMessage {
  role: 'user' | 'model' | 'system';
  text: string;
  timestamp: Date;
}

// State for the Agent ICE workflow
export interface AgentState {
  phase: 'discovery' | 'demo' | 'sales';
  businessProfile: {
    name: string;
    service: string;
    price: string;
  } | null;
  demoActive: boolean;
  salesCallBooked: boolean;
}

export enum ConnectionState {
  DISCONNECTED = 'DISCONNECTED',
  CONNECTING = 'CONNECTING',
  CONNECTED = 'CONNECTED',
  ERROR = 'ERROR',
}

// Types for ServiceCard (Receptionist Dashboard)
export interface AppointmentSlot {
  id: string;
  date: string;
  time: string;
}

export interface BookingState {
  currentEstimate: {
    surface: string;
    size: string;
    priceRange: string;
  } | null;
  availableSlots: AppointmentSlot[];
  confirmedBooking: {
    customerName: string;
    date: string;
    time: string;
  } | null;
  escalated: boolean;
}