import React, { useState } from 'react';
import { Search, MapPin, Calendar, Users, Plus, X, Clock, Tag } from 'lucide-react';
import { ScientificEvent } from '../../types';
import { MOCK_EVENTS, DISCIPLINES } from '../../constants';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

export const EventsView: React.FC = () => {
  const [events, setEvents] = useState<ScientificEvent[]>(MOCK_EVENTS);
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedDiscipline, setSelectedDiscipline] = useState<string | null>(null);

  // New Event Form State
  const [newEvent, setNewEvent] = useState<Partial<ScientificEvent>>({
    title: '',
    date: '',
    time: '',
    location: '',
    description: '',
    discipline: 'Биология'
  });

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          event.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDiscipline = selectedDiscipline ? event.discipline === selectedDiscipline : true;
    return matchesSearch && matchesDiscipline;
  });

  const handleCreateEvent = () => {
    if (!newEvent.title || !newEvent.date) return;
    
    const createdEvent: ScientificEvent = {
      id: Date.now().toString(),
      title: newEvent.title || 'Новое событие',
      date: newEvent.date || '',
      time: newEvent.time || '',
      location: newEvent.location || '',
      description: newEvent.description || '',
      discipline: newEvent.discipline || 'Наука',
      organizerId: 'me',
      attendeesCount: 1,
      isJoined: true,
      ...newEvent as any
    };

    setEvents([createdEvent, ...events]);
    setShowCreateModal(false);
    setNewEvent({ title: '', date: '', time: '', location: '', description: '', discipline: 'Биология' });
  };

  const handleToggleJoin = (id: string) => {
    setEvents(events.map(e => {
      if (e.id === id) {
        return {
          ...e,
          isJoined: !e.isJoined,
          attendeesCount: e.isJoined ? e.attendeesCount - 1 : e.attendeesCount + 1
        };
      }
      return e;
    }));
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const day = date.getDate();
    const month = date.toLocaleString('ru', { month: 'short' }).toUpperCase();
    return { day, month };
  };

  if (showCreateModal) {
    return (
      <div className="fixed inset-0 z-50 bg-white p-6 overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Создать событие</h2>
          <button onClick={() => setShowCreateModal(false)} className="p-2 bg-slate-100 rounded-full">
            <X size={24} />
          </button>
        </div>
        
        <div className="space-y-4">
          <Input 
            label="Название" 
            placeholder="Например: Лекция по нейробиологии" 
            value={newEvent.title}
            onChange={(e) => setNewEvent({...newEvent, title: e.target.value})}
          />
          
          <div className="grid grid-cols-2 gap-4">
            <Input 
              label="Дата" 
              type="date" 
              value={newEvent.date}
              onChange={(e) => setNewEvent({...newEvent, date: e.target.value})}
            />
            <Input 
              label="Время" 
              type="time" 
              value={newEvent.time}
              onChange={(e) => setNewEvent({...newEvent, time: e.target.value})}
            />
          </div>

          <Input 
            label="Местоположение" 
            placeholder="Адрес или ссылка на трансляцию" 
            icon={<MapPin size={18} />}
            value={newEvent.location}
            onChange={(e) => setNewEvent({...newEvent, location: e.target.value})}
          />

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Научная область</label>
            <div className="flex flex-wrap gap-2">
              {DISCIPLINES.slice(0, 6).map(d => (
                <button
                  key={d}
                  onClick={() => setNewEvent({...newEvent, discipline: d})}
                  className={`px-3 py-1 rounded-full text-sm border ${newEvent.discipline === d ? 'bg-orange-600 text-white border-orange-600' : 'bg-white text-slate-600 border-slate-300'}`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Описание</label>
            <textarea 
              className="w-full p-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-orange-500 outline-none h-32 resize-none"
              placeholder="О чем будет это мероприятие?"
              value={newEvent.description}
              onChange={(e) => setNewEvent({...newEvent, description: e.target.value})}
            ></textarea>
          </div>

          <Button onClick={handleCreateEvent} fullWidth>Опубликовать событие</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-24">
      {/* Search Bar */}
      <div className="sticky top-0 bg-white z-10 px-4 py-2 border-b border-slate-100">
         <div className="bg-slate-100 rounded-xl p-3 flex items-center gap-2">
            <Search className="text-slate-400" size={20} />
            <input 
              placeholder="Поиск событий..." 
              className="w-full outline-none bg-transparent text-slate-900 placeholder-slate-400"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
         </div>
         {/* Discipline Filter */}
         <div className="flex gap-2 overflow-x-auto pb-2 pt-3 no-scrollbar">
            <button 
              onClick={() => setSelectedDiscipline(null)}
              className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium border ${!selectedDiscipline ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-600 border-slate-300'}`}
            >
              Все
            </button>
            {DISCIPLINES.map(d => (
              <button 
                key={d}
                onClick={() => setSelectedDiscipline(d === selectedDiscipline ? null : d)}
                className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium border ${selectedDiscipline === d ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-600 border-slate-300'}`}
              >
                {d}
              </button>
            ))}
         </div>
      </div>

      <div className="p-4 space-y-4">
        {filteredEvents.map(event => {
          const { day, month } = formatDate(event.date);
          return (
            <div key={event.id} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="flex gap-4">
                {/* Date Badge */}
                <div className="flex-shrink-0 w-16 h-16 bg-slate-100 rounded-xl flex flex-col items-center justify-center text-slate-800">
                  <span className="text-xl font-bold leading-none">{day}</span>
                  <span className="text-xs font-medium text-slate-500 uppercase">{month}</span>
                </div>
                
                {/* Content */}
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-medium text-orange-600 bg-orange-50 px-2 py-0.5 rounded-md mb-1 inline-block">
                      {event.discipline}
                    </span>
                    {event.isJoined && <span className="text-xs text-green-600 font-medium bg-green-50 px-2 py-0.5 rounded-full">Вы идете</span>}
                  </div>
                  
                  <h3 className="font-bold text-slate-900 leading-tight mb-1">{event.title}</h3>
                  
                  <div className="flex items-center gap-3 text-xs text-slate-500 mb-3">
                    <span className="flex items-center gap-1"><Clock size={12} /> {event.time}</span>
                    <span className="flex items-center gap-1"><MapPin size={12} /> {event.location}</span>
                  </div>
                  
                  <p className="text-sm text-slate-600 line-clamp-2 mb-3">
                    {event.description}
                  </p>

                  <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                    <div className="flex items-center gap-1 text-slate-500 text-xs">
                       <Users size={14} />
                       <span>{event.attendeesCount} участников</span>
                    </div>
                    <button 
                      onClick={() => handleToggleJoin(event.id)}
                      className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                        event.isJoined 
                          ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' 
                          : 'bg-slate-900 text-white hover:bg-slate-800'
                      }`}
                    >
                      {event.isJoined ? 'Отменить' : 'Пойти'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* FAB to create event */}
      <button 
        onClick={() => setShowCreateModal(true)}
        className="fixed bottom-24 right-6 w-14 h-14 bg-orange-600 text-white rounded-full shadow-lg shadow-orange-200 flex items-center justify-center hover:bg-orange-700 active:scale-95 transition-all z-40"
      >
        <Plus size={28} />
      </button>
    </div>
  );
};
