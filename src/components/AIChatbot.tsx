import React, { useState, useRef, useEffect } from 'react';
import { InputData } from '../lib/ai/types';
import { getIndustryInsights } from '../lib/ai/market-intelligence';

interface ChatMessage {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

interface AIChatbotProps {
  userData?: InputData;
  onClose: () => void;
  isOpen: boolean;
}

export default function AIChatbot({ userData, onClose, isOpen }: AIChatbotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      text: "👋 Hi! I'm your AI business advisor. I can help you with business questions, market insights, and strategic guidance. What would you like to know?",
      isBot: true,
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateAIResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    // Business advice responses
    if (message.includes('marketing') || message.includes('promote')) {
      return "🎯 For Pakistani market, I recommend starting with:\n\n1. **WhatsApp Business** - Most effective for direct customer communication\n2. **Facebook & Instagram ads** - Target specific demographics\n3. **Local partnerships** - Build trust through community connections\n4. **Content marketing** - Share valuable insights to build authority\n\nWhat's your target audience and budget for marketing?";
    }
    
    if (message.includes('funding') || message.includes('investment')) {
      return "💰 Funding options in Pakistan:\n\n1. **Angel investors** - Through platforms like Oraan, Tez Financial\n2. **Venture Capital** - Lakson Venture Capital, Sarmayacar\n3. **Government schemes** - SMEDA loans, Youth Business Loans\n4. **Crowdfunding** - Local platforms like Sadapay, Oraan\n\nPrepare a solid business plan and financial projections. Would you like help with that?";
    }
    
    if (message.includes('competition') || message.includes('competitor')) {
      const industry = userData?.industry || 'your industry';
      return `🏢 Competitive analysis for ${industry}:\n\n1. **Research thoroughly** - Use tools like SimilarWeb, social media analysis\n2. **Find gaps** - What are competitors missing?\n3. **Pricing strategy** - Position yourself strategically\n4. **Unique value** - What makes you different?\n\nI can help analyze your specific competitive landscape. What industry are you in?`;
    }
    
    if (message.includes('team') || message.includes('hiring')) {
      return "👥 Building your team in Pakistan:\n\n1. **Start small** - Hire only essential roles first\n2. **Local talent** - Use Rozee.pk, LinkedIn, university connections\n3. **Remote work** - Access talent from other cities\n4. **Equity options** - Attract talent with equity compensation\n\nWhat roles are you looking to fill first?";
    }
    
    if (message.includes('legal') || message.includes('registration')) {
      return "📋 Business registration in Pakistan:\n\n1. **SECP registration** - Company/LLP registration\n2. **Tax registration** - NTN, sales tax if applicable\n3. **Trademark** - Protect your brand early\n4. **Contracts** - Terms of service, privacy policy\n\nConsult with a local lawyer for specific requirements. Need help with business structure decisions?";
    }
    
    if (message.includes('technology') || message.includes('app') || message.includes('website')) {
      return "💻 Tech development in Pakistan:\n\n1. **Local developers** - Cost-effective, good quality\n2. **No-code tools** - Bubble, Webflow for rapid prototyping\n3. **Cloud services** - AWS, Google Cloud have local presence\n4. **Payment integration** - JazzCash, EasyPaisa, Stripe\n\nWhat type of technology solution do you need?";
    }
    
    if (message.includes('revenue') || message.includes('pricing')) {
      return "💵 Revenue model strategies:\n\n1. **Subscription** - Recurring revenue, predictable income\n2. **Transaction fees** - Percentage of each transaction\n3. **Freemium** - Free basic, paid premium features\n4. **Service-based** - One-time or project-based pricing\n\nWhat's your current business model? I can suggest optimal pricing strategies.";
    }
    
    if (message.includes('pakistan') || message.includes('local market')) {
      return "🇵🇰 Pakistani market insights:\n\n1. **Mobile-first** - 54% internet penetration, mostly mobile\n2. **Trust-based** - Relationships and referrals crucial\n3. **Price-sensitive** - Value for money is key\n4. **Cash-preferred** - Though digital payments growing rapidly\n\nWhich city are you targeting? Different cities have different preferences.";
    }
    
    if (message.includes('help') || message.includes('what can you do')) {
      return "🤖 I can help you with:\n\n• **Business strategy** and planning\n• **Market analysis** and competitor research\n• **Financial projections** and funding advice\n• **Marketing strategies** for Pakistani market\n• **Technology decisions** and development\n• **Legal and regulatory** guidance\n• **Team building** and hiring\n• **Growth strategies** and scaling\n\nJust ask me anything about your business!";
    }
    
    // Default response
    return "🤔 That's an interesting question! Based on Pakistani market conditions, I'd recommend focusing on:\n\n1. **Validate your idea** first with potential customers\n2. **Start lean** - minimum viable approach\n3. **Build local partnerships** for credibility\n4. **Focus on customer relationships** over everything else\n\nCould you provide more specific details about your situation? I'd love to give you more targeted advice!";
  };

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: inputText,
      isBot: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI thinking delay
    setTimeout(() => {
      const aiResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: generateAIResponse(inputText),
        isBot: true,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-6 right-6 w-96 h-[600px] bg-gradient-to-br from-gray-900/95 via-purple-900/20 to-gray-900/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-purple-500/30 flex flex-col z-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-purple-700 p-6 rounded-t-3xl flex justify-between items-center border-b border-purple-400/30">
        <div className="flex items-center space-x-4">
          <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center shadow-lg">
            👑
          </div>
          <div>
            <h3 className="font-bold text-white text-lg">VIP AI Business Advisor</h3>
            <div className="text-sm text-purple-100 flex items-center">
              <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
              Premium • Ready to assist
            </div>
          </div>
        </div>
        <button
          onClick={onClose}
          className="text-white hover:text-purple-200 text-2xl font-bold hover:bg-white/10 rounded-lg w-8 h-8 flex items-center justify-center transition-all"
        >
          ×
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
          >
            <div
              className={`max-w-[80%] p-3 rounded-lg ${
                message.isBot
                  ? 'bg-gray-700 text-white'
                  : 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
              }`}
            >
              <div className="text-sm whitespace-pre-line">{message.text}</div>
              <div className="text-xs opacity-70 mt-1">
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-gray-700 p-3 rounded-lg">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-purple-500/20 bg-gradient-to-r from-gray-900/50 to-purple-900/20 backdrop-blur rounded-b-3xl">
        <div className="flex space-x-3">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask your VIP business advisor..."
            className="flex-1 p-4 bg-gray-800/80 backdrop-blur border border-purple-500/30 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-400/50 focus:border-purple-400 transition-all"
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputText.trim() || isTyping}
            className="px-6 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl hover:from-purple-500 hover:to-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg"
          >
            �
          </button>
        </div>
        
        {/* Quick suggestions */}
        <div className="flex flex-wrap gap-2 mt-3">
          {['💰 Funding strategies', '📈 Market insights', '⚖️ Legal guidance', '🚀 Tech solutions'].map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => setInputText(suggestion)}
              className="px-3 py-2 text-xs bg-purple-600/20 hover:bg-purple-500/30 rounded-full text-purple-200 border border-purple-500/30 transition-all backdrop-blur"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}