import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../ui/Button';

interface BasicRegisterProps {
  onLogin: () => void;
  onNext: () => void;
  onBack: () => void;
}

export const BasicRegister: React.FC<BasicRegisterProps> = ({ onNext, onBack, onLogin }) => {
  return (
    <div className="min-h-screen bg-white p-6 flex flex-col">
      <div className="mb-6">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-slate-100 mb-4 inline-block">
          <ArrowLeft className="w-6 h-6 text-slate-800" />
        </button>
        <h2 className="text-3xl font-bold text-slate-900 mb-2">Демо-профиль</h2>
        <p className="text-slate-600 mt-4">Придумайте имя и выберите научные интересы. Фотографию можно пропустить.</p>
        <p className="text-slate-600 mt-4">Учебная анкета останется в этой вкладке до выхода или обновления страницы. Используйте вымышленные данные.</p>
      </div>

      <div className="mt-8">
          <Button fullWidth onClick={onNext}>Продолжить</Button>
          <div className="mt-4 text-center">
              <span className="text-slate-500 text-sm">Вернуться ко входу? </span>
              <button onClick={onLogin} className="text-slate-900 font-bold text-sm">Войти</button>
          </div>
      </div>
    </div>
  );
};
