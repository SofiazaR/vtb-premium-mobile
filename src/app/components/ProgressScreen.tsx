import { CheckCircle, AlertCircle } from 'lucide-react';
import { PageHeader } from './shared/PageHeader';
import { Card } from './shared/Card';

interface ProgressScreenProps {
  onNavigate: (screen: string) => void;
}

export function ProgressScreen({ onNavigate }: ProgressScreenProps) {
  return (
    <div className="min-h-screen bg-gray-50 pb-6">
      <PageHeader title="Ваш уровень" subtitle="Top Premium">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5">
          <p className="text-slate-300 text-sm mb-4">Статус действует до 31 декабря</p>
          <div className="relative w-32 h-32 mx-auto mb-4">
            <svg className="w-32 h-32 transform -rotate-90">
              <circle cx="64" cy="64" r="56" stroke="#475569" strokeWidth="8" fill="none" />
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="#fbbf24"
                strokeWidth="8"
                fill="none"
                strokeDasharray="351.86"
                strokeDashoffset="77.41"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-white text-3xl font-bold">78%</span>
            </div>
          </div>
          <p className="text-center text-white font-medium">Условия выполнены на 78%</p>
        </div>
      </PageHeader>

      <div className="max-w-md mx-auto px-4 -mt-16">
        <Card variant="elevated" className="mb-4">
          <h2 className="font-bold text-gray-900 mb-4">Условия сохранения статуса</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-3 p-3 bg-emerald-50 rounded-lg">
              <CheckCircle className="text-emerald-600 mt-0.5 flex-shrink-0" size={20} />
              <div className="flex-1">
                <p className="font-medium text-sm text-gray-900">Средний остаток от 10 млн ₽</p>
                <p className="text-xs text-gray-600 mt-1">Текущий остаток: 12,4 млн ₽</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-emerald-50 rounded-lg">
              <CheckCircle className="text-emerald-600 mt-0.5 flex-shrink-0" size={20} />
              <div className="flex-1">
                <p className="font-medium text-sm text-gray-900">Активная премиальная карта</p>
                <p className="text-xs text-gray-600 mt-1">Карта Premium активна</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-amber-50 rounded-lg">
              <AlertCircle className="text-amber-600 mt-0.5 flex-shrink-0" size={20} />
              <div className="flex-1">
                <p className="font-medium text-sm text-gray-900">Оборот по карте от 300 000 ₽ в месяц</p>
                <p className="text-xs text-gray-600 mt-1">Выполнено на 64%: 192 000 ₽</p>
                <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
                  <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: '64%' }}></div>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-emerald-50 rounded-lg">
              <CheckCircle className="text-emerald-600 mt-0.5 flex-shrink-0" size={20} />
              <div className="flex-1">
                <p className="font-medium text-sm text-gray-900">Подключенный инвестиционный счет</p>
                <p className="text-xs text-gray-600 mt-1">Счет активен, баланс: 3,2 млн ₽</p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="mb-4 bg-slate-50">
          <p className="font-bold text-gray-900 mb-2">Что будет, если условия не выполнить?</p>
          <p className="text-sm text-gray-700">Если условия не будут выполнены до 31 декабря, статус изменится на Premium. Часть лимитов будет пересчитана с 1 января.</p>
        </Card>

        <Card variant="premium">
          <h3 className="text-white font-bold mb-3">Следующий уровень — First</h3>
          <p className="text-slate-300 text-sm mb-4">Для перехода необходим остаток от 25 млн ₽</p>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <p className="text-white text-sm font-medium mb-3">Что откроется:</p>
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-amber-400 rounded-full mt-1.5"></div>
                <p className="text-white text-sm">+4 прохода в бизнес-залы</p>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-amber-400 rounded-full mt-1.5"></div>
                <p className="text-white text-sm">Персональный инвестиционный обзор</p>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-amber-400 rounded-full mt-1.5"></div>
                <p className="text-white text-sm">Расширенный консьерж-сервис</p>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-amber-400 rounded-full mt-1.5"></div>
                <p className="text-white text-sm">Приоритетная поддержка 24/7</p>
              </div>
            </div>
          </div>
          <button className="w-full mt-4 bg-white text-slate-900 font-medium py-3 rounded-lg hover:bg-gray-100 transition-colors">
            Посмотреть условия перехода
          </button>
        </Card>
      </div>
    </div>
  );
}
