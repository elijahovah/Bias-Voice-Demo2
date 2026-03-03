import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';
import { createBlob, decode, decodeAudioData } from './audioUtils';
import { ConnectionState, LogMessage, AgentState } from '../types';
import { 
  startDemoTool, 
  bookSalesCallTool, 
  endDemoTool, 
  ICE_SYSTEM_INSTRUCTION 
} from './iceConfig';

export class LiveClient {
  private ai: GoogleGenAI;
  private inputAudioContext: AudioContext | null = null;
  private outputAudioContext: AudioContext | null = null;
  private session: any = null;
  private nextStartTime = 0;
  private sources = new Set<AudioBufferSourceNode>();
  
  public onStateChange: (state: ConnectionState) => void = () => {};
  public onLog: (message: LogMessage) => void = () => {};
  public onAgentUpdate: (update: Partial<AgentState>) => void = () => {};
  public onAudioLevel: (level: number) => void = () => {};

  constructor(apiKey: string) {
    this.ai = new GoogleGenAI({ apiKey });
  }

  async connect(config?: { systemInstruction?: string }) {
    this.onStateChange(ConnectionState.CONNECTING);
    this.nextStartTime = 0;

    try {
      this.inputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      this.outputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      const source = this.inputAudioContext.createMediaStreamSource(stream);
      const analyzer = this.inputAudioContext.createAnalyser();
      analyzer.fftSize = 256;
      source.connect(analyzer);

      const scriptProcessor = this.inputAudioContext.createScriptProcessor(4096, 1, 1);
      scriptProcessor.onaudioprocess = (e) => {
        if (!this.session) return;
        const inputData = e.inputBuffer.getChannelData(0);
        const pcmBlob = createBlob(inputData);
        Promise.resolve(this.session).then(session => {
            session.sendRealtimeInput({ media: pcmBlob });
        });

        const dataArray = new Uint8Array(analyzer.frequencyBinCount);
        analyzer.getByteFrequencyData(dataArray);
        const avg = dataArray.reduce((a, b) => a + b) / dataArray.length;
        this.onAudioLevel(avg / 255);
      };

      source.connect(scriptProcessor);
      scriptProcessor.connect(this.inputAudioContext.destination);

      const sessionPromise = this.ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-12-2025',
        config: {
          responseModalities: [Modality.AUDIO],
          systemInstruction: config?.systemInstruction || ICE_SYSTEM_INSTRUCTION,
          tools: [{ functionDeclarations: [startDemoTool, bookSalesCallTool, endDemoTool] }],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } } // Kore sounds professional
          },
          inputAudioTranscription: {},
          outputAudioTranscription: {}
        },
        callbacks: {
          onopen: () => {
            this.onStateChange(ConnectionState.CONNECTED);
            this.onLog({ role: 'system', text: 'Agent ICE Connected', timestamp: new Date() });
          },
          onmessage: (msg: LiveServerMessage) => this.handleMessage(msg, sessionPromise),
          onclose: () => {
            this.onStateChange(ConnectionState.DISCONNECTED);
          },
          onerror: (err) => {
            console.error(err);
            this.onStateChange(ConnectionState.ERROR);
          }
        }
      });
      
      this.session = await sessionPromise;

    } catch (error) {
      console.error("Connection failed", error);
      this.onStateChange(ConnectionState.ERROR);
    }
  }

  private async handleMessage(message: LiveServerMessage, sessionPromise: Promise<any>) {
    if (message.serverContent?.inputTranscription) {
       this.onLog({ role: 'user', text: message.serverContent.inputTranscription.text, timestamp: new Date() });
    }
    if (message.serverContent?.outputTranscription) {
        this.onLog({ role: 'model', text: message.serverContent.outputTranscription.text, timestamp: new Date() });
    }

    const audioString = message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
    if (audioString && this.outputAudioContext) {
      const audioBuffer = await decodeAudioData(
        decode(audioString),
        this.outputAudioContext,
        24000,
        1
      );
      this.nextStartTime = Math.max(this.nextStartTime, this.outputAudioContext.currentTime);
      const source = this.outputAudioContext.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(this.outputAudioContext.destination);
      source.start(this.nextStartTime);
      this.nextStartTime += audioBuffer.duration;
      this.sources.add(source);
      source.onended = () => this.sources.delete(source);
    }

    if (message.toolCall) {
      const responses: any[] = [];
      for (const fc of message.toolCall.functionCalls) {
        let result: any = { status: 'ok' };
        const args = fc.args as any;

        if (fc.name === 'start_demo_simulation') {
          this.onAgentUpdate({ 
            phase: 'demo',
            demoActive: true,
            businessProfile: {
              name: args.businessName,
              service: args.serviceName,
              price: args.pricePoint
            }
          });
          result = { status: 'demo_started' };
        } 
        else if (fc.name === 'end_demo_simulation') {
          this.onAgentUpdate({ 
            phase: 'sales',
            demoActive: false
          });
          result = { status: 'demo_ended', feedback: 'Transitioning back to sales agent.' };
        }
        else if (fc.name === 'book_sales_call') {
          this.onAgentUpdate({ salesCallBooked: true });
          result = { status: 'booked', confirmation: 'Meeting request sent to calendar API.' };
        }

        responses.push({
          id: fc.id,
          name: fc.name,
          response: { result }
        });
      }
      const session = await sessionPromise;
      session.sendToolResponse({ functionResponses: responses });
    }
  }

  disconnect() {
    if (this.session) {
        try { (this.session as any).close(); } catch(e) {}
    }
    this.inputAudioContext?.close();
    this.outputAudioContext?.close();
    this.sources.forEach(s => s.stop());
    this.sources.clear();
    this.onStateChange(ConnectionState.DISCONNECTED);
  }
}