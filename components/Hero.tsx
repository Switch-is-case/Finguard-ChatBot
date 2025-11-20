import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MessageSquare, ShieldCheck, Zap, Bot } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-gradient-to-b from-primary-50/50 to-white">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-primary-200 rounded-full blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-blue-300 rounded-full blur-3xl opacity-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-xs font-semibold mb-6 uppercase tracking-wide">
              <span className="w-2 h-2 rounded-full bg-primary-600 animate-ping"></span>
              FinGuard Bot v2.0
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
              Умный чат-бот для <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-blue-400">
                мгновенной помощи
              </span>
            </h1>
            <p className="text-lg text-slate-600 mb-8 max-w-lg leading-relaxed">
              Автоматизируйте поддержку, получайте финансовые сводки и решайте вопросы клиентов 24/7 с помощью искусственного интеллекта.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#demo"
                className="inline-flex justify-center items-center gap-2 bg-primary-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-primary-700 transition-all shadow-lg shadow-primary-600/30 hover:shadow-primary-600/50 transform hover:-translate-y-1"
              >
                Запустить чат <ArrowRight size={18} />
              </a>
              <a
                href="#features"
                className="inline-flex justify-center items-center gap-2 bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-xl font-semibold hover:bg-slate-50 transition-all"
              >
                Узнать больше
              </a>
            </div>

            <div className="mt-10 flex items-center gap-6 text-slate-500 text-sm font-medium">
              <div className="flex items-center gap-2">
                <ShieldCheck size={18} className="text-primary-600" />
                <span>Безопасно</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap size={18} className="text-primary-600" />
                <span>Быстро</span>
              </div>
            </div>
          </motion.div>

          {/* Right Visual (Mock Chat Interface) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            <div className="relative mx-auto w-[350px] bg-white rounded-[2.5rem] shadow-2xl border-8 border-slate-900 overflow-hidden">
                {/* Screen Top Bar */}
                <div className="h-8 bg-slate-900 w-full absolute top-0 left-0 z-20 flex justify-center">
                    <div className="h-4 w-32 bg-black rounded-b-xl"></div>
                </div>

                {/* Chat Screen Content */}
                <div className="bg-slate-50 h-[600px] pt-12 pb-20 px-4 flex flex-col justify-end gap-4">
                  
                  {/* Message 1 (Bot) */}
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                    className="flex items-end gap-2"
                  >
                    <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-600">
                        <Bot size={16} />
                    </div>
                    <div className="bg-white p-3 rounded-2xl rounded-bl-none shadow-sm text-sm text-slate-700 max-w-[80%]">
                        Здравствуйте! Я FinGuard. Чем могу помочь сегодня?
                    </div>
                  </motion.div>

                   {/* Message 2 (User) */}
                   <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2 }}
                    className="flex items-end gap-2 flex-row-reverse"
                  >
                    <div className="bg-primary-600 p-3 rounded-2xl rounded-br-none shadow-sm text-sm text-white max-w-[80%]">
                        Какой у меня баланс на счете?
                    </div>
                  </motion.div>

                   {/* Message 3 (Bot) */}
                   <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 3.5 }}
                    className="flex items-end gap-2"
                  >
                    <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-600">
                        <Bot size={16} />
                    </div>
                    <div className="bg-white p-3 rounded-2xl rounded-bl-none shadow-sm text-sm text-slate-700 max-w-[80%]">
                        Ваш текущий баланс: <strong>124,500 ₸</strong>. Хотите посмотреть выписку?
                    </div>
                  </motion.div>
                  
                   {/* Typing Indicator */}
                   <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 4.5 }}
                    className="flex items-end gap-2"
                  >
                     <div className="w-8 h-8 rounded-full bg-transparent"></div>
                     <div className="flex gap-1 pl-2">
                        <span className="w-2 h-2 bg-slate-300 rounded-full animate-bounce"></span>
                        <span className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></span>
                        <span className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></span>
                     </div>
                  </motion.div>

                </div>

                {/* Input Area */}
                <div className="absolute bottom-0 left-0 w-full bg-white p-4 border-t border-slate-100">
                    <div className="flex items-center gap-2 bg-slate-100 rounded-full px-4 py-2">
                        <div className="flex-1 text-xs text-slate-400">Напишите сообщение...</div>
                        <div className="bg-primary-600 rounded-full p-1.5 text-white">
                            <ArrowRight size={12} />
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Floating decorative elements */}
            <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute top-20 -right-10 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 z-30"
            >
                <div className="flex items-center gap-3">
                    <div className="bg-green-100 p-2 rounded-lg text-green-600"><ShieldCheck size={20} /></div>
                    <div>
                        <div className="text-xs text-slate-500">Статус системы</div>
                        <div className="text-sm font-bold text-slate-800">Активна</div>
                    </div>
                </div>
            </motion.div>

            <motion.div 
                animate={{ y: [0, 15, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-32 -left-10 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 z-30"
            >
                <div className="flex items-center gap-3">
                    <div className="bg-blue-100 p-2 rounded-lg text-blue-600"><MessageSquare size={20} /></div>
                    <div>
                        <div className="text-xs text-slate-500">Ответов сегодня</div>
                        <div className="text-sm font-bold text-slate-800">1,240+</div>
                    </div>
                </div>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;