import React, { useState } from 'react';
import { Search, MapPin, Heart, SlidersHorizontal, X, ArrowLeft, MessageCircle, UserPlus, Home } from 'lucide-react';
import { User } from '../../types';
import { MOCK_USERS, DISCIPLINES, SCIENCE_SPECIALIZATIONS } from '../../constants';
import { Button } from '../ui/Button';

interface ResearchersViewProps {
  onChatStart: (userId: string) => void;
  likedUsers: string[];
  onToggleLike: (userId: string) => void;
}

export const ResearchersView: React.FC<ResearchersViewProps> = ({ onChatStart, likedUsers, onToggleLike }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  
  // State for active filters applied to the view
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [activeSpecializations, setActiveSpecializations] = useState<string[]>([]);
  const [activeGender, setActiveGender] = useState<'male' | 'female' | 'any'>('any');
  const [activeEducation, setActiveEducation] = useState<string>('any');
  const [activeDegree, setActiveDegree] = useState<string>('any');
  const [activeTitle, setActiveTitle] = useState<string>('any');
  
  // State for temporary filters inside the modal (before clicking apply)
  const [tempFilters, setTempFilters] = useState<string[]>([]);
  const [tempSpecializations, setTempSpecializations] = useState<string[]>([]);
  const [tempGender, setTempGender] = useState<'male' | 'female' | 'any'>('any');
  const [tempEducation, setTempEducation] = useState<string>('any');
  const [tempDegree, setTempDegree] = useState<string>('any');
  const [tempTitle, setTempTitle] = useState<string>('any');

  const filteredUsers = MOCK_USERS.filter(user => {
    // Search Term Logic
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          user.discipline.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (user.specialization || '').toLowerCase().includes(searchTerm.toLowerCase());
    
    // Filter Logic
    // If no filters are active, show everyone.
    // If filters are active, the user's discipline MUST be in the activeFilters list.
    const matchesFilter = activeFilters.length === 0 || activeFilters.includes(user.discipline);
    const matchesSpecialization =
      activeSpecializations.length === 0 ||
      activeSpecializations.includes(user.specialization || '');
    const matchesGender =
      activeGender === 'any' || (user.gender && user.gender === activeGender);
    const matchesEducation =
      activeEducation === 'any' || user.educationLevel === activeEducation;
    const matchesDegree =
      activeDegree === 'any' || user.degree === activeDegree;
    const matchesTitle =
      activeTitle === 'any' || user.title === activeTitle;

    return matchesSearch && matchesFilter && matchesSpecialization && matchesGender && matchesEducation && matchesDegree && matchesTitle;
  });

  const toggleTempFilter = (filter: string) => {
    if (tempFilters.includes(filter)) {
      setTempFilters(tempFilters.filter(f => f !== filter));
    } else {
      setTempFilters([...tempFilters, filter]);
    }
  };

  const openFilters = () => {
      setTempFilters([...activeFilters]); // Load current active filters into temp state
      setTempSpecializations([...activeSpecializations]);
      setTempGender(activeGender);
      setTempEducation(activeEducation);
      setTempDegree(activeDegree);
      setTempTitle(activeTitle);
      setShowFilters(true);
  };

  const applyFilters = () => {
      setActiveFilters([...tempFilters]);
      setActiveSpecializations([...tempSpecializations]);
      setActiveGender(tempGender);
      setActiveEducation(tempEducation);
      setActiveDegree(tempDegree);
      setActiveTitle(tempTitle);
      setShowFilters(false);
  };

  const resetFilters = () => {
      setTempFilters([]);
      setTempSpecializations([]);
      setTempGender('any');
      setTempEducation('any');
      setTempDegree('any');
      setTempTitle('any');
  };

  const availableSpecializations = tempFilters.length === 1
    ? SCIENCE_SPECIALIZATIONS[tempFilters[0]] || []
    : [];

  const handleLike = (e: React.MouseEvent, userId: string) => {
      e.stopPropagation();
      onToggleLike(userId);
  };

  // Profile Detail Modal
  if (selectedUser) {
    const isLiked = likedUsers.includes(selectedUser.id);
    return (
      <div className="fixed inset-0 z-50 bg-white overflow-y-auto">
        <div className="relative h-96">
            <img src={selectedUser.avatar} alt={selectedUser.name} className="w-full h-full object-cover" />
            <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-start bg-gradient-to-b from-black/50 to-transparent">
                 <button onClick={() => setSelectedUser(null)} className="p-2 bg-orange-600 rounded-full text-white">
                    <ArrowLeft size={24} />
                 </button>
                 <div className="flex gap-2">
                    <div className="bg-black/50 px-3 py-1 rounded-full flex items-center gap-1">
                        <div className={`w-2 h-2 rounded-full ${selectedUser.isOnline ? 'bg-green-400' : 'bg-gray-400'}`}></div>
                        <span className="text-white text-sm">{selectedUser.isOnline ? 'онлайн' : 'оффлайн'}</span>
                    </div>
                    <button 
                        onClick={(e) => handleLike(e, selectedUser.id)}
                        className={`p-2 rounded-full text-white transition-colors ${isLiked ? 'bg-red-500' : 'bg-orange-600'}`}
                    >
                        <Heart size={24} fill={isLiked ? "currentColor" : "none"} />
                    </button>
                 </div>
            </div>
            <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/80 to-transparent text-white">
                <div className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-lg text-sm mb-2 mr-2">
                   <MapPin className="inline w-3 h-3 mr-1" /> {selectedUser.city}
                </div>
                {selectedUser.university && (
                  <div className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-lg text-sm mb-2">
                    {selectedUser.university}
                  </div>
                )}
                <h1 className="text-4xl font-bold">{selectedUser.name}</h1>
                <div className="text-3xl font-light">{selectedUser.age}</div>
            </div>
            <div className="absolute -bottom-6 right-6 flex gap-2">
                <button onClick={() => onChatStart(selectedUser.id)} className="w-14 h-14 bg-orange-600 rounded-full flex items-center justify-center text-white shadow-lg z-10">
                    <MessageCircle size={28} />
                </button>
                 <button className="w-14 h-14 bg-orange-600 rounded-full flex items-center justify-center text-white shadow-lg z-10">
                    <UserPlus size={28} />
                </button>
            </div>
        </div>

        <div className="mt-8 px-6 pb-24">
            <section className="mb-6">
                <h3 className="text-2xl font-bold mb-3">Научные интересы</h3>
                <div className="grid grid-cols-[120px_1fr] gap-2 text-sm">
                    <span className="text-slate-500">Сфера</span>
                    <div><span className="bg-slate-800 text-white px-3 py-1 rounded-lg inline-block">{selectedUser.discipline}</span></div>
                    <span className="text-slate-500 mt-2">Направление</span>
                    <div className="flex flex-wrap gap-2 mt-2">
                         <span className="bg-slate-800 text-white px-3 py-1 rounded-lg">{selectedUser.specialization}</span>
                         <span className="bg-slate-800 text-white px-3 py-1 rounded-lg">Молекулярная биология</span>
                    </div>
                </div>
            </section>

            <section className="mb-6">
                <h3 className="text-2xl font-bold mb-3">Зачем я здесь</h3>
                <p className="text-slate-700 text-sm leading-relaxed mb-2">
                    Готова рецензировать статьи по биологии, биохимии и генетике.
                </p>
                <p className="text-slate-700 text-sm leading-relaxed">
                    Заинтересована в научной коллаборации и междисциплинарных проектах.
                </p>
            </section>

            <section className="mb-6">
                <h3 className="text-2xl font-bold mb-3">О себе</h3>
                <p className="text-slate-700 text-sm leading-relaxed">
                    {selectedUser.bio}
                </p>
            </section>

             <section>
                <h3 className="text-2xl font-bold mb-3">Фото</h3>
                <div className="grid grid-cols-3 gap-2">
                    {[1,2,3,4,5,6].map(i => (
                        <div key={i} className="aspect-square bg-slate-400 rounded-lg"></div>
                    ))}
                </div>
            </section>
        </div>
      </div>
    );
  }

  // Filter Modal
  if (showFilters) {
      return (
          <div className="fixed inset-0 z-50 bg-slate-50 p-6 overflow-y-auto">
              <div className="flex justify-between items-center mb-6">
                  <h2 className="text-3xl font-bold">Фильтры</h2>
                  <button onClick={resetFilters} className="text-slate-500 font-medium">Сбросить</button>
              </div>

              <div className="space-y-6 text-slate-900">
                  <section className="space-y-3">
                      <h3 className="text-xl font-bold">Пол</h3>
                      <div className="flex flex-wrap gap-2">
                        {[{ label: 'Мужчины', value: 'male' }, { label: 'Женщины', value: 'female' }, { label: 'Неважно', value: 'any' }].map(({ label, value }) => (
                          <button
                            key={value}
                            onClick={() => setTempGender(value as 'male' | 'female' | 'any')}
                            className={`px-4 py-2 rounded-full border text-sm ${tempGender === value ? 'bg-[#1f2c51] text-white border-[#1f2c51]' : 'bg-white text-slate-700 border-slate-300'}`}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                  </section>

                  <section>
                      <h3 className="text-xl font-bold mb-3">Основная дисциплина</h3>
                      <div className="flex flex-wrap gap-2">
                          {DISCIPLINES.map(d => (
                              <button 
                                key={d} 
                                onClick={() => {
                                  toggleTempFilter(d);
                                  setTempSpecializations([]);
                                }}
                                className={`px-4 py-2 rounded-full border text-sm ${tempFilters.includes(d) ? 'bg-[#1f2c51] text-white border-[#1f2c51]' : 'bg-white text-slate-700 border-slate-300'}`}
                              >
                                  {d}
                              </button>
                          ))}
                      </div>
                  </section>

                  <section>
                      <h3 className="text-xl font-bold mb-3">Специализация</h3>
                      {tempFilters.length === 0 && (
                        <p className="text-sm text-slate-500">Сначала выберите дисциплину.</p>
                      )}
                      {tempFilters.length > 1 && (
                        <p className="text-sm text-slate-500">Выберите одну дисциплину, чтобы показать специализации.</p>
                      )}
                      {tempFilters.length === 1 && (
                        <div className="flex flex-wrap gap-2">
                          {availableSpecializations.map((specialization) => (
                            <button
                              key={specialization}
                              onClick={() => {
                                if (tempSpecializations.includes(specialization)) {
                                  setTempSpecializations(tempSpecializations.filter((s) => s !== specialization));
                                } else {
                                  setTempSpecializations([...tempSpecializations, specialization]);
                                }
                              }}
                              className={`px-4 py-2 rounded-full border text-sm ${
                                tempSpecializations.includes(specialization)
                                  ? 'bg-[#1f2c51] text-white border-[#1f2c51]'
                                  : 'bg-white text-slate-700 border-slate-300'
                              }`}
                            >
                              {specialization}
                            </button>
                          ))}
                        </div>
                      )}
                  </section>

                  <section className="space-y-2">
                      <h3 className="text-xl font-bold">Уровень образования</h3>
                      <div className="flex flex-wrap gap-2">
                          {['Неоконченное высшее', 'Высшее', 'Среднее', 'Среднее специальное', 'Неважно'].map((level) => {
                            const value = level === 'Неважно' ? 'any' : level;
                            return (
                              <button
                                key={level}
                                onClick={() => setTempEducation(value)}
                                className={`px-4 py-2 rounded-full border text-sm ${tempEducation === value ? 'bg-[#1f2c51] text-white border-[#1f2c51]' : 'bg-white text-slate-700 border-slate-300'}`}
                              >
                                {level}
                              </button>
                            );
                          })}
                      </div>
                  </section>

                  <section className="space-y-2">
                      <h3 className="text-xl font-bold">Научная степень</h3>
                      <div className="flex flex-wrap gap-2">
                          {['Кандидат наук', 'Доктор наук', 'Неважно'].map((degree) => {
                            const value = degree === 'Неважно' ? 'any' : degree;
                            return (
                              <button
                                key={degree}
                                onClick={() => setTempDegree(value)}
                                className={`px-4 py-2 rounded-full border text-sm ${tempDegree === value ? 'bg-[#1f2c51] text-white border-[#1f2c51]' : 'bg-white text-slate-700 border-slate-300'}`}
                              >
                                {degree}
                              </button>
                            );
                          })}
                      </div>
                  </section>

                  <section className="space-y-2">
                      <h3 className="text-xl font-bold">Научное звание</h3>
                      <div className="flex flex-wrap gap-2">
                          {['Доцент', 'Профессор', 'Неважно'].map((title) => {
                            const value = title === 'Неважно' ? 'any' : title;
                            return (
                              <button
                                key={title}
                                onClick={() => setTempTitle(value)}
                                className={`px-4 py-2 rounded-full border text-sm ${tempTitle === value ? 'bg-[#1f2c51] text-white border-[#1f2c51]' : 'bg-white text-slate-700 border-slate-300'}`}
                              >
                                {title}
                              </button>
                            );
                          })}
                      </div>
                  </section>
              </div>

              <div className="mt-10">
                   <button
                     onClick={applyFilters}
                     className="w-full h-12 rounded-xl bg-[#ff5500] hover:bg-[#e64a00] active:scale-[0.99] transition-all text-white text-lg font-semibold"
                   >
                     Применить фильтры
                   </button>
              </div>
          </div>
      )
  }

  return (
    <div className="p-4 pb-24">
      {/* Header */}
      <div className="bg-slate-900 -mx-4 -mt-4 p-6 pb-8 rounded-b-[2rem] text-white relative mb-4 transition-all">
         {isSearchOpen ? (
            <div className="flex items-center gap-2 mb-6 h-10 animate-in fade-in duration-200">
                <div className="flex-1 bg-white/10 rounded-xl flex items-center px-3 h-full">
                    <Search size={18} className="text-slate-400 mr-2" />
                    <input 
                        autoFocus
                        placeholder="Поиск исследователей..." 
                        className="bg-transparent border-none outline-none text-white placeholder-slate-400 w-full text-sm"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <button 
                    onClick={() => { setIsSearchOpen(false); setSearchTerm(''); }}
                    className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20"
                >
                    <X size={20} />
                </button>
            </div>
         ) : (
             <div className="flex justify-between items-center mb-6 h-10 animate-in fade-in duration-200">
                 <h1 className="text-3xl font-normal">Исследователи</h1>
                 <div className="flex gap-2">
                     <button 
                        onClick={() => setIsSearchOpen(true)}
                        className="w-10 h-10 bg-white rounded-full text-slate-900 flex items-center justify-center hover:bg-slate-200 transition-colors"
                     >
                        <Search size={20} />
                     </button>
                     <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white">
                         <img src="https://picsum.photos/seed/me/100/100" className="w-full h-full object-cover" />
                     </div>
                 </div>
             </div>
         )}
      </div>

      {/* Quick Filters */}
      <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar mb-2">
        <button 
            onClick={openFilters}
            className={`w-12 h-12 flex-shrink-0 rounded-full border flex items-center justify-center hover:bg-slate-50 ${activeFilters.length > 0 ? 'bg-slate-800 text-white border-slate-800' : 'border-slate-300 text-slate-600'}`}
        >
            <SlidersHorizontal size={20} />
        </button>
        {DISCIPLINES.slice(0, 4).map(d => (
              <button 
              key={d} 
              onClick={() => {
                if (activeFilters.includes(d)) {
                  setActiveFilters(activeFilters.filter(f => f !== d));
                  setActiveSpecializations([]);
                } else {
                  setActiveFilters([...activeFilters, d]);
                  setActiveSpecializations([]);
                }
              }}
              className="px-4 h-12 flex-shrink-0 rounded-full border border-slate-300 flex items-center gap-2 text-slate-700 bg-white whitespace-nowrap"
            >
                {activeFilters.includes(d) && <span className="w-2 h-2 bg-orange-500 rounded-full" />}
                {d}
            </button>
        ))}
      </div>

      {/* Grid */}
      <div className="space-y-4">
        {filteredUsers.length === 0 ? (
          <div className="text-center py-10 text-slate-500">
             <p>Пользователи не найдены.</p>
             <button onClick={() => { setActiveFilters([]); setActiveSpecializations([]); setSearchTerm(''); }} className="text-orange-600 font-bold mt-2">Сбросить фильтры и поиск</button>
          </div>
        ) : (
          filteredUsers.map(user => {
            const isLiked = likedUsers.includes(user.id);
            return (
              <div key={user.id} onClick={() => setSelectedUser(user)} className="bg-slate-50 rounded-3xl p-4 flex gap-4 cursor-pointer shadow-sm hover:shadow-md transition-shadow">
                <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0 relative">
                  <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                  {user.isOnline && <div className="absolute bottom-2 right-2 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>}
                </div>
                <div className="flex-1 relative">
                  <div className="flex justify-between items-start">
                      <div>
                          <div className="inline-flex items-center text-xs text-slate-500 border border-slate-200 px-2 py-0.5 rounded-full mb-1">
                              <MapPin size={10} className="mr-1" /> {user.city}
                          </div>
                          <h3 className="text-lg font-bold text-slate-900">{user.name}, {user.age}</h3>
                          <p className="text-xs text-slate-500">{user.discipline} | {user.bio?.slice(0, 30)}...</p>
                          <p className="text-xs text-slate-400 mt-1">{user.university || 'Университет не указан'}</p>
                      </div>
                      <button 
                        onClick={(e) => handleLike(e, user.id)}
                        className={`transition-colors p-1 -mr-2 -mt-2 ${isLiked ? 'text-red-500' : 'text-slate-300 hover:text-red-400'}`}
                      >
                          <Heart size={24} fill={isLiked ? "currentColor" : "none"} />
                      </button>
                  </div>
                  <div className="flex gap-2 mt-3">
                      <span className="px-3 py-1 bg-slate-800 text-white text-[10px] rounded-lg">{user.specialization || 'Наука'}</span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
