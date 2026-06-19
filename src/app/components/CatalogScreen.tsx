import { Search, ChevronRight } from 'lucide-react';
import { Card } from './shared/Card';

interface CatalogScreenProps {
  onNavigate: (screen: string) => void;
}

export function CatalogScreen({ onNavigate }: CatalogScreenProps) {
  return (
    <div className="min-h-screen bg-gray-50 pb-6">
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Привилегии</h1>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Найдите услугу или выберите сценарий"
              className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4">
        <div className="flex gap-2 overflow-x-auto py-4 scrollbar-hide">
          <button className="px-4 py-2 bg-slate-900 text-white rounded-full text-sm font-medium whitespace-nowrap">
            Все
          </button>
          <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-full text-sm font-medium whitespace-nowrap hover:bg-gray-300 transition-colors">
            Travel
          </button>
          <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-full text-sm font-medium whitespace-nowrap hover:bg-gray-300 transition-colors">
            Health
          </button>
          <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-full text-sm font-medium whitespace-nowrap hover:bg-gray-300 transition-colors">
            Lifestyle
          </button>
          <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-full text-sm font-medium whitespace-nowrap hover:bg-gray-300 transition-colors">
            Finance
          </button>
          <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-full text-sm font-medium whitespace-nowrap hover:bg-gray-300 transition-colors">
            Concierge
          </button>
        </div>

        <div className="mb-6">
          <h2 className="font-bold text-gray-900 mb-3">✈️ Travel</h2>
          <div className="grid gap-3">
            <Card onClick={() => onNavigate('privilege')}>
              <div className="flex justify-between items-start mb-2">
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 mb-1">Бизнес-залы</h3>
                  <p className="text-sm text-emerald-600 font-medium">6 из 8 проходов доступно</p>
                </div>
                <ChevronRight className="text-gray-400" size={20} />
              </div>
              <button className="text-sm text-slate-900 font-medium">QR-код для входа →</button>
            </Card>

            <Card>
              <div className="flex justify-between items-start mb-2">
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 mb-1">Трансферы</h3>
                  <p className="text-sm text-amber-600 font-medium">2 из 4 поездок доступно</p>
                </div>
                <ChevronRight className="text-gray-400" size={20} />
              </div>
              <p className="text-sm text-gray-600">Заказать за 2 часа до поездки</p>
            </Card>

            <Card>
              <div className="flex justify-between items-start mb-2">
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 mb-1">Страхование</h3>
                  <p className="text-sm text-emerald-600 font-medium">Активно до 31 декабря</p>
                </div>
                <ChevronRight className="text-gray-400" size={20} />
              </div>
              <button className="text-sm text-slate-900 font-medium">Скачать полис →</button>
            </Card>

            <Card>
              <div className="flex justify-between items-start mb-2">
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 mb-1">Рестораны в аэропортах</h3>
                  <p className="text-sm text-gray-600 font-medium">4 500 ₽ из 10 000 ₽</p>
                </div>
                <ChevronRight className="text-gray-400" size={20} />
              </div>
              <div className="w-full bg-gray-200 rounded-full h-1.5">
                <div className="bg-slate-900 h-1.5 rounded-full" style={{ width: '45%' }}></div>
              </div>
            </Card>
          </div>
        </div>

        <div className="mb-6">
          <h2 className="font-bold text-gray-900 mb-3">💚 Health</h2>
          <div className="grid gap-3">
            <Card>
              <div className="flex justify-between items-start mb-2">
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 mb-1">Телемедицина</h3>
                  <p className="text-sm text-emerald-600 font-medium">3 консультации доступны</p>
                </div>
                <ChevronRight className="text-gray-400" size={20} />
              </div>
              <button className="text-sm text-slate-900 font-medium">Записаться →</button>
            </Card>

            <Card>
              <div className="flex justify-between items-start mb-2">
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 mb-1">Check-up</h3>
                  <p className="text-sm text-emerald-600 font-medium">1 программа в год</p>
                </div>
                <ChevronRight className="text-gray-400" size={20} />
              </div>
              <p className="text-sm text-gray-600">Доступно с 1 июня</p>
            </Card>

            <Card>
              <div className="flex justify-between items-start mb-2">
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 mb-1">Медицинская поддержка</h3>
                  <p className="text-sm text-emerald-600 font-medium">Консультация 24/7</p>
                </div>
                <ChevronRight className="text-gray-400" size={20} />
              </div>
              <button className="text-sm text-slate-900 font-medium">Позвонить →</button>
            </Card>
          </div>
        </div>

        <div className="mb-6">
          <h2 className="font-bold text-gray-900 mb-3">🎭 Lifestyle</h2>
          <div className="grid gap-3">
            <Card>
              <div className="flex justify-between items-start mb-2">
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 mb-1">Рестораны</h3>
                  <p className="text-sm text-gray-600 font-medium">Персональные предложения</p>
                </div>
                <ChevronRight className="text-gray-400" size={20} />
              </div>
              <p className="text-sm text-gray-600">12 ресторанов с эксклюзивными условиями</p>
            </Card>

            <Card>
              <div className="flex justify-between items-start mb-2">
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 mb-1">Закрытые мероприятия</h3>
                  <p className="text-sm text-gray-600 font-medium">2 приглашения доступны</p>
                </div>
                <ChevronRight className="text-gray-400" size={20} />
              </div>
              <div className="bg-slate-100 rounded-lg p-2 mt-2">
                <p className="text-xs text-gray-700">Новое: закрытый ужин 15 мая</p>
              </div>
            </Card>

            <Card>
              <div className="flex justify-between items-start mb-2">
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 mb-1">Партнерские предложения</h3>
                  <p className="text-sm text-gray-600 font-medium">До 20% у партнеров</p>
                </div>
                <ChevronRight className="text-gray-400" size={20} />
              </div>
              <p className="text-sm text-gray-600">Спорт, красота, образование</p>
            </Card>
          </div>
        </div>

        <div className="mb-6">
          <h2 className="font-bold text-gray-900 mb-3">💰 Finance</h2>
          <div className="grid gap-3">
            <Card>
              <div className="flex justify-between items-start mb-2">
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 mb-1">Повышенный кешбэк</h3>
                  <p className="text-sm text-amber-600 font-medium">До 10% на категории</p>
                </div>
                <ChevronRight className="text-gray-400" size={20} />
              </div>
              <p className="text-sm text-gray-600">Рестораны, путешествия, АЗС</p>
            </Card>

            <Card>
              <div className="flex justify-between items-start mb-2">
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 mb-1">Специальные курсы валют</h3>
                  <p className="text-sm text-amber-600 font-medium">Персональные условия</p>
                </div>
                <ChevronRight className="text-gray-400" size={20} />
              </div>
              <button className="text-sm text-slate-900 font-medium">Посмотреть курсы →</button>
            </Card>
          </div>
        </div>

        <div className="mb-6">
          <h2 className="font-bold text-gray-900 mb-3">🎩 Concierge</h2>
          <Card variant="premium">
            <h3 className="font-medium text-white mb-2">Персональный консьерж-сервис</h3>
            <p className="text-sm text-slate-300 mb-4">Помощь в решении любых задач 24/7: бронирование, организация мероприятий, поиск редких товаров и услуг</p>
            <button className="w-full bg-white text-slate-900 font-medium py-3 rounded-lg hover:bg-gray-100 transition-colors">
              Связаться с консьержем
            </button>
          </Card>
        </div>
      </div>
    </div>
  );
}
