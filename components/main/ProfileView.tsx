
import React, { useState, useRef } from 'react';
// Rename User icon to UserIcon to avoid naming conflict with User interface
import { User as UserIcon, ClipboardList, Heart, MessageSquare, ChevronRight, ArrowLeft, Camera, MapPin } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { MOCK_USERS, DISCIPLINES, SCIENCE_SPECIALIZATIONS } from '../../constants';
// Import User type from types.ts
import { User } from '../../types';

interface ProfileViewProps {
  currentUser: User;
  onSave: (user: User) => void;
  onLogout: () => void;
  likedUsers: string[];
  onChatStart: (userId: string) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ currentUser, onSave, onLogout, likedUsers, onChatStart }) => {
  const [currentView, setCurrentView] = useState<'menu' | 'favorites' | 'account' | 'questionnaire'>('menu');
  const [userData, setUserData] = useState({ ...currentUser });
  const fileInputRef = useRef<HTMLInputElement>(null);
  const availableSpecializations = userData.discipline
    ? SCIENCE_SPECIALIZATIONS[userData.discipline] || []
    : [];

  const favoriteUsers = MOCK_USERS.filter(u => likedUsers.includes(u.id));

  const save = () => {
    onSave(userData);
    setCurrentView('menu');
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUserData({ ...userData, avatar: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const MenuItem = ({ icon, label, onClick }: { icon: React.ReactNode, label: string, onClick?: () => void }) => (
    <button onClick={onClick} className="w-full bg-slate-800 text-white p-4 rounded-2xl flex items-center justify-between mb-3 hover:bg-slate-700 transition-colors">
      <div className="flex items-center gap-4">
        {icon}
        <span className="text-lg font-medium">{label}</span>
      </div>
      <ChevronRight className="text-slate-400" />
    </button>
  );

  if (currentView === 'account') {
    return (
        <div className="pb-24 min-h-screen bg-white">
          <div className="bg-slate-900 pt-10 pb-6 px-4 rounded-b-[2.5rem] flex items-center gap-4 mb-6 text-white">
              <button onClick={() => setCurrentView('menu')} className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center"><ArrowLeft size={24} /></button>
              <h1 className="text-2xl font-bold">Аккаунт</h1>
          </div>
          <div className="px-6">
              <input type="file" accept="image/*" className="hidden" ref={fileInputRef} onChange={handleAvatarChange} />
              <div className="flex justify-center mb-8">
                  <div className="relative">
                      <div className="w-32 h-32 rounded-[2rem] overflow-hidden border-4 border-slate-100 shadow-lg">
                          <img src={userData.avatar} className="w-full h-full object-cover" alt="Profile" />
                      </div>
                      <button 
                        onClick={() => fileInputRef.current?.click()}
                        className="absolute -bottom-2 -right-2 bg-orange-600 p-2.5 rounded-full text-white border-4 border-white shadow-sm hover:scale-110 transition-transform"
                      >
                          <Camera size={20} />
                      </button>
                  </div>
              </div>
              <div className="space-y-4">
                  <Input label="Имя" aria-label="Имя" value={userData.name} onChange={(e) => setUserData({...userData, name: e.target.value})} />
                  <Input label="Город" value={userData.city} onChange={(e) => setUserData({...userData, city: e.target.value})} />
                  <Button fullWidth onClick={save}>Сохранить изменения</Button>
              </div>
          </div>
        </div>
    )
  }

  if (currentView === 'questionnaire') {
    return (
      <div className="pb-24 min-h-screen bg-white">
        <div className="bg-slate-900 pt-10 pb-6 px-4 rounded-b-[2.5rem] flex items-center gap-4 mb-6 text-white">
            <button onClick={() => setCurrentView('menu')} className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center"><ArrowLeft size={24} /></button>
            <h1 className="text-2xl font-bold">Анкета</h1>
        </div>
        <div className="px-6 space-y-6">
            <textarea className="w-full p-4 rounded-xl border border-slate-300 h-32 resize-none" placeholder="О себе" value={userData.bio} onChange={(e) => setUserData({...userData, bio: e.target.value})} />
            <div className="flex flex-wrap gap-2">
                {DISCIPLINES.map(d => (
                    <button key={d} onClick={() => setUserData({ ...userData, discipline: d, specialization: '' })} className={`px-3 py-1.5 rounded-lg text-xs border ${userData.discipline === d ? 'bg-slate-800 text-white' : 'bg-white text-slate-600'}`}>{d}</button>
                ))}
            </div>
            {userData.discipline && (
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-700">Специализация</p>
                <div className="flex flex-wrap gap-2">
                  {availableSpecializations.map((specialization) => (
                    <button
                      key={specialization}
                      onClick={() => setUserData({ ...userData, specialization })}
                      className={`px-3 py-1.5 rounded-lg text-xs border ${
                        userData.specialization === specialization
                          ? 'bg-orange-600 text-white border-orange-600'
                          : 'bg-white text-slate-600 border-slate-300'
                      }`}
                    >
                      {specialization}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <Button fullWidth onClick={save}>Сохранить анкету</Button>
        </div>
      </div>
    );
  }

  if (currentView === 'favorites') {
    return (
      <div className="pb-24 min-h-screen bg-white">
          <div className="bg-slate-900 pt-10 pb-6 px-4 rounded-b-[2.5rem] flex items-center gap-4 mb-6 text-white">
              <button onClick={() => setCurrentView('menu')} className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center"><ArrowLeft size={24} /></button>
              <h1 className="text-2xl font-bold">Избранное</h1>
          </div>
          <div className="px-4 space-y-4">
              {favoriteUsers.length === 0 ? <p className="text-center text-slate-400 py-20">Пока никого нет</p> : favoriteUsers.map(u => (
                  <button key={u.id} onClick={() => onChatStart(u.id)} className="p-4 bg-slate-50 rounded-2xl flex gap-4 items-center w-full text-left">
                      <img src={u.avatar} className="w-16 h-16 rounded-xl object-cover" alt={u.name} />
                      <div><h3 className="font-bold">{u.name}</h3><p className="text-xs text-slate-500">{u.discipline}</p></div>
                      <MessageSquare className="ml-auto" size={18} />
                  </button>
              ))}
          </div>
      </div>
    );
  }

  return (
    <div className="pb-24">
      <div className="bg-slate-900 pt-10 pb-20 px-6 rounded-b-[3rem] relative mb-16 text-white">
         <h1 className="text-3xl font-normal">Профиль</h1>
      </div>
      <div className="px-6 relative -mt-32">
         <div className="bg-slate-100 rounded-3xl p-6 flex items-center gap-4 mb-8 shadow-sm">
             <img src={userData.avatar || currentUser.avatar} className="w-24 h-24 rounded-2xl object-cover border-4 border-white shadow-md" alt="Avatar" />
             <div className="flex-1">
                 <h2 className="text-xl font-bold text-slate-900">{userData.name}, {userData.age}</h2>
                 <p className="text-slate-500 text-sm">{userData.discipline}</p>
                 {userData.specialization && <p className="text-slate-400 text-xs">{userData.specialization}</p>}
                 <div className="flex items-center gap-1 text-xs text-slate-400 mt-1"><MapPin size={12} /> {userData.city}</div>
             </div>
         </div>
         <div className="space-y-2">
            {/* Use UserIcon here to refer to the Lucide icon component */}
            <MenuItem icon={<UserIcon size={20} />} label="Данные аккаунта" onClick={() => setCurrentView('account')} />
            <MenuItem icon={<ClipboardList size={20} />} label="Моя анкета" onClick={() => setCurrentView('questionnaire')} />
            <MenuItem icon={<Heart size={20} />} label="Избранное" onClick={() => setCurrentView('favorites')} />
         </div>
         <div className="mt-8 text-center">
             <button onClick={onLogout} className="text-slate-400 underline text-sm hover:text-orange-600">Выйти из аккаунта</button>
         </div>
      </div>
    </div>
  );
};
