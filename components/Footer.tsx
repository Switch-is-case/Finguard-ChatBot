import React from 'react';
import { Bot, Mail, Phone, MapPin, Github, Twitter, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6 text-white">
              <Bot size={28} className="text-primary-400" />
              <span className="font-bold text-2xl tracking-tight">FinGuard</span>
            </div>
            <p className="max-w-sm text-slate-400 leading-relaxed mb-6">
              Современный чат-бот для автоматизации бизнеса и улучшения клиентского опыта. Безопасно, быстро, надежно.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Github size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-bold mb-6">Продукт</h4>
            <ul className="space-y-4">
              <li><a href="#features" className="hover:text-primary-400 transition-colors">Возможности</a></li>
              <li><a href="#use-cases" className="hover:text-primary-400 transition-colors">Кейсы</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Цены</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Документация API</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-6">Контакты</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-primary-400" />
                <a href="mailto:support@finguard.bot" className="hover:text-white">support@finguard.bot</a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-primary-400" />
                <span>+7 (999) 123-45-67</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={16} className="text-primary-400" />
                <span>Astana, Kazakhstan</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <div>&copy; {new Date().getFullYear()} FinGuard Bot. Все права защищены.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-300">Политика конфиденциальности</a>
            <a href="#" className="hover:text-slate-300">Условия использования</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;