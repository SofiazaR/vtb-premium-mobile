import { MessageCircle, Phone, Calendar, Clock, ChevronRight } from 'lucide-react';
import { PageHeader } from './shared/PageHeader';
import { Card } from './shared/Card';

interface ManagerScreenProps {
  onNavigate: (screen: string) => void;
}

export function ManagerScreen({ onNavigate }: ManagerScreenProps) {
  return (
    <div className="min-h-screen bg-gray-50 pb-6">
      <PageHeader title="Персональный менеджер">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-500 rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
              АС
            </div>
            <div className="flex-1">
              <h2 className="text-white text-xl font-bold mb-1">Анна Смирнова</h2>
              <p className="text-slate-300 text-sm mb-3">Премиальное обслуживание</p>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                <span className="text-white text-sm">Сегодня доступна до 20:00</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="text-slate-300" size={14} />
                <span className="text-slate-300 text-xs">Среднее время ответа: 5 минут</span>
              </div>
            </div>
          </div>
        </div>
      </PageHeader>

      <div className="max-w-md mx-auto px-4 -mt-8">
        <div className="grid grid-cols-3 gap-3 mb-4">
          <Card variant="elevated" className="p-4 flex flex-col items-center gap-2">
            <div className="bg-slate-100 p-3 rounded-full">
              <MessageCircle className="text-slate-700" size={24} />
            </div>
            <span className="text-sm font-medium text-gray-900">Написать</span>
          </Card>
          <Card variant="elevated" className="p-4 flex flex-col items-center gap-2">
            <div className="bg-slate-100 p-3 rounded-full">
              <Phone className="text-slate-700" size={24} />
            </div>
            <span className="text-sm font-medium text-gray-900">Позвонить</span>
          </Card>
          <Card variant="elevated" className="p-4 flex flex-col items-center gap-2">
            <div className="bg-slate-100 p-3 rounded-full">
              <Calendar className="text-slate-700" size={24} />
            </div>
            <span className="text-sm font-medium text-gray-900">Встреча</span>
          </Card>
        </div>

        <Card className="mb-4">
          <h2 className="font-bold text-gray-900 mb-4">Что можно решить с менеджером</h2>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
              <div className="w-1.5 h-1.5 bg-slate-900 rounded-full mt-1.5"></div>
              <p className="text-sm text-gray-700">Индивидуальные условия по продуктам</p>
            </div>
            <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
              <div className="w-1.5 h-1.5 bg-slate-900 rounded-full mt-1.5"></div>
              <p className="text-sm text-gray-700">Инвестиционные вопросы и стратегии</p>
            </div>
            <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
              <div className="w-1.5 h-1.5 bg-slate-900 rounded-full mt-1.5"></div>
              <p className="text-sm text-gray-700">Travel-сервисы и организация поездок</p>
            </div>
            <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
              <div className="w-1.5 h-1.5 bg-slate-900 rounded-full mt-1.5"></div>
              <p className="text-sm text-gray-700">Крупные переводы и операции</p>
            </div>
            <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
              <div className="w-1.5 h-1.5 bg-slate-900 rounded-full mt-1.5"></div>
              <p className="text-sm text-gray-700">Валютные операции по специальным курсам</p>
            </div>
            <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
              <div className="w-1.5 h-1.5 bg-slate-900 rounded-full mt-1.5"></div>
              <p className="text-sm text-gray-700">Закрытые предложения и мероприятия</p>
            </div>
          </div>
        </Card>

        <Card className="mb-4 bg-slate-50">
          <h2 className="font-bold text-gray-900 mb-4">Для вас</h2>
          <div className="space-y-3">
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 mb-1">Персональный инвестиционный обзор</h3>
                  <p className="text-sm text-gray-600">Доступен до 30 июня</p>
                </div>
                <ChevronRight className="text-gray-400" size={20} />
              </div>
              <div className="bg-slate-100 inline-block px-3 py-1 rounded-full">
                <span className="text-xs text-slate-700 font-medium">Новое предложение</span>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 mb-1">Специальный курс валют</h3>
                  <p className="text-sm text-gray-600">Индивидуальное предложение</p>
                </div>
                <ChevronRight className="text-gray-400" size={20} />
              </div>
            </div>

            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 mb-1">Закрытое мероприятие</h3>
                  <p className="text-sm text-gray-600">Закрытый ужин для премиальных клиентов</p>
                </div>
                <ChevronRight className="text-gray-400" size={20} />
              </div>
              <div className="bg-amber-100 inline-block px-3 py-1 rounded-full">
                <span className="text-xs text-amber-700 font-medium">15 мая, 19:00</span>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 mb-1">Персональная подборка ресторанов</h3>
                  <p className="text-sm text-gray-600">Эксклюзивные условия в 12 ресторанах</p>
                </div>
                <ChevronRight className="text-gray-400" size={20} />
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <h2 className="font-bold text-gray-900 mb-4">История обращений</h2>
          <div className="space-y-4">
            <div className="pb-4 border-b">
              <div className="flex justify-between items-start mb-2">
                <p className="font-medium text-gray-900">Консультация по инвестициям</p>
                <span className="text-xs text-gray-500">12 мая</span>
              </div>
              <p className="text-sm text-gray-600">Видеовстреча, 45 минут</p>
            </div>
            <div className="pb-4 border-b">
              <div className="flex justify-between items-start mb-2">
                <p className="font-medium text-gray-900">Оформление трансфера</p>
                <span className="text-xs text-gray-500">8 мая</span>
              </div>
              <p className="text-sm text-gray-600">Чат-сообщение</p>
            </div>
            <div>
              <div className="flex justify-between items-start mb-2">
                <p className="font-medium text-gray-900">Вопрос по валютным курсам</p>
                <span className="text-xs text-gray-500">2 мая</span>
              </div>
              <p className="text-sm text-gray-600">Телефонный звонок</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
