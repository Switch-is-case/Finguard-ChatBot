import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, Loader2, RefreshCw, MessageCircle, ExternalLink, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';

const DIFY_CONFIG = {
  baseUrl: 'https://api.dify.ai/v1',
  apiKey: 'app-pq89TAuu08sSPz8pNjIWWBhd',
};

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
}

const ChatIntegration: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: "Привет! Я FinGuard. Чем могу помочь?", sender: 'bot' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [conversationId, setConversationId] = useState<string>(''); // ID для сохранения контекста беседы
  const [error, setError] = useState<string | null>(null);
  
  const chatEndRef = useRef<HTMLDivElement>(null);
  // Генерируем уникальный ID пользователя для сессии (можно сохранять в localStorage)
  const userId = useRef(`user-${Math.random().toString(36).substring(2, 9)}`).current;

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputValue.trim()) return;
    
    // Если ключ не настроен, показываем ошибку (только для разработчика)
    if (DIFY_CONFIG.apiKey === 'YOUR_DIFY_APP_KEY_HERE') {
      alert('Пожалуйста, укажите Dify API Key в файле components/ChatIntegration.tsx');
      return;
    }

    const userText = inputValue;
    const newUserMsg: Message = { id: Date.now(), text: userText, sender: 'user' };
    
    setMessages(prev => [...prev, newUserMsg]);
    setInputValue('');
    setIsTyping(true);
    setError(null);

    try {
      const response = await fetch(`${DIFY_CONFIG.baseUrl}/chat-messages`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${DIFY_CONFIG.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          inputs: {},
          query: userText,
          response_mode: 'blocking', // Можно использовать 'streaming' для потокового ответа
          conversation_id: conversationId,
          user: userId,
        }),
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }

      const data = await response.json();
      
      // Сохраняем ID разговора, чтобы Dify помнил контекст
      if (data.conversation_id) {
        setConversationId(data.conversation_id);
      }

      const botResponseText = data.answer;

      const newBotMsg: Message = { id: Date.now() + 1, text: botResponseText, sender: 'bot' };
      setMessages(prev => [...prev, newBotMsg]);
    } catch (err) {
      console.error(err);
      setError('Ошибка соединения с ботом. Проверьте API Key или подключение.');
      const errorMsg: Message = { 
        id: Date.now() + 1, 
        text: "Извините, произошла ошибка при подключении к серверу.", 
        sender: 'bot' 
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const resetChat = () => {
    setMessages([{ id: Date.now(), text: "Привет! Я FinGuard. Чем могу помочь?", sender: 'bot' }]);
    setConversationId(''); // Сбрасываем контекст в Dify (создастся новый чат)
    setError(null);
  };

  return (
    <section id="demo" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-semibold mb-6 uppercase tracking-wide">
               <span className="w-2 h-2 rounded-full bg-blue-500"></span>
               Live Demo
            </div>
            <h2 className="text-4xl font-bold text-slate-900 mb-6">Попробуйте прямо сейчас</h2>
            <p className="text-lg text-slate-600 mb-8">
              Этот виджет подключен к реальному мозгу <strong>FinGuard (через Dify.ai)</strong>. Задайте вопрос, и бот ответит, используя свою базу знаний и сценарии.
            </p>
            
            <div className="space-y-6 mb-10">
              <div className="p-4 border-l-4 border-primary-500 bg-primary-50 rounded-r-lg">
                <h4 className="font-bold text-slate-900">Интеллектуальные ответы</h4>
                <p className="text-sm text-slate-600 mt-1">Бот понимает контекст диалога и запоминает историю общения.</p>
              </div>
              <div className="p-4 border-l-4 border-purple-500 bg-purple-50 rounded-r-lg">
                <h4 className="font-bold text-slate-900">Мультиканальность</h4>
                <p className="text-sm text-slate-600 mt-1">Единая логика работы для сайта, Telegram и WhatsApp.</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
                <button className="flex items-center justify-center gap-2 bg-[#229ED9] text-white px-6 py-3.5 rounded-xl font-semibold hover:bg-[#1c8bc0] transition-colors shadow-lg shadow-blue-200 transform hover:-translate-y-0.5">
                    <Send size={20} />
                    Telegram Бот
                </button>
                <button className="flex items-center justify-center gap-2 bg-[#25D366] text-white px-6 py-3.5 rounded-xl font-semibold hover:bg-[#20bd5a] transition-colors shadow-lg shadow-green-200 transform hover:-translate-y-0.5">
                    <MessageCircle size={20} />
                    WhatsApp Бот
                </button>
            </div>
            
            <div className="mt-6 flex items-center gap-2 text-sm text-slate-500 hover:text-primary-600 cursor-pointer transition-colors">
                <ExternalLink size={16} />
                <span>Как подключить своего бота?</span>
            </div>
          </div>

          {/* Interactive Widget */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary-100 to-purple-100 rounded-[2rem] transform rotate-3 scale-105 -z-10"></div>
            
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-100 flex flex-col h-[600px]">
                {/* Header */}
                <div className="bg-primary-600 p-4 flex items-center justify-between text-white">
                    <div className="flex items-center gap-3">
                        <div className="bg-white/20 p-1.5 rounded-lg">
                            <Bot size={20} />
                        </div>
                        <div>
                            <div className="font-bold text-sm">FinGuard Bot</div>
                            <div className="flex items-center gap-1 text-xs text-primary-100">
                                <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
                                Powered by Dify AI
                            </div>
                        </div>
                    </div>
                    <button onClick={resetChat} className="text-white/70 hover:text-white transition-colors p-1 hover:bg-white/10 rounded" title="Начать новый диалог">
                        <RefreshCw size={18} />
                    </button>
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50 relative">
                    {/* Warning if API Key is default */}
                    {DIFY_CONFIG.apiKey === 'YOUR_DIFY_APP_KEY_HERE' && (
                      <div className="bg-yellow-50 border border-yellow-200 p-3 rounded-lg flex gap-3 items-start">
                        <AlertTriangle className="text-yellow-600 shrink-0 mt-0.5" size={18} />
                        <div className="text-xs text-yellow-800">
                          <strong>Режим разработчика:</strong> API ключ не установлен. <br/>
                          Откройте код <code>components/ChatIntegration.tsx</code> и замените <code>apiKey</code> на ваш ключ из Dify.
                        </div>
                      </div>
                    )}

                    {messages.map((msg) => (
                        <motion.div 
                            key={msg.id} 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            <div className={`max-w-[85%] p-3.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                                msg.sender === 'user' 
                                ? 'bg-primary-600 text-white rounded-br-none shadow-md shadow-primary-600/10' 
                                : 'bg-white text-slate-700 shadow-sm rounded-bl-none border border-slate-100'
                            }`}>
                                {msg.text}
                            </div>
                        </motion.div>
                    ))}
                    
                    {isTyping && (
                        <div className="flex justify-start">
                             <div className="bg-white p-3 rounded-2xl rounded-bl-none shadow-sm border border-slate-100 flex gap-1 items-center h-10">
                                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
                                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></span>
                                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></span>
                             </div>
                        </div>
                    )}
                    
                    {error && (
                       <div className="text-center text-xs text-red-500 mt-2 bg-red-50 p-2 rounded">
                          {error}
                       </div>
                    )}
                    <div ref={chatEndRef} />
                </div>

                {/* Input Area */}
                <form onSubmit={handleSendMessage} className="p-4 bg-white border-t border-slate-100 flex gap-2 relative z-10">
                    <input 
                        type="text" 
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="Введите сообщение..."
                        disabled={isTyping}
                        className="flex-1 bg-slate-100 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary-500 focus:outline-none transition-all placeholder:text-slate-400 disabled:opacity-70"
                    />
                    <button 
                        type="submit" 
                        disabled={!inputValue.trim() || isTyping}
                        className="bg-primary-600 text-white p-3 rounded-xl hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-primary-600/20 active:scale-95 flex items-center justify-center w-12"
                    >
                        {isTyping ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
                    </button>
                </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ChatIntegration;