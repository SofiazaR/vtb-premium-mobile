import { ChevronRight, TrendingUp } from 'lucide-react';
import { Card } from './shared/Card';

interface MainScreenProps {
  onNavigate: (screen: string) => void;
}

export function MainScreen({ onNavigate }: MainScreenProps) {
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-md mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold mb-1 text-gray-900">Добрый день, Дарья</h1>
          <p className="text-gray-600">Ваши счета и карты</p>
        </div>

        <Card className="mb-4">
          <p className="text-sm text-gray-600 mb-1">Общий баланс</p>
          <p className="text-3xl font-bold text-gray-900">12 450 320 ₽</p>
        </Card>

        <Card
          variant="premium"
          className="mb-4"
          onClick={() => onNavigate('status')}
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-slate-400 text-sm mb-1">Ваш статус</p>
              <p className="text-white text-2xl font-bold">Top Premium</p>
            </div>
            <ChevronRight className="text-slate-400" size={24} />
          </div>

          <div className="mb-4">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-slate-400">Условия выполнены на 78%</span>
              <span className="text-white font-medium">78%</span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-2">
              <div className="bg-gradient-to-r from-amber-400 to-amber-500 h-2 rounded-full" style={{ width: '78%' }}></div>
            </div>
            <p className="text-slate-400 text-sm mt-2">До следующего уровня: 2,4 млн ₽</p>
          </div>

          <div className="border-t border-slate-700 pt-4">
            <p className="text-slate-400 text-sm mb-3">Доступно сегодня:</p>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-amber-400 rounded-full"></div>
                <span className="text-white text-sm">6 проходов в бизнес-залы</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-amber-400 rounded-full"></div>
                <span className="text-white text-sm">2 трансфера</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-amber-400 rounded-full"></div>
                <span className="text-white text-sm">Персональный менеджер</span>
              </div>
            </div>
          </div>

          <button className="w-full mt-4 bg-white text-slate-900 font-medium py-3 rounded-xl hover:bg-gray-100 transition-colors">
            Открыть привилегии
          </button>
        </Card>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <Card>
            <p className="text-sm text-gray-600 mb-1">Карта Premium</p>
            <p className="font-bold text-gray-900">•••• 4892</p>
          </Card>
          <Card>
            <p className="text-sm text-gray-600 mb-1">Накопления</p>
            <p className="font-bold text-gray-900">3 240 000 ₽</p>
          </Card>
        </div>

        <Card>
          <div className="flex items-center justify-between mb-3">
            <p className="font-bold text-gray-900">Последние операции</p>
            <TrendingUp size={20} className="text-gray-400" />
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm font-medium text-gray-900">Перевод</p>
                <p className="text-xs text-gray-500">Сегодня, 14:23</p>
              </div>
              <p className="font-medium text-red-600">-15 000 ₽</p>
            </div>
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm font-medium text-gray-900">Зачисление</p>
                <p className="text-xs text-gray-500">Вчера, 09:15</p>
              </div>
              <p className="font-medium text-emerald-600">+450 000 ₽</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
