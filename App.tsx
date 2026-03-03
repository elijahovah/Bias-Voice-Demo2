import React, { useState } from 'react';
import { AgentWidget } from './components/AgentWidget';
import { BackOffice } from './components/BackOffice';
import { AgentState } from './types';

const App: React.FC = () => {
  const [agentState, setAgentState] = useState<AgentState>({
    phase: 'discovery',
    businessProfile: null,
    demoActive: false,
    salesCallBooked: false,
  });
  const [showBackOffice, setShowBackOffice] = useState(false);
  const [customInstruction, setCustomInstruction] = useState<string | undefined>(undefined);

  return (
    <div className="min-h-screen font-sans transition-colors duration-1000 overflow-x-hidden">
      
      {!agentState.demoActive ? (
        // === BLIZZARD AI SOLUTIONS (LANDING PAGE) ===
        <div className="bg-slate-950 text-white min-h-screen flex flex-col relative overflow-hidden">
          
          {/* BACKGROUND VIDEO */}
          <div className="absolute inset-0 z-0">
            <video 
              autoPlay 
              muted 
              loop 
              playsInline
              className="w-full h-full object-cover opacity-40 scale-105 blur-[2px]"
            >
              <source src="https://player.vimeo.com/external/494163967.sd.mp4?s=6955743b00657e2c902c3475c8796f64&profile_id=164&oauth2_token_id=57447761" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-transparent to-slate-950"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-transparent to-transparent"></div>
          </div>

          {/* Nav */}
          <nav className="border-b border-white/5 backdrop-blur-md sticky top-0 z-40 bg-slate-950/40">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(37,99,235,0.4)]">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                </div>
                <span className="text-xl font-bold tracking-tight">Blizzard AI</span>
              </div>
              <div className="hidden md:flex gap-8 text-sm font-medium text-slate-300">
                <a href="#" className="hover:text-white transition-all hover:translate-y-[-1px]">Solutions</a>
                <button 
                  onClick={() => setShowBackOffice(true)} 
                  className="hover:text-blue-400 transition-all hover:translate-y-[-1px] font-semibold"
                >
                  Pricing & Config
                </button>
                <a href="#" className="hover:text-white transition-all hover:translate-y-[-1px]">Enterprise</a>
              </div>
              <button className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-5 py-2 rounded-full text-sm font-bold hover:bg-white hover:text-slate-950 transition-all">
                Get Access
              </button>
            </div>
          </nav>

          {/* Hero */}
          <div className="relative pt-20 pb-32 flex-1 flex items-center z-10">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="animate-in fade-in slide-in-from-left-8 duration-1000">
                <div className="inline-block px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-sm font-semibold mb-6 backdrop-blur-sm">
                  ❄️ Agent ICE: Version 2.5 Live
                </div>
                <h1 className="text-5xl md:text-8xl font-black leading-tight mb-6 tracking-tighter">
                  Voice-First <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 animate-pulse">Intelligence</span>
                </h1>
                <p className="text-xl text-slate-400 mb-8 max-w-lg leading-relaxed font-light">
                  Deploy ultra-realistic voice agents that handle your calls, scheduling, and customer support with cinematic precision.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                   <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-3 rounded-2xl backdrop-blur-xl">
                      <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
                      </span>
                      <span className="text-sm font-medium text-blue-100">Agent ICE is online. Experience the demo ↘</span>
                   </div>
                </div>
              </div>
              
              {/* Terminal Visual */}
              <div className="relative animate-in fade-in zoom-in-95 duration-1000 delay-200">
                 <div className="absolute -inset-4 bg-blue-500/10 blur-3xl rounded-full"></div>
                 <div className="relative bg-slate-900/60 backdrop-blur-2xl rounded-2xl p-6 border border-white/10 shadow-2xl overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-cyan-400"></div>
                    <div className="flex items-center gap-4 mb-6 border-b border-white/5 pb-4">
                       <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-xl shadow-[0_0_20px_rgba(37,99,235,0.5)]">❄️</div>
                       <div>
                          <div className="font-bold text-lg">Agent ICE</div>
                          <div className="text-xs text-blue-400 flex items-center gap-1">
                            <span className="w-1 h-1 bg-blue-400 rounded-full animate-pulse"></span>
                            Neural Processor Active
                          </div>
                       </div>
                    </div>
                    <div className="space-y-4 font-mono">
                       <div className="bg-white/5 p-3 rounded-lg rounded-tl-none text-xs text-slate-300 w-5/6 border border-white/5">
                          <span className="text-blue-400 mr-2">ICE:</span> Greet protocols initialized. Listening for business parameters...
                       </div>
                       <div className="bg-blue-600/20 p-3 rounded-lg rounded-tr-none text-xs text-blue-100 w-3/4 ml-auto border border-blue-500/30">
                          <span className="text-blue-300 mr-2">SYS:</span> Incoming business profile: "Luxury Auto Spa"
                       </div>
                       <div className="bg-white/5 p-3 rounded-lg rounded-tl-none text-xs text-slate-300 w-5/6 border border-white/5">
                          <span className="text-blue-400 mr-2">ICE:</span> Simulation ready. Switching to Receptionist Persona.
                       </div>
                    </div>
                 </div>
              </div>
            </div>
          </div>
          
          <footer className="border-t border-white/5 py-8 text-center text-slate-500 text-sm z-10 bg-slate-950/50 backdrop-blur-md">
             &copy; 2024 Blizzard AI Solutions. Built with Gemini 2.5 & Google Cloud.
          </footer>
        </div>

      ) : (
        // === DYNAMIC CLIENT MOCKUP SITE (LIGHT THEME) ===
        <div className="bg-white min-h-screen text-slate-800 animate-in fade-in duration-700 overflow-x-hidden">
           <nav className="bg-white shadow-sm border-b border-gray-100">
             <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
                <div className="flex items-center gap-2">
                   <div className="w-10 h-10 bg-indigo-600 rounded flex items-center justify-center text-white font-serif font-bold text-xl">
                      {agentState.businessProfile?.name.charAt(0) || 'B'}
                   </div>
                   <div className="text-2xl font-serif font-bold text-gray-900">
                      {agentState.businessProfile?.name || 'Your Business'}
                   </div>
                </div>
                <div className="hidden md:flex gap-6 text-sm font-medium text-gray-600">
                   <a href="#" className="hover:text-indigo-600">Home</a>
                   <a href="#" className="hover:text-indigo-600">Services</a>
                   <a href="#" className="hover:text-indigo-600">About</a>
                   <a href="#" className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">Contact Us</a>
                </div>
             </div>
           </nav>

           <div className="relative bg-gray-900 text-white py-24 px-4 overflow-hidden">
              <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center"></div>
              <div className="max-w-4xl mx-auto text-center relative z-10">
                 <div className="inline-block bg-indigo-500/20 border border-indigo-400/30 backdrop-blur-sm px-4 py-1 rounded-full text-indigo-100 text-sm font-medium mb-6">
                    Professional {agentState.businessProfile?.service || 'Services'}
                 </div>
                 <h1 className="text-4xl md:text-6xl font-bold mb-6">
                   Quality {agentState.businessProfile?.service || 'Service'} You Can Trust.
                 </h1>
                 <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
                   We provide top-tier {agentState.businessProfile?.service.toLowerCase()} solutions starting at just {agentState.businessProfile?.price}.
                   Experience the difference today.
                 </p>
                 <div className="flex justify-center gap-4">
                    <button className="bg-indigo-600 text-white px-8 py-3 rounded font-semibold hover:bg-indigo-700 shadow-lg transition-all">
                       Book Now
                    </button>
                    <button className="bg-white text-gray-900 px-8 py-3 rounded font-semibold hover:bg-gray-100 transition-all">
                       Learn More
                    </button>
                 </div>
              </div>
           </div>

           <div className="py-20 bg-gray-50">
              <div className="max-w-6xl mx-auto px-4">
                 <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-900">Why Choose {agentState.businessProfile?.name}?</h2>
                    <p className="text-gray-600 mt-2">Dedicated to excellence and customer satisfaction.</p>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[1, 2, 3].map((i) => (
                       <div key={i} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                          <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mb-6">
                             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                          </div>
                          <h3 className="text-xl font-bold mb-2">
                             {i === 1 ? 'Expert Team' : i === 2 ? 'Best Pricing' : 'Fast Service'}
                          </h3>
                          <p className="text-gray-600">
                             {i === 1 
                               ? `Our team are experts in ${agentState.businessProfile?.service}.`
                               : i === 2 
                                  ? `Transparent pricing around ${agentState.businessProfile?.price}.`
                                  : 'We value your time and get the job done right.'
                             }
                          </p>
                       </div>
                    ))}
                 </div>
              </div>
           </div>

           <div className="bg-indigo-900 text-white py-16 px-4 text-center">
              <div className="max-w-4xl mx-auto">
                 <div className="text-3xl text-indigo-300 mb-6">★★★★★</div>
                 <blockquote className="text-2xl font-serif italic mb-6 leading-relaxed">
                    "I hired {agentState.businessProfile?.name} and was blown away.
                    Their receptionist was so professional and handled everything instantly!"
                 </blockquote>
                 <cite className="not-italic font-semibold text-indigo-200">— Sarah J., Client</cite>
              </div>
           </div>
        </div>
      )}

      {/* BACK OFFICE CONFIGURATION MODAL */}
      <BackOffice 
        isOpen={showBackOffice} 
        onClose={() => setShowBackOffice(false)}
        onSave={(newPrompt) => {
           setCustomInstruction(newPrompt);
           console.log("Agent ICE: Neural parameters updated.");
        }}
        currentInstruction={customInstruction}
      />

      {/* THE AMBIENT AGENT ICE CONTROLLER */}
      <AgentWidget 
        onStateUpdate={setAgentState} 
        systemInstruction={customInstruction}
      />

    </div>
  );
};

export default App;