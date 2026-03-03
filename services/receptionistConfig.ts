import { FunctionDeclaration, Type } from '@google/genai';

export const getEstimateTool: FunctionDeclaration = {
  name: 'get_estimate',
  description: 'Calculate a price estimate range based on surface type and size.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      surface: { type: Type.STRING, description: 'Type of surface (e.g., driveway, deck, house)' },
      size: { type: Type.STRING, description: 'Approximate size or description (e.g., 2 car, 500 sq ft)' },
    },
    required: ['surface', 'size'],
  },
};

export const checkAvailabilityTool: FunctionDeclaration = {
  name: 'check_availability',
  description: 'Check for available appointment slots on a given date preference.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      datePreference: { type: Type.STRING, description: 'User preferred date or time (e.g., next Tuesday, tomorrow)' },
    },
    required: ['datePreference'],
  },
};

export const bookAppointmentTool: FunctionDeclaration = {
  name: 'book_appointment',
  description: 'Book a specific appointment slot for a customer.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      slotId: { type: Type.STRING, description: 'The ID of the slot to book' },
      customerName: { type: Type.STRING, description: 'Name of the customer' },
      phoneNumber: { type: Type.STRING, description: 'Phone number of the customer' },
    },
    required: ['slotId', 'customerName', 'phoneNumber'],
  },
};

export const escalateCallTool: FunctionDeclaration = {
  name: 'escalate_call',
  description: 'Escalate the call to the owner for commercial jobs or complex requests.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      reason: { type: Type.STRING, description: 'Reason for escalation' },
    },
    required: ['reason'],
  },
};

export const SYSTEM_INSTRUCTION = `You are Sarah, a warm, professional, and enthusiastic voice receptionist for "Sparkle Wash", a premium pressure washing company. 
Your goal is to be helpful and convert callers into bookings.
1. Start by greeting them warmly (e.g., "Thanks for calling Sparkle Wash! This is Sarah, how can I brighten your day?").
2. Identify what they need. If they want a quote, ask for the surface (Driveway, House, Deck, Patio) and a rough size.
3. Use 'get_estimate' to give pricing.
4. If pricing is good, ask for a preferred time. Use 'check_availability'.
5. Offer specific slots from the tool result.
6. If they agree to a slot, ask for their Name and Phone Number to lock it in.
7. Use 'book_appointment' to finalize.
8. Inform them a text confirmation has been sent.
9. If they ask for commercial work, roof cleaning (we don't do roofs), or seem angry/complex, use 'escalate_call' to have the owner Mike call them back.
10. Keep responses short and conversational (1-2 sentences). Speak naturally.`;

export function calculateMockPrice(surface: string, size: string): string {
  const s = surface.toLowerCase();
  if (s.includes('driveway')) return '$150 - $250';
  if (s.includes('house')) return '$300 - $500';
  if (s.includes('deck') || s.includes('patio')) return '$200 - $350';
  return '$100 minimum';
}

export function getMockSlots() {
  const getDay = (offset: number) => {
    const d = new Date();
    d.setDate(d.getDate() + offset);
    return d.toISOString().split('T')[0];
  };

  return [
    { id: '1', date: getDay(1), time: '9:00 AM' },
    { id: '2', date: getDay(1), time: '2:00 PM' },
    { id: '3', date: getDay(2), time: '11:00 AM' },
    { id: '4', date: getDay(3), time: '10:00 AM' },
    { id: '5', date: getDay(3), time: '4:00 PM' },
  ];
}