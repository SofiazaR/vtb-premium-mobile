import { QrCode, MapPin, Clock, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import { PageHeader } from './shared/PageHeader';
import { Card } from './shared/Card';

interface PrivilegeScreenProps {
  onNavigate: (screen: string) => void;
}

export function PrivilegeScreen({ onNavigate }: PrivilegeScreenProps) {
  const [showQR, setShowQR] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 pb-6">
      <PageHeader title="Бизнес-залы">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-slate-400 text-sm mb-1">Доступно</p>
              <p className="text-white text-3xl font-bold">6 из 8</p>
              <p className="text-slate-400 text-sm mt-1">проходов</p>
            </div>
            <div className="bg-white/20 p-3 rounded-lg">
              <QrCode className="text-white" size={32} />
            </div>
          </div>
          <div className="flex gap-4 text-sm">
            <div>
              <p className="text-slate-400">Действует до</p>
              <p className="text-white font-medium">31 декабря</p>
            </div>
            <div>
              <p className="text-slate-400">Для вас и</p>
              <p className="text-white font-medium">1 гостя</p>
            </div>
          </div>
        </div>
      </PageHeader>

      <div className="max-w-md mx-auto px-4 -mt-8">
        {!showQR ? (
          <button
            onClick={() => setShowQR(true)}
            className="w-full bg-slate-900 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl hover:bg-slate-800 transition-all mb-4 flex items-center justify-center gap-2"
          >
            <QrCode size={20} />
            Получить QR-код
          </button>
        ) : (
          <Card variant="elevated" className="mb-4">
            <div className="text-center mb-4">
              <div className="w-48 h-48 bg-gray-100 mx-auto mb-4 flex items-center justify-center rounded-xl">
                <div className="grid grid-cols-8 gap-1">
                  {Array.from({ length: 64 }).map((_, i) => (
                    <div
                      key={i}
                      className={`w-2 h-2 ${Math.random() > 0.5 ? 'bg-black' : 'bg-white'} rounded-sm`}
                    />
                  ))}
                </div>
              </div>
              <p className="font-bold text-gray-900 mb-1">Ваш QR-код готов</p>
              <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
                <Clock size={16} />
                <span>Действует до 18:40</span>
              </div>
            </div>
            <p className="text-sm text-center text-gray-600 mb-4">Покажите его на стойке бизнес-зала</p>
            <div className="grid grid-cols-2 gap-3">
              <button className="py-2 px-4 bg-slate-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-slate-200 transition-colors">
                Сохранить в Wallet
              </button>
              <button className="py-2 px-4 bg-slate-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-slate-200 transition-colors">
                Поделиться
              </button>
            </div>
          </Card>
        )}

        <Card className="mb-4 bg-amber-50 border-amber-200">
          <div className="flex gap-3">
            <AlertCircle className="text-amber-600 flex-shrink-0 mt-0.5" size={20} />
            <div>
              <p className="font-medium text-amber-900 mb-1">Остался 1 проход после активации</p>
              <p className="text-sm text-amber-800">Лимит почти исчерпан. Следующий проход будет платным.</p>
            </div>
          </div>
        </Card>

        <Card className="mb-4">
          <h2 className="font-bold text-gray-900 mb-3">О привилегии</h2>
          <p className="text-sm text-gray-700 mb-4">
            Используйте QR-код для прохода в бизнес-залы партнерской сети.
            Код действует 24 часа после выпуска.
          </p>
        </Card>

        <Card className="mb-4">
          <h2 className="font-bold text-gray-900 mb-3">Условия использования</h2>
          <div className="space-y-3">
            <div className="flex gap-3">
              <div className="w-1.5 h-1.5 bg-slate-900 rounded-full mt-1.5 flex-shrink-0"></div>
              <p className="text-sm text-gray-700">Доступно 8 проходов в календарный год</p>
            </div>
            <div className="flex gap-3">
              <div className="w-1.5 h-1.5 bg-slate-900 rounded-full mt-1.5 flex-shrink-0"></div>
              <p className="text-sm text-gray-700">Один проход списывается за каждого гостя</p>
            </div>
            <div className="flex gap-3">
              <div className="w-1.5 h-1.5 bg-slate-900 rounded-full mt-1.5 flex-shrink-0"></div>
              <p className="text-sm text-gray-700">QR-код нужно показать на стойке бизнес-зала</p>
            </div>
            <div className="flex gap-3">
              <div className="w-1.5 h-1.5 bg-slate-900 rounded-full mt-1.5 flex-shrink-0"></div>
              <p className="text-sm text-gray-700">Неиспользованные проходы не переносятся на следующий год</p>
            </div>
          </div>
        </Card>

        <Card className="mb-4">
          <button className="flex items-center justify-between w-full">
            <div className="flex items-center gap-3">
              <MapPin className="text-slate-700" size={20} />
              <h3 className="font-bold text-gray-900">Где работает</h3>
            </div>
            <span className="text-slate-900 text-sm font-medium">Посмотреть →</span>
          </button>
        </Card>

        <Card>
          <h2 className="font-bold text-gray-900 mb-4">Последние использования</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-start pb-3 border-b">
              <div>
                <p className="font-medium text-gray-900">SVO, Москва</p>
                <p className="text-sm text-gray-600">12 мая, 14:30</p>
              </div>
              <div className="text-right">
                <p className="font-medium text-gray-900">1 проход</p>
                <p className="text-sm text-emerald-600">~3 000 ₽</p>
              </div>
            </div>
            <div className="flex justify-between items-start pb-3 border-b">
              <div>
                <p className="font-medium text-gray-900">LED, Санкт-Петербург</p>
                <p className="text-sm text-gray-600">18 апреля, 09:15</p>
              </div>
              <div className="text-right">
                <p className="font-medium text-gray-900">2 прохода</p>
                <p className="text-sm text-emerald-600">~6 000 ₽</p>
              </div>
            </div>
            <div className="flex justify-between items-start">
              <div>
                <p className="font-medium text-gray-900">VKO, Москва</p>
                <p className="text-sm text-gray-600">3 апреля, 19:45</p>
              </div>
              <div className="text-right">
                <p className="font-medium text-gray-900">1 проход</p>
                <p className="text-sm text-emerald-600">~3 000 ₽</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
