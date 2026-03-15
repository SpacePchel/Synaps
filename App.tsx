
import React, { useState } from 'react';
import { AppScreen, MainTab, User } from './types';
import { Button } from './components/ui/Button';
import { Input } from './components/ui/Input';
import { RegistrationFlow } from './components/auth/RegistrationFlow';
import { TutorialView } from './components/auth/TutorialView';
import { BasicRegister } from './components/auth/BasicRegister';
import { ResearchersView } from './components/main/ResearchersView';
import { ChatView } from './components/main/ChatView';
import { EventsView } from './components/main/EventsView';
import { ProfileView } from './components/main/ProfileView';
import { Home, MessageCircle, Lightbulb, User as UserIcon, X } from 'lucide-react';

// Landing Page Component
const LandingPage = ({ onLogin, onRegister }: { onLogin: () => void, onRegister: () => void }) => (
  <div
    className="min-h-screen relative overflow-hidden flex flex-col justify-end"
    style={{
      backgroundImage:
        "linear-gradient(180deg, rgba(9, 13, 58, 0.10) 0%, rgba(9, 13, 58, 0.28) 100%), url('/login_bg.png')",
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      backgroundColor: '#0b1152',
    }}
  >
    <div className="relative z-10 px-4 pb-16 w-full max-w-md mx-auto">
      <div className="bg-white rounded-[20px] p-4 mb-6 shadow-[0_16px_40px_rgba(3,6,30,0.22)]">
        <h1 className="text-[34px] leading-[1.02] tracking-[-0.02em] font-medium text-black [font-family:'SF_Pro_Display',sans-serif]">
          {'\u041d\u0430\u0443\u043a\u0430'}
          <span className="inline-flex align-middle mx-2 w-10 h-10 rounded-full overflow-hidden relative top-[-2px]">
            <img
              src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=120&q=80"
              className="w-full h-full object-cover"
              alt="Science"
            />
          </span>
          <span className="text-[#52638a] font-medium">{'\u043d\u0430\u0447\u0438\u043d\u0430\u0435\u0442\u0441\u044f'}</span>
          <br />
          {'\u0441 \u043a\u043e\u043d\u0442\u0430\u043a\u0442\u0430'}
          <span className="inline-flex align-middle mx-2 w-10 h-10 rounded-full overflow-hidden relative top-[-2px]">
            <img
              src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=120&q=80"
              className="w-full h-full object-cover"
              alt="Handshake"
            />
          </span>
        </h1>
      </div>
      <div className="space-y-2.5">
        <button
          onClick={onLogin}
          className="w-full h-12 bg-[#ff5500] hover:bg-[#ea4f00] active:scale-[0.99] transition-all text-white text-[16px] font-semibold rounded-xl [font-family:'SF_Pro_Display',sans-serif]"
        >
          {'\u0412\u043e\u0439\u0442\u0438'}
        </button>
        <button
          onClick={onRegister}
          className="w-full h-12 bg-[#ff5500] hover:bg-[#ea4f00] active:scale-[0.99] transition-all text-white text-[16px] font-semibold rounded-xl [font-family:'SF_Pro_Display',sans-serif]"
        >
          {'\u042f \u0437\u0434\u0435\u0441\u044c \u0432\u043f\u0435\u0440\u0432\u044b\u0435'}
        </button>
      </div>
    </div>
  </div>
);

// Login Page
const LoginPage = ({ onBack, onLoginSuccess }: { onBack: () => void, onLoginSuccess: () => void }) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showLoginErrorFlash, setShowLoginErrorFlash] = useState(false);

  const handleLogin = () => {
    const hasEmailOrPhone = emailOrPhone.trim().length > 0;
    const hasPassword = password.trim().length > 0;

    if (!hasEmailOrPhone || !hasPassword) {
      setShowLoginErrorFlash(true);
      setTimeout(() => setShowLoginErrorFlash(false), 450);
      return;
    }

    onLoginSuccess();
  };

  return (
  <div
    className="min-h-screen p-7 flex flex-col justify-center relative overflow-hidden"
    style={{
      backgroundImage: "url('/login2_bg.png')",
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      backgroundColor: '#22376d',
    }}
  >
    <div className="relative z-10 w-full max-w-[360px] mx-auto bg-[#dfe2e9] rounded-[16px] border border-[#e7eaf1] px-6 py-8 shadow-[0_18px_50px_rgba(7,16,47,0.28)]">
      <div className="flex justify-end mb-1">
        <button onClick={onBack} className="text-slate-900">
          <X size={34} strokeWidth={1.75} />
        </button>
      </div>

      <h2 className={`text-[34px] leading-none text-center font-bold tracking-[-0.02em] ${showLoginErrorFlash ? 'text-red-600' : 'text-[#1b2638]'}`}>
        ВХОД
      </h2>
      <p className="text-center text-[#4e5a70] text-[14px] mt-3 mb-6">
        Введите почту или телефон для входа
      </p>

      <div className="space-y-2">
        <input
          placeholder="Почта"
          value={emailOrPhone}
          onChange={(e) => setEmailOrPhone(e.target.value)}
          className={`w-full h-11 rounded-[10px] bg-[#f8f8f9] text-[18px] px-4 text-slate-900 outline-none border focus:border-slate-300 ${
            showLoginErrorFlash ? 'border-red-500 placeholder:text-red-500' : 'border-transparent placeholder:text-[#8c8f97]'
          }`}
        />
        <div className="relative">
          <input
            placeholder="Пароль"
            type={isPasswordVisible ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={`w-full h-11 rounded-[10px] bg-[#f8f8f9] text-[18px] px-4 pr-10 text-slate-900 outline-none border focus:border-slate-300 ${
              showLoginErrorFlash ? 'border-red-500 placeholder:text-red-500' : 'border-transparent placeholder:text-[#8c8f97]'
            }`}
          />
          <button
            type="button"
            onClick={() => setIsPasswordVisible((prev) => !prev)}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1"
            aria-label={isPasswordVisible ? 'Скрыть пароль' : 'Показать пароль'}
          >
            <img
              src={isPasswordVisible ? '/активен%20глаз.png' : '/скрыт%20глаз.png'}
              alt=""
              className="w-5 h-5 object-contain"
            />
          </button>
        </div>
      </div>

      <div className="flex justify-between items-center text-[14px] mt-4 mb-5 text-[#4d5566]">
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" className="w-4 h-4 accent-orange-600" />
          Запомнить меня
        </label>
        <button className="text-[#2f4369] font-semibold">Забыли пароль?</button>
      </div>

      <button
        onClick={handleLogin}
        className="w-full h-12 rounded-[10px] bg-[#ff5500] hover:bg-[#ea4f00] active:scale-[0.99] transition-all text-white text-[18px] font-semibold"
      >
        Войти
      </button>

      <div className="flex gap-4 mt-6">
        <button className="flex-1 h-11 rounded-[10px] bg-[#f8f8f9] border border-[#dfe3ea] flex items-center justify-center">
          <span className="w-8 h-8 rounded-full bg-[#f7441f] text-white font-semibold text-[30px] leading-[32px] text-center">Я</span>
        </button>
        <button className="flex-1 h-11 rounded-[10px] bg-[#f8f8f9] border border-[#dfe3ea] flex items-center justify-center">
          <span className="w-8 h-8 rounded-full bg-[#4e72df] text-white font-semibold text-[20px] leading-[32px] text-center">vk</span>
        </button>
      </div>

      <div className="mt-4 text-center text-[14px] text-[#4e5565]">
        <span>Нет аккаунта? </span>
        <button className="text-[#2f4369] font-semibold">Регистрация</button>
      </div>
    </div>
  </div>
);
};

const CommunityView = () => {
    const [view, setView] = useState<'posts' | 'events'>('events');

    return (
        <div className="min-h-full bg-white">
            <div className="bg-slate-900 -mx-0 pt-10 pb-4 px-6 rounded-b-[2rem] text-white relative mb-2">
                <h1 className="text-3xl font-normal mb-6">Сообщество</h1>
                
                <div className="flex p-1 bg-slate-800 rounded-xl relative z-10">
                    <button 
                        onClick={() => setView('events')}
                        className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${view === 'events' ? 'bg-white text-slate-900 shadow-md' : 'text-slate-400 hover:text-white'}`}
                    >
                        События
                    </button>
                    <button 
                         onClick={() => setView('posts')}
                        className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${view === 'posts' ? 'bg-white text-slate-900 shadow-md' : 'text-slate-400 hover:text-white'}`}
                    >
                        Лента
                    </button>
                </div>
            </div>

            {view === 'events' ? (
                <EventsView />
            ) : (
                <div className="p-4 pb-24 text-center mt-10">
                    <Lightbulb className="w-16 h-16 mx-auto mb-4 text-slate-300" />
                    <h3 className="text-lg font-bold text-slate-700">Лента новостей</h3>
                    <p className="text-slate-500 text-sm">Здесь будут посты коллег. Раздел в разработке.</p>
                </div>
            )}
        </div>
    );
};

export default function App() {
  const [screen, setScreen] = useState<AppScreen>(AppScreen.LANDING);
  const [activeTab, setActiveTab] = useState<MainTab>(MainTab.RESEARCHERS);
  const [directChatId, setDirectChatId] = useState<string | null>(null);
  
  // New: Global Current User State
  const [currentUser, setCurrentUser] = useState<Partial<User>>({
      id: 'me',
      name: 'Исследователь',
      avatar: 'https://picsum.photos/seed/me/400/400',
      discipline: 'Биология',
      city: 'Москва',
      age: 25,
      isOnline: true,
  });

  const [likedUsers, setLikedUsers] = useState<string[]>([]);

  const handleStartChat = (userId: string) => {
      setDirectChatId(userId); 
      setActiveTab(MainTab.CHATS);
  };
  
  const toggleLike = (userId: string) => {
      if (likedUsers.includes(userId)) {
          setLikedUsers(likedUsers.filter(id => id !== userId));
      } else {
          setLikedUsers([...likedUsers, userId]);
      }
  };

  const handleRegistrationComplete = (userData: Partial<User>) => {
      setCurrentUser(prev => ({ ...prev, ...userData }));
      setActiveTab(MainTab.RESEARCHERS);
      setDirectChatId(null);
      setScreen(AppScreen.MAIN);
  };

  const handleLoginSuccess = () => {
      setActiveTab(MainTab.RESEARCHERS);
      setDirectChatId(null);
      setScreen(AppScreen.MAIN);
  };

  const renderContent = () => {
    switch (screen) {
      case AppScreen.LANDING:
        return <LandingPage onLogin={() => setScreen(AppScreen.LOGIN)} onRegister={() => setScreen(AppScreen.TUTORIAL)} />;
      case AppScreen.TUTORIAL:
        return <TutorialView onComplete={() => setScreen(AppScreen.BASIC_REGISTER)} />;
      case AppScreen.BASIC_REGISTER:
        return <BasicRegister onBack={() => setScreen(AppScreen.LANDING)} onNext={() => setScreen(AppScreen.REGISTER)} />;
      case AppScreen.LOGIN:
        return <LoginPage onBack={() => setScreen(AppScreen.LANDING)} onLoginSuccess={handleLoginSuccess} />;
      case AppScreen.REGISTER:
        return <RegistrationFlow onBack={() => setScreen(AppScreen.BASIC_REGISTER)} onComplete={handleRegistrationComplete} />;
      case AppScreen.MAIN:
        return (
          <div className="min-h-screen bg-white">
            <div className="h-full">
              {activeTab === MainTab.RESEARCHERS && (
                <ResearchersView 
                    onChatStart={handleStartChat} 
                    likedUsers={likedUsers}
                    onToggleLike={toggleLike}
                />
              )}
              {activeTab === MainTab.CHATS && <ChatView initialChatId={directChatId} onBack={() => setActiveTab(MainTab.RESEARCHERS)} />}
              {activeTab === MainTab.COMMUNITY && <CommunityView />}
              {activeTab === MainTab.PROFILE && (
                <ProfileView 
                    currentUser={currentUser as User}
                    onLogout={() => setScreen(AppScreen.LANDING)} 
                    likedUsers={likedUsers}
                    onChatStart={handleStartChat}
                />
              )}
            </div>
            
            <div className="fixed bottom-0 left-0 w-full bg-white border-t border-slate-100 flex justify-around items-center py-4 pb-6 z-40 rounded-t-3xl shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
              <button 
                onClick={() => setActiveTab(MainTab.RESEARCHERS)} 
                className={`p-2 rounded-full transition-colors ${activeTab === MainTab.RESEARCHERS ? 'bg-orange-600 text-white shadow-lg shadow-orange-200' : 'text-slate-800'}`}
              >
                <Home size={24} />
              </button>
              <button 
                 onClick={() => { setDirectChatId(null); setActiveTab(MainTab.CHATS); }} 
                 className={`p-2 rounded-full transition-colors ${activeTab === MainTab.CHATS ? 'bg-orange-600 text-white shadow-lg shadow-orange-200' : 'text-slate-800'}`}
              >
                <MessageCircle size={24} />
              </button>
              <button 
                 onClick={() => setActiveTab(MainTab.COMMUNITY)} 
                 className={`p-2 rounded-full transition-colors ${activeTab === MainTab.COMMUNITY ? 'bg-orange-600 text-white shadow-lg shadow-orange-200' : 'text-slate-800'}`}
              >
                <Lightbulb size={24} />
              </button>
              <button 
                 onClick={() => setActiveTab(MainTab.PROFILE)} 
                 className={`p-2 rounded-full transition-colors ${activeTab === MainTab.PROFILE ? 'bg-orange-600 text-white shadow-lg shadow-orange-200' : 'text-slate-800'}`}
              >
                <UserIcon size={24} />
              </button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return renderContent();
}


