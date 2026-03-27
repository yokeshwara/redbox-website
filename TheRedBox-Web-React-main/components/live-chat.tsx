'use client';

import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Minimize2, Clock } from 'lucide-react';

interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'support';
  timestamp: Date;
}

interface QuickReply {
  id: string;
  text: string;
  response: string;
}

const quickReplies: QuickReply[] = [
  {
    id: '1',
    text: 'Reservation Help',
    response: 'I can help you with making, modifying, or canceling a reservation. What would you like to do?'
  },
  {
    id: '2',
    text: 'Menu Questions',
    response: 'Ask me anything about our menu, pricing, dietary options, or ingredients!'
  },
  {
    id: '3',
    text: 'Delivery Status',
    response: 'I can help track your order. What\'s your order number?'
  },
  {
    id: '4',
    text: 'Complaints',
    response: 'I\'m sorry to hear about your experience. Our team will help resolve this immediately.'
  }
];

export function LiveChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      text: 'Hello! Welcome to The Red Box. How can we help you today? 👋',
      sender: 'support',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [showQuickReplies, setShowQuickReplies] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (inputValue.trim()) {
      const newMessage: ChatMessage = {
        id: Date.now().toString(),
        text: inputValue,
        sender: 'user',
        timestamp: new Date()
      };
      setMessages([...messages, newMessage]);
      setInputValue('');
      setShowQuickReplies(false);

      // Simulate support response
      setTimeout(() => {
        const supportMessage: ChatMessage = {
          id: (Date.now() + 1).toString(),
          text: 'Thanks for your message! Our support team will get back to you shortly. Is there anything else I can help with?',
          sender: 'support',
          timestamp: new Date()
        };
        setMessages(prev => [...prev, supportMessage]);
      }, 1500);
    }
  };

  const handleQuickReply = (reply: QuickReply) => {
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: reply.text,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setShowQuickReplies(false);

    // Simulate support response
    setTimeout(() => {
      const supportMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: reply.response,
        sender: 'support',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, supportMessage]);
    }, 1000);
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-red-600 text-white rounded-full p-4 shadow-elegant-lg hover:bg-red-700 hover-shadow-xl transition-all hover-scale"
        aria-label="Open chat"
      >
        <MessageCircle size={24} />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 w-96 max-w-[calc(100vw-1.5rem)] rounded-2xl shadow-elegant-xl overflow-hidden bg-white flex flex-col max-h-[80vh] animate-fade-in-up">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-600 to-red-700 text-white p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
          <div>
            <h3 className="font-bold text-lg">The Red Box Support</h3>
            <p className="text-xs text-red-100 flex items-center gap-1">
              <Clock size={12} />
              Usually replies within 2 mins
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="hover:bg-red-500 p-2 rounded-lg transition-smooth"
            aria-label="Minimize"
          >
            <Minimize2 size={18} />
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="hover:bg-red-500 p-2 rounded-lg transition-smooth"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-4 py-3 rounded-2xl transition-smooth ${
                    message.sender === 'user'
                      ? 'bg-red-600 text-white rounded-br-none shadow-elegant-md'
                      : 'bg-white text-gray-900 rounded-bl-none shadow-elegant-md border border-gray-200'
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                  <p className={`text-xs mt-1 ${message.sender === 'user' ? 'text-red-100' : 'text-gray-500'}`}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
            {showQuickReplies && messages.length <= 1 && (
              <div className="space-y-2">
                <p className="text-xs font-semibold text-gray-600 px-2">Quick Replies:</p>
                {quickReplies.map(reply => (
                  <button
                    key={reply.id}
                    onClick={() => handleQuickReply(reply)}
                    className="w-full text-left bg-white border border-gray-300 rounded-lg px-3 py-2 text-xs hover:bg-red-50 hover:border-red-300 transition-smooth text-gray-900 font-medium"
                  >
                    {reply.text}
                  </button>
                ))}
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 bg-white border-t border-gray-200 flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type your message..."
              className="flex-1 border-2 border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-red-600 transition-smooth text-sm"
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputValue.trim()}
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-smooth disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send size={18} />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
