import React, { useEffect, useRef } from 'react';
import { LogMessage } from '../types';

interface LogViewerProps {
  logs: LogMessage[];
}

const LogViewer: React.FC<LogViewerProps> = ({ logs }) => {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-200 p-4 overflow-y-auto h-64 md:h-auto scrollbar-hide">
      <h3 className="text-sm font-semibold text-slate-500 mb-4 sticky top-0 bg-white pb-2 border-b">Live Transcript</h3>
      <div className="space-y-3">
        {logs.map((log, i) => (
          <div key={i} className={`flex ${log.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-3 rounded-lg text-sm ${
              log.role === 'user' 
                ? 'bg-blue-600 text-white rounded-tr-none' 
                : log.role === 'system'
                  ? 'bg-slate-100 text-slate-500 text-xs italic w-full text-center'
                  : 'bg-slate-100 text-slate-800 rounded-tl-none'
            }`}>
              {log.text}
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>
    </div>
  );
};

export default LogViewer;