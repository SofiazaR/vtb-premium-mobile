import { TrendingUp, Calendar } from 'lucide-react';
import { PageHeader } from './shared/PageHeader';
import { Card } from './shared/Card';
import { ProgressBar } from './shared/ProgressBar';

interface BenefitsScreenProps {
  onNavigate: (screen: string) => void;
}

export function BenefitsScreen({ onNavigate }: BenefitsScreenProps) {
  return (
    <div className="min-h-screen bg-gray-50 pb-6">
      <PageHeader title="Ваша выгода">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
          <p className="text-slate-300 text-sm mb-2">За май 2026</p>
          <p className="text-white text-4xl font-bold mb-4">32 400 ₽</p>
          <div className="pt-4 border-t border-slate-700">
            <p className="text-slate-300 text-sm mb-1">С начала года</p>
            <p className="text-white text-2xl font-bold">148 700 ₽</p>
          </div>
        </div>
      </PageHeader>

      <div className="max-w-md mx-auto px-4 -mt-8">
        <Card variant="elevated" className="mb-4">
          <h2 className="font-bold text-gray-900 mb-4">Выгода по категориям</h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">✈️ Travel</span>
                <span className="font-bold text-gray-900">74 000 ₽</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-slate-900 h-2 rounded-full" style={{ width: '50%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">💰 Finance</span>
                <span className="font-bold text-gray-900">38 500 ₽</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-slate-900 h-2 rounded-full" style={{ width: '26%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">🎭 Lifestyle</span>
                <span className="font-bold text-gray-900">21 200 ₽</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-slate-900 h-2 rounded-full" style={{ width: '14%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">💚 Health</span>
                <span className="font-bold text-gray-900">15 000 ₽</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-slate-900 h-2 rounded-full" style={{ width: '10%' }}></div>
              </div>
            </div>
          </div>
        </Card>

        <Card className="mb-4 bg-slate-50">
          <div className="flex items-start gap-3">
            <TrendingUp className="text-slate-700 flex-shrink-0" size={24} />
            <div>
              <p className="font-bold text-gray-900 mb-2">Ваш пакет уже окупился на 124%</p>
              <p className="text-sm text-gray-700">Больше всего выгоды принесли Travel и повышенный кешбэк.</p>
            </div>
          </div>
        </Card>

        <Card className="mb-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-bold text-gray-900">Остатки лимитов</h2>
            <Calendar className="text-gray-400" size={20} />
          </div>
          <div className="space-y-4">
            <ProgressBar value={6} max={8} label="Бизнес-залы" valueLabel="6 из 8 проходов" color="green" />
            <ProgressBar value={2} max={4} label="Трансферы" valueLabel="2 из 4 поездок" color="amber" />
            <ProgressBar value={4500} max={10000} label="Рестораны в аэропортах" valueLabel="4 500 ₽ из 10 000 ₽" />
            <ProgressBar value={3} max={5} label="Телемедицина" valueLabel="3 из 5 консультаций" color="green" />
          </div>
        </Card>

        <Card className="mb-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-bold text-gray-900">История использования</h2>
            <select className="text-sm text-gray-600 border border-gray-300 rounded-lg px-3 py-1">
              <option>Май</option>
              <option>Апрель</option>
              <option>Март</option>
            </select>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-start pb-4 border-b">
              <div>
                <p className="font-medium text-gray-900 mb-1">Бизнес-зал SVO</p>
                <p className="text-sm text-gray-600">12 мая, 14:30</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500 mb-1">Ориентировочная выгода</p>
                <p className="font-bold text-emerald-600">3 000 ₽</p>
              </div>
            </div>

            <div className="flex justify-between items-start pb-4 border-b">
              <div>
                <p className="font-medium text-gray-900 mb-1">Трансфер до аэропорта</p>
                <p className="text-sm text-gray-600">8 мая, 06:15</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500 mb-1">Ориентировочная выгода</p>
                <p className="font-bold text-emerald-600">2 500 ₽</p>
              </div>
            </div>

            <div className="flex justify-between items-start pb-4 border-b">
              <div>
                <p className="font-medium text-gray-900 mb-1">Повышенный кешбэк</p>
                <p className="text-sm text-gray-600">2 мая</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500 mb-1">Выгода</p>
                <p className="font-bold text-emerald-600">1 700 ₽</p>
              </div>
            </div>

            <div className="flex justify-between items-start pb-4 border-b">
              <div>
                <p className="font-medium text-gray-900 mb-1">Ресторан в аэропорту</p>
                <p className="text-sm text-gray-600">1 мая, 18:20</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500 mb-1">Компенсация</p>
                <p className="font-bold text-emerald-600">3 200 ₽</p>
              </div>
            </div>

            <div className="flex justify-between items-start">
              <div>
                <p className="font-medium text-gray-900 mb-1">Консультация телемедицины</p>
                <p className="text-sm text-gray-600">28 апреля, 10:00</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500 mb-1">Ориентировочная выгода</p>
                <p className="font-bold text-emerald-600">2 000 ₽</p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="bg-amber-50 border-amber-200">
          <h3 className="font-bold text-amber-900 mb-2">Вы редко используете Health-привилегии</h3>
          <p className="text-sm text-amber-800 mb-4">Вам доступны телемедицина, ежегодный check-up и спортивные партнерские предложения</p>
          <button
            onClick={() => onNavigate('catalog')}
            className="w-full bg-slate-900 text-white font-medium py-2.5 rounded-lg hover:bg-slate-800 transition-colors"
          >
            Посмотреть Health
          </button>
        </Card>
      </div>
    </div>
  );
}
