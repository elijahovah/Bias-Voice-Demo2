import React from 'react';
import { BookingState, AppointmentSlot } from '../types';

interface ServiceCardProps {
  state: BookingState;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ state }) => {
  
  // Helper to generate next 5 days for the calendar
  const getCalendarDays = () => {
    const days = [];
    const today = new Date();
    for (let i = 0; i < 5; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      days.push(d);
    }
    return days;
  };

  const calendarDays = getCalendarDays();
  
  const getSlotsForDate = (date: Date): AppointmentSlot[] => {
    const dateStr = date.toISOString().split('T')[0];
    return state.availableSlots.filter(s => s.date === dateStr);
  };

  const formatDate = (date: Date) => {
    return {
      day: date.toLocaleDateString('en-US', { weekday: 'short' }),
      date: date.getDate(),
      month: date.toLocaleDateString('en-US', { month: 'short' })
    };
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-100 overflow-hidden">
      <div className="bg-blue-600 p-4">
        <h2 className="text-white font-bold text-lg flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          Receptionist Dashboard
        </h2>
        <p className="text-blue-100 text-sm">Real-time update from conversation</p>
      </div>
      
      <div className="p-6 space-y-6">
        {/* Step 1: Estimation */}
        <div className={`transition-opacity duration-500 ${state.currentEstimate ? 'opacity-100' : 'opacity-30 grayscale'}`}>
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-semibold text-slate-700">1. Service Estimate</h3>
            {state.currentEstimate && <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-bold">Active</span>}
          </div>
          <div className="bg-slate-50 p-3 rounded border border-slate-200">
             {state.currentEstimate ? (
               <>
                 <div className="flex justify-between text-sm mb-1">
                   <span className="text-slate-500">Surface:</span>
                   <span className="font-medium text-slate-800 capitalize">{state.currentEstimate.surface}</span>
                 </div>
                 <div className="flex justify-between text-sm mb-1">
                   <span className="text-slate-500">Size/Desc:</span>
                   <span className="font-medium text-slate-800">{state.currentEstimate.size}</span>
                 </div>
                 <div className="mt-2 pt-2 border-t border-slate-200 flex justify-between items-center">
                   <span className="text-slate-600 font-medium">Est. Price:</span>
                   <span className="text-blue-600 font-bold text-lg">{state.currentEstimate.priceRange}</span>
                 </div>
               </>
             ) : (
               <p className="text-sm text-slate-400 italic">Waiting for details...</p>
             )}
          </div>
        </div>

        {/* Step 2: Availability (Calendar View) */}
        <div className={`transition-opacity duration-500 ${state.availableSlots.length > 0 ? 'opacity-100' : 'opacity-30 grayscale'}`}>
           <h3 className="font-semibold text-slate-700 mb-2">2. Availability Check</h3>
           {state.availableSlots.length > 0 ? (
             <div className="bg-slate-50 rounded-lg p-2 border border-slate-200">
               <div className="grid grid-cols-5 gap-1 mb-2">
                  {calendarDays.map((date, idx) => {
                    const { day, date: dateNum } = formatDate(date);
                    const isToday = idx === 0;
                    return (
                      <div key={idx} className={`text-center p-1 rounded ${isToday ? 'bg-blue-100' : ''}`}>
                         <div className="text-[10px] text-slate-500 font-medium uppercase">{day}</div>
                         <div className={`text-sm font-bold ${isToday ? 'text-blue-700' : 'text-slate-700'}`}>{dateNum}</div>
                      </div>
                    );
                  })}
               </div>
               
               <div className="grid grid-cols-5 gap-1 h-24 overflow-y-auto scrollbar-hide">
                  {calendarDays.map((date, idx) => {
                    const slots = getSlotsForDate(date);
                    return (
                      <div key={idx} className="flex flex-col gap-1">
                         {slots.length > 0 ? (
                           slots.map(slot => (
                             <div key={slot.id} className="bg-white border border-blue-200 rounded text-[10px] py-1 text-center font-semibold text-blue-600 shadow-sm">
                               {slot.time}
                             </div>
                           ))
                         ) : (
                           <div className="text-[10px] text-slate-300 text-center py-2">-</div>
                         )}
                      </div>
                    );
                  })}
               </div>
             </div>
           ) : (
             <div className="bg-slate-50 p-3 rounded border border-slate-200 text-sm text-slate-400 italic">
               Waiting for date preference...
             </div>
           )}
        </div>

        {/* Step 3: Confirmation */}
        <div className={`transition-opacity duration-500 ${state.confirmedBooking ? 'opacity-100' : 'opacity-30 grayscale'}`}>
           <h3 className="font-semibold text-slate-700 mb-2">3. Booking Status</h3>
           {state.confirmedBooking ? (
             <div className="bg-green-50 border border-green-200 p-4 rounded-lg text-center">
               <div className="inline-block p-2 bg-green-100 rounded-full text-green-600 mb-2">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                 </svg>
               </div>
               <div className="text-green-800 font-bold text-lg">Confirmed!</div>
               <p className="text-green-700 text-sm mb-1">{state.confirmedBooking.customerName}</p>
               <p className="text-green-600 text-xs">
                 {state.confirmedBooking.date} @ {state.confirmedBooking.time}
               </p>
               <p className="text-green-600 text-xs mt-2">Confirmation sent via SMS.</p>
             </div>
           ) : (
             <div className="bg-slate-50 p-3 rounded border border-slate-200 text-sm text-slate-400 italic">
               Waiting for booking...
             </div>
           )}
        </div>

        {state.escalated && (
          <div className="bg-orange-50 border border-orange-200 p-3 rounded-lg flex items-center gap-3">
             <span className="text-2xl">⚠️</span>
             <div>
               <p className="font-bold text-orange-800 text-sm">Escalated to Owner</p>
               <p className="text-orange-700 text-xs">Mike will call back shortly.</p>
             </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default ServiceCard;