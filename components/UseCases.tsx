import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const UseCases: React.FC = () => {
  const cases = [
    {
      title: "Техническая поддержка",
      description: "Разгрузите операторов первой линии. Бот ответит на частые вопросы, поможет сбросить пароль или настроить учетную запись.",
      points: ["Снижение нагрузки на 40%", "Мгновенный ответ", "Эскалация сложных тикетов"]
    },
    {
      title: "Финансовые операции",
      description: "Пользователи могут узнавать баланс, курсы валют, историю транзакций и даже совершать переводы прямо в чате.",
      points: ["Безопасная авторизация", "Запрос выписок", "Уведомления о тратах"]
    },
    {
      title: "Онбординг клиентов",
      description: "Проведите нового пользователя через процесс регистрации и знакомства с продуктом в интерактивном формате.",
      points: ["Пошаговые инструкции", "Сбор документов", "Повышение конверсии"]
    }
  ];

  return (
    <section id="use-cases" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <span className="text-primary-600 font-semibold tracking-wider uppercase text-sm">Применение</span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">Как FinGuard помогает бизнесу</h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {cases.map((item, index) => (
            <div key={index} className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="h-2 w-12 bg-primary-500 rounded-full mb-6"></div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{item.title}</h3>
              <p className="text-slate-600 mb-8">{item.description}</p>
              <ul className="space-y-3">
                {item.points.map((point, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-700">
                    <CheckCircle2 className="text-green-500 shrink-0 mt-0.5" size={18} />
                    <span className="text-sm font-medium">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;