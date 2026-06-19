import { ChevronRight, TrendingUp } from 'lucide-react';
import { PageHeader } from './shared/PageHeader';
import { Card } from './shared/Card';
import { ProgressBar } from './shared/ProgressBar';

interface StatusScreenProps {
  onNavigate: (screen: string) => void;
}

export function StatusScreen({ onNavigate }: StatusScreenProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader title="Дарья, ваш статус" subtitle="Top Premium">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
          <p className="text-slate-300 text-sm mb-2">Персональные привилегии активны до 31 декабря</p>
          <div className="flex justify-between items-center mb-2">
            <span className="text-white text-sm">Условия выполнены на 78%</span>
            <span className="text-amber-400 font-bold">78%</span>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-2.5">
            <div className="bg-gradient-to-r from-amber-400 to-amber-500 h-2.5 rounded-full" style={{ width: '78%' }}></div>
          </div>
        </div>
      </PageHeader>

      <div className="max-w-md mx-auto px-4 -mt-8">
        <Card
          variant="elevated"
          className="mb-4"
          onClick={() => onNavigate('progress')}
        >
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="bg-slate-100 p-3 rounded-lg">
                <TrendingUp className="text-slate-700" size={24} />
              </div>
              <div>
                <p className="font-bold text-gray-900">Прогресс и условия</p>
                <p className="text-sm text-gray-600">До следующего уровня: 2,4 млн ₽</p>
              </div>
            </div>
            <ChevronRight className="text-gray-400" />
          </div>
        </Card>

        <Card className="mb-4">
          <h2 className="font-bold text-gray-900 mb-4">Ваши лимиты</h2>
          <div className="space-y-4">
            <ProgressBar value={6} max={8} label="Бизнес-залы" valueLabel="6 из 8" />
            <ProgressBar value={2} max={4} label="Трансферы" valueLabel="2 из 4" color="amber" />
            <ProgressBar value={4500} max={10000} label="Рестораны в аэропортах" valueLabel="4 500 ₽ из 10 000 ₽" />
            <div className="flex justify-between items-center pt-2">
              <span className="text-sm text-gray-700">Страховка</span>
              <span className="text-sm font-medium text-emerald-600">Активна</span>
            </div>
          </div>
        </Card>

        <Card
          className="mb-4"
          onClick={() => onNavigate('catalog')}
        >
          <h2 className="font-bold text-gray-900 mb-4">Категории привилегий</h2>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-100 p-4 rounded-xl">
              <p className="font-medium text-gray-900">✈️ Travel</p>
              <p className="text-xs text-gray-600 mt-1">8 привилегий</p>
            </div>
            <div className="bg-slate-100 p-4 rounded-xl">
              <p className="font-medium text-gray-900">💚 Health</p>
              <p className="text-xs text-gray-600 mt-1">5 привилегий</p>
            </div>
            <div className="bg-slate-100 p-4 rounded-xl">
              <p className="font-medium text-gray-900">🎭 Lifestyle</p>
              <p className="text-xs text-gray-600 mt-1">6 привилегий</p>
            </div>
            <div className="bg-slate-100 p-4 rounded-xl">
              <p className="font-medium text-gray-900">💰 Finance</p>
              <p className="text-xs text-gray-600 mt-1">4 привилегии</p>
            </div>
            <div className="bg-slate-100 p-4 rounded-xl col-span-2">
              <p className="font-medium text-gray-900">🎩 Concierge</p>
              <p className="text-xs text-gray-600 mt-1">Персональный сервис 24/7</p>
            </div>
          </div>
        </Card>

        <Card className="mb-4 bg-slate-50">
          <h3 className="font-bold text-gray-900 mb-3">Закрытые предложения</h3>
          <p className="text-sm text-gray-600 mb-4">Персонально для вас</p>
          <div className="space-y-2">
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <p className="text-sm font-medium text-gray-900">Приглашение на инвестиционный брифинг</p>
            </div>
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <p className="text-sm font-medium text-gray-900">Специальный курс валют</p>
            </div>
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <p className="text-sm font-medium text-gray-900">Персональная подборка ресторанов</p>
            </div>
          </div>
        </Card>

        <Card
          className="mb-6"
          onClick={() => onNavigate('manager')}
        >
          <div className="flex justify-between items-center">
            <div>
              <p className="font-bold text-gray-900 mb-1">Ваш менеджер онлайн</p>
              <p className="text-sm text-gray-600">Анна Смирнова</p>
            </div>
            <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors">
              Написать
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}
