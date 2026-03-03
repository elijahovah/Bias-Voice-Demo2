import { GoogleGenAI, Chat } from '@google/genai';
import { LogMessage, AgentState } from '../types';
import { 
  startDemoTool, 
  bookSalesCallTool, 
  endDemoTool, 
  ICE_SYSTEM_INSTRUCTION 
} from './iceConfig';

export class ChatClient {
  private ai: GoogleGenAI;
  private chat: Chat;
  
  public onLog: (message: LogMessage) => void = () => {};
  public onAgentUpdate: (update: Partial<AgentState>) => void = () => {};

  constructor(apiKey: string) {
    this.ai = new GoogleGenAI({ apiKey });
    this.chat = this.ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: ICE_SYSTEM_INSTRUCTION,
        tools: [{ functionDeclarations: [startDemoTool, bookSalesCallTool, endDemoTool] }],
      },
    });
  }

  async start() {
     try {
       // Seed the conversation
       const response = await this.chat.sendMessage({ message: "Hello! Please greet the customer and ask about their business." });
       if (response.text) {
         this.onLog({ role: 'model', text: response.text, timestamp: new Date() });
       }
     } catch (e) {
       console.error("Failed to start chat", e);
     }
  }

  async sendMessage(text: string) {
    this.onLog({ role: 'user', text, timestamp: new Date() });

    try {
      let response = await this.chat.sendMessage({ message: text });
      
      let maxTurns = 5;
      while (response.functionCalls && response.functionCalls.length > 0 && maxTurns > 0) {
          maxTurns--;
          const functionResponses = [];
          
          for (const call of response.functionCalls) {
              let result: any = { status: 'ok' };
              const args = call.args as any;

              if (call.name === 'start_demo_simulation') {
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
              } else if (call.name === 'end_demo_simulation') {
                  this.onAgentUpdate({ phase: 'sales', demoActive: false });
                  result = { status: 'demo_ended' };
              } else if (call.name === 'book_sales_call') {
                  this.onAgentUpdate({ salesCallBooked: true });
                  result = { status: 'booked' };
              }

              functionResponses.push({
                  name: call.name,
                  response: { result }
              });
          }

          const parts = functionResponses.map(r => ({ functionResponse: r }));
          response = await this.chat.sendMessage({ message: parts });
      }

      if (response.text) {
          this.onLog({ role: 'model', text: response.text, timestamp: new Date() });
      }
    } catch (error) {
      console.error("Chat error:", error);
      this.onLog({ role: 'system', text: 'Error processing message.', timestamp: new Date() });
    }
  }
}