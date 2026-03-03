import React, { useState } from 'react';
import { ICE_SYSTEM_INSTRUCTION } from '../services/iceConfig';

interface BackOfficeProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (instruction: string) => void;
  currentInstruction?: string;
}

export const BackOffice: React.FC<BackOfficeProps> = ({ isOpen, onClose, onSave, currentInstruction }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [instruction, setInstruction] = useState(currentInstruction || ICE_SYSTEM_INSTRUCTION);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-6 flex justify-between items-center">
            <h2 className="text-xl font-bold flex items-center gap-2">
                <span className="text-blue-400">❖</span> Blizzard Back Office
            </h2>
            <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto bg-slate-50 p-8">
            {!isLoggedIn ? (
                <div className="flex flex-col items-center justify-center h-full py-12">
                    <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-6">
                        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">Restricted Access</h3>
                    <p className="text-slate-500 mb-8 text-center max-w-md">Please sign in to access the Agent Configuration console.</p>
                    
                    <button 
                        onClick={() => setIsLoggedIn(true)}
                        className="flex items-center gap-3 bg-white border border-slate-300 px-6 py-3 rounded-lg text-slate-700 font-medium shadow-sm hover:bg-slate-50 transition-all hover:shadow-md"
                    >
                        <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
                        Sign in with Google
                    </button>
                </div>
            ) : (
                <div className="space-y-6">
                    <div>
                        <h3 className="text-lg font-bold text-slate-900 mb-1">Agent Programming</h3>
                        <p className="text-sm text-slate-500 mb-4">Modify the core system instructions to change the agent's persona, rules, and call handling logic.</p>
                        
                        <div className="relative">
                            <textarea 
                                value={instruction}
                                onChange={(e) => setInstruction(e.target.value)}
                                className="w-full h-96 p-4 rounded-lg border border-slate-300 font-mono text-sm leading-relaxed bg-slate-900 text-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                spellCheck={false}
                            />
                            <div className="absolute top-2 right-2 bg-slate-800 text-xs text-slate-400 px-2 py-1 rounded">
                                System Prompt
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
                        <button onClick={onClose} className="px-5 py-2 text-slate-600 font-medium hover:bg-slate-100 rounded-lg">
                            Cancel
                        </button>
                        <button 
                            onClick={() => { onSave(instruction); onClose(); }}
                            className="px-5 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 shadow-lg shadow-blue-500/30 transition-all"
                        >
                            Save Configuration
                        </button>
                    </div>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};