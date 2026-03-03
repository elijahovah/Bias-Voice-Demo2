import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, PhoneOff, User, Mic, MicOff, Volume2, X } from 'lucide-react';
import { LiveClient } from '../services/liveClient';
import AudioVisualizer from './AudioVisualizer';
import { ConnectionState, AgentState } from '../types';

interface AgentWidgetProps {
  onStateUpdate?: (state: AgentState) => void;
  systemInstruction?: string;
}

export const AgentWidget: React.FC<AgentWidgetProps> = ({ onStateUpdate, systemInstruction }) => {
  const [connectionState, setConnectionState] = useState<ConnectionState>(ConnectionState.DISCONNECTED);
  const [volume, setVolume] = useState(0);
  const [isIncomingCall, setIsIncomingCall] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [agentState, setAgentState] = useState<AgentState>({
    phase: 'discovery',
    businessProfile: null,
    demoActive: false,
    salesCallBooked: false,
  });
  
  const liveClientRef = useRef<LiveClient | null>(null);

  // Simulate "visitor arrives" after a short delay
  useEffect(() => {
    const timer = setTimeout(() => {
      if (connectionState === ConnectionState.DISCONNECTED) {
        setIsIncomingCall(true);
      }
    }, 2000);
    return () => clearTimeout(timer);
  }, [connectionState]);

  useEffect(() => {
    if (onStateUpdate) {
      onStateUpdate(agentState);
    }
  }, [agentState, onStateUpdate]);

  useEffect(() => {
    return () => {
      liveClientRef.current?.disconnect();
    };
  }, []);

  const handleVoiceConnect = useCallback(async () => {
    if (!process.env.API_KEY) return;
    setIsIncomingCall(false);
    if (liveClientRef.current) liveClientRef.current.disconnect();

    const client = new LiveClient(process.env.API_KEY);
    liveClientRef.current = client;
    client.onStateChange = setConnectionState;
    client.onAudioLevel = setVolume;
    client.onAgentUpdate = (update) => setAgentState(prev => ({ ...prev, ...update }));

    await client.connect({ systemInstruction });
  }, [systemInstruction]);

  const handleDisconnect = () => {
    liveClientRef.current?.disconnect();
    setConnectionState(ConnectionState.DISCONNECTED);
    setIsIncomingCall(false);
  };

  const isConnected = connectionState === ConnectionState.CONNECTED;
  const isConnecting = connectionState === ConnectionState.CONNECTING;

  return (
    <div className="fixed bottom-8 right-8 z-50 font-sans pointer-events-none">
      <AnimatePresence>
        {(isIncomingCall || isConnected || isConnecting) && (
          <motion.div
            initial={{ y: 500, opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ y: 0, opacity: 1, scale: 1, rotate: 0 }}
            exit={{ y: 500, opacity: 0, scale: 0.8 }}
            transition={{ type: 'spring', damping: 15, stiffness: 100 }}
            className="pointer-events-auto relative"
          >
            {/* Phone Body */}
            <div className="w-[280px] h-[520px] bg-slate-900 rounded-[3rem] border-[8px] border-slate-800 shadow-2xl overflow-hidden relative flex flex-col">
              {/* Dynamic Island / Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-b-2xl z-20 flex items-center justify-center gap-1.5">
                <div className="w-1 h-1 bg-slate-800 rounded-full"></div>
                <div className="w-8 h-1 bg-slate-800 rounded-full"></div>
              </div>

              {/* Screen Content */}
              <div className="flex-1 relative flex flex-col bg-gradient-to-b from-slate-900 via-slate-950 to-black p-6 pt-12">
                
                {/* Incoming Call View */}
                {isIncomingCall && !isConnected && !isConnecting && (
                  <div className="flex-1 flex flex-col items-center justify-between py-8">
                    <div className="flex flex-col items-center gap-4">
                      <motion.div 
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="w-24 h-24 bg-blue-600/20 rounded-full flex items-center justify-center border border-blue-500/30 shadow-[0_0_30px_rgba(37,99,235,0.3)]"
                      >
                        <User className="w-12 h-12 text-blue-400" />
                      </motion.div>
                      <div className="text-center">
                        <h3 className="text-white text-xl font-bold">Agent ICE</h3>
                        <p className="text-blue-400 text-xs font-medium tracking-widest uppercase mt-1">Incoming Call</p>
                      </div>
                    </div>

                    <div className="flex justify-center gap-12 w-full px-4">
                      <div className="flex flex-col items-center gap-2">
                        <button 
                          onClick={() => setIsIncomingCall(false)}
                          className="w-14 h-14 bg-red-500 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-red-600 transition-colors"
                        >
                          <PhoneOff className="w-6 h-6" />
                        </button>
                        <span className="text-[10px] text-slate-400 font-medium uppercase">Decline</span>
                      </div>
                      <div className="flex flex-col items-center gap-2">
                        <button 
                          onClick={handleVoiceConnect}
                          className="w-14 h-14 bg-emerald-500 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-emerald-600 transition-colors animate-bounce"
                        >
                          <Phone className="w-6 h-6" />
                        </button>
                        <span className="text-[10px] text-slate-400 font-medium uppercase">Accept</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Connecting View */}
                {isConnecting && (
                  <div className="flex-1 flex flex-col items-center justify-center gap-6">
                    <div className="relative">
                      <div className="w-24 h-24 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Mic className="w-8 h-8 text-blue-400" />
                      </div>
                    </div>
                    <div className="text-center">
                      <p className="text-blue-400 text-xs font-bold tracking-widest uppercase">Connecting...</p>
                      <p className="text-slate-400 text-[10px] mt-2">Initializing Neural Link</p>
                    </div>
                  </div>
                )}

                {/* Active Call View */}
                {isConnected && (
                  <div className="flex-1 flex flex-col items-center justify-between py-4">
                    <div className="text-center">
                      <h3 className="text-white text-lg font-bold">
                        {agentState.demoActive ? (agentState.businessProfile?.name || 'Receptionist') : 'Agent ICE'}
                      </h3>
                      <div className="flex items-center justify-center gap-2 mt-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                        <span className="text-emerald-400 text-[10px] font-bold tracking-widest uppercase">
                          {agentState.demoActive ? 'Simulation Active' : 'Connected'}
                        </span>
                      </div>
                    </div>

                    {/* Visualizer "Face" */}
                    <motion.div 
                      layoutId="visualizer"
                      className="w-48 h-48 relative flex items-center justify-center"
                    >
                      <div className="absolute inset-0 bg-blue-500/5 rounded-full blur-3xl"></div>
                      <div className="w-full h-full rounded-full overflow-hidden border border-white/5 bg-black/40 backdrop-blur-sm shadow-inner">
                        <AudioVisualizer isPlaying={true} volume={volume} />
                      </div>
                    </motion.div>

                    {/* Call Controls */}
                    <div className="grid grid-cols-3 gap-4 w-full px-4">
                      <div className="flex flex-col items-center gap-1.5">
                        <button 
                          onClick={() => setIsMuted(!isMuted)}
                          className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${isMuted ? 'bg-red-500/20 text-red-400' : 'bg-white/5 text-slate-300 hover:bg-white/10'}`}
                        >
                          {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                        </button>
                        <span className="text-[9px] text-slate-500 font-bold uppercase tracking-tighter">Mute</span>
                      </div>
                      <div className="flex flex-col items-center gap-1.5">
                        <button 
                          onClick={handleDisconnect}
                          className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-red-600 transition-all"
                        >
                          <PhoneOff className="w-5 h-5" />
                        </button>
                        <span className="text-[9px] text-slate-500 font-bold uppercase tracking-tighter">End</span>
                      </div>
                      <div className="flex flex-col items-center gap-1.5">
                        <button className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-slate-300 hover:bg-white/10 transition-all">
                          <Volume2 className="w-5 h-5" />
                        </button>
                        <span className="text-[9px] text-slate-500 font-bold uppercase tracking-tighter">Speaker</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Home Indicator */}
              <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-24 h-1 bg-white/20 rounded-full"></div>
            </div>

            {/* Close Button (to hide phone if declined) */}
            {!isConnected && !isConnecting && isIncomingCall && (
               <button 
                 onClick={() => setIsIncomingCall(false)}
                 className="absolute -top-4 -right-4 w-8 h-8 bg-slate-800 text-slate-400 rounded-full flex items-center justify-center border border-white/10 shadow-xl hover:text-white transition-colors"
               >
                 <X className="w-4 h-4" />
               </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Re-open button if closed */}
      {!isIncomingCall && !isConnected && !isConnecting && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          onClick={() => setIsIncomingCall(true)}
          className="pointer-events-auto bg-blue-600 text-white p-4 rounded-full shadow-2xl hover:bg-blue-700 transition-all border border-blue-500/50 flex items-center gap-3 group"
        >
          <div className="relative">
            <Phone className="w-6 h-6" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-blue-600 animate-pulse"></span>
          </div>
          <span className="font-bold text-sm pr-2">Speak with ICE</span>
        </motion.button>
      )}
    </div>
  );
};
