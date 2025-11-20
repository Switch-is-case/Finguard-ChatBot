import React from 'react';
import { Clock, Globe, Layout, Database, MessageCircle, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: <Clock size={24} />,
    title: "Ответы 24/7",
    description: "Бот работает без перерывов и выходных, обеспечивая мгновенную реакцию на запросы клиентов в любое время суток."
  },
  {
    icon: <Globe size={24} />,
    title: "Мультиязычность",
    description: "Автоматическое определение языка пользователя и ответы на 50+ языках мира без задержек."
  },
  {
    icon: <Database size={24} />,
    title: "Интеграция с API",
    description: "Легко подключается к вашей CRM, базе данных или платежной системе для предоставления персонализированных данных."
  },
  {
    icon: <MessageCircle size={24} />,
    title: "Умные сценарии",
    description: "Гибкая настройка диалоговых веток для поддержки, продаж или сбора обратной связи."
  }
];

const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Все, что нужно для автоматизации</h2>
          <p className="text-lg text-slate-600">FinGuard Bot объединяет передовые технологии обработки языка и надежность финансовых инструментов.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group p-8 rounded-2xl border border-slate-100 bg-white hover:border-primary-100 hover:shadow-xl hover:shadow-primary-900/5 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center text-primary-600 mb-6 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;