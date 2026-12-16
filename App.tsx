
import { useState } from 'react';
import { AppScreen, MainTab, User, Message } from './types';
import { demoAvatar } from './components/ui/demoAvatar';
import { RegistrationFlow } from './components/auth/RegistrationFlow';
import { TutorialView } from './components/auth/TutorialView';
import { BasicRegister } from './components/auth/BasicRegister';
import { ResearchersView } from './components/main/ResearchersView';
import { ChatView } from './components/main/ChatView';
import { EventsView } from './components/main/EventsView';
import { ProfileView } from './components/main/ProfileView';
import { Home, MessageCircle, Lightbulb, User as UserIcon, X } from 'lucide-react';

// Landing Page Component
const LandingPage = ({ onLogin, onRegister, onDemo }: { onDemo: () => void, onLogin: () => void, onRegister: () => void }) => (
  <div
    className="min-h-screen relative overflow-hidden flex flex-col justify-end"
    style={{
      backgroundImage:
        "linear-gradient(180deg, rgba(9, 13, 58, 0.10) 0%, rgba(9, 13, 58, 0.28) 100%), url('./login_bg.png')",
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      backgroundColor: '#0b1152',
    }}
  >
    <div className="relative z-10 px-4 pb-16 w-full max-w-md mx-auto">
      <div className="bg-white rounded-[20px] p-4 mb-6 shadow-[0_16px_40px_rgba(3,6,30,0.22)]">
        <h1 className="text-[clamp(22px,8.25vw,34px)] leading-[1.22] tracking-[-0.02em] font-medium text-black [font-family:'SF_Pro_Display',sans-serif]">
          Наука <span className="welcome-emoji" aria-hidden="true">🔬</span> <span className="text-[#52638a]">начинается</span>
          <br />
          с контакта <span className="welcome-emoji" aria-hidden="true">🧬</span>
        </h1>
      </div>
      <div className="space-y-2.5">
        <button onClick={onDemo} className="w-full h-12 bg-white text-slate-900 rounded-xl font-semibold">
          Открыть демо
        </button>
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
      <p className="mt-4 text-center text-sm text-white">Учебные профили · Данные остаются в браузере</p>
    </div>
  </div>
);

// Login Page
const LoginPage = ({ onBack, onRegister, onLoginSuccess }: { onBack: () => void, onRegister: () => void, onLoginSuccess: () => void }) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [emailOrPhone, setEmailOrPhone] = useState('demo@example.test');
  const [password, setPassword] = useState('demo');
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
      backgroundImage: "url('./login2_bg.png')",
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
        Демо · используйте вымышленные данные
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
              src={isPasswordVisible ? './активен%20глаз.png' : './скрыт%20глаз.png'}
              alt=""
              className="w-5 h-5 object-contain"
            />
          </button>
        </div>
      </div>

      <button
        onClick={handleLogin}
        className="mt-5 w-full h-12 rounded-[10px] bg-[#ff5500] hover:bg-[#ea4f00] active:scale-[0.99] transition-all text-white text-[18px] font-semibold"
      >
        Войти
      </button>

      <div className="mt-4 text-center text-[14px] text-[#4e5565]">
        <span>Нет аккаунта? </span>
        <button onClick={onRegister} className="text-[#2f4369] font-semibold">Регистрация</button>
      </div>
    </div>
  </div>
);
};

const CommunityView = () => (
  <div className="min-h-full bg-white">
    <h1 className="bg-slate-900 rounded-b-[2rem] pt-10 pb-6 px-6 text-white text-3xl">События</h1>
    <EventsView />
  </div>
);

const demoUser: Partial<User> = {
  id: 'me',
  name: 'Исследователь',
  avatar: demoAvatar('me'),
  discipline: 'Биология',
  city: 'Москва',
  age: 25,
  isOnline: true,
};

export default function App() {
  const [screen, setScreen] = useState<AppScreen>(AppScreen.LANDING);
  const [activeTab, setActiveTab] = useState<MainTab>(MainTab.RESEARCHERS);
  const [directChatId, setDirectChatId] = useState<string | null>(null);
  
  const [currentUser, setCurrentUser] = useState<Partial<User>>(demoUser);

  const [threads, setThreads] = useState<Record<string, Message[]>>({});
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
        return <LandingPage onDemo={handleLoginSuccess} onLogin={() => setScreen(AppScreen.LOGIN)} onRegister={() => setScreen(AppScreen.TUTORIAL)} />;
      case AppScreen.TUTORIAL:
        return <TutorialView onComplete={() => setScreen(AppScreen.BASIC_REGISTER)} />;
      case AppScreen.BASIC_REGISTER:
        return <BasicRegister onLogin={() => setScreen(AppScreen.LOGIN)} onBack={() => setScreen(AppScreen.LANDING)} onNext={() => setScreen(AppScreen.REGISTER)} />;
      case AppScreen.LOGIN:
        return <LoginPage onRegister={() => setScreen(AppScreen.BASIC_REGISTER)} onBack={() => setScreen(AppScreen.LANDING)} onLoginSuccess={handleLoginSuccess} />;
      case AppScreen.REGISTER:
        return <RegistrationFlow onBack={() => setScreen(AppScreen.BASIC_REGISTER)} onComplete={handleRegistrationComplete} />;
      case AppScreen.MAIN:
        return (
          <div className="min-h-screen bg-white">
            <div className="h-full">
              {activeTab === MainTab.RESEARCHERS && (
                <ResearchersView
                    currentAvatar={currentUser.avatar}
                    onChatStart={handleStartChat} 
                    likedUsers={likedUsers}
                    onToggleLike={toggleLike}
                />
              )}
              {activeTab === MainTab.CHATS && <ChatView initialChatId={directChatId} threads={threads}
                onSend={(id, message) => setThreads(prev => ({ ...prev, [id]: [...(prev[id] ?? []), message] }))} onBack={() => setActiveTab(MainTab.RESEARCHERS)} />}
              {activeTab === MainTab.COMMUNITY && <CommunityView />}
              {activeTab === MainTab.PROFILE && (
                <ProfileView 
                    currentUser={currentUser as User}
                    onSave={setCurrentUser}
                    onLogout={() => {
                      setThreads({});
                      setLikedUsers([]);
                      setCurrentUser(demoUser);
                      setScreen(AppScreen.LANDING);
                    }}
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
                <Home size={24} /><span className="sr-only">Исследователи</span>
              </button>
              <button 
                 onClick={() => { setDirectChatId(null); setActiveTab(MainTab.CHATS); }} 
                 className={`p-2 rounded-full transition-colors ${activeTab === MainTab.CHATS ? 'bg-orange-600 text-white shadow-lg shadow-orange-200' : 'text-slate-800'}`}
              >
                <MessageCircle size={24} /><span className="sr-only">Сообщения</span>
              </button>
              <button 
                 onClick={() => setActiveTab(MainTab.COMMUNITY)} 
                 className={`p-2 rounded-full transition-colors ${activeTab === MainTab.COMMUNITY ? 'bg-orange-600 text-white shadow-lg shadow-orange-200' : 'text-slate-800'}`}
              >
                <Lightbulb size={24} /><span className="sr-only">Сообщество</span>
              </button>
              <button 
                 onClick={() => setActiveTab(MainTab.PROFILE)} 
                 className={`p-2 rounded-full transition-colors ${activeTab === MainTab.PROFILE ? 'bg-orange-600 text-white shadow-lg shadow-orange-200' : 'text-slate-800'}`}
              >
                <UserIcon size={24} /><span className="sr-only">Профиль</span>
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


