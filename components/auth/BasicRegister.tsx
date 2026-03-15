import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

interface BasicRegisterProps {
  onNext: () => void;
  onBack: () => void;
}

export const BasicRegister: React.FC<BasicRegisterProps> = ({ onNext, onBack }) => {
  return (
    <div className="min-h-screen bg-white p-6 flex flex-col">
      <div className="mb-6">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-slate-100 mb-4 inline-block">
          <ArrowLeft className="w-6 h-6 text-slate-800" />
        </button>
        <h2 className="text-3xl font-bold text-slate-900 mb-2">Регистрация</h2>
        <p className="text-slate-500">Создайте аккаунт, чтобы продолжить</p>
      </div>

      <div className="flex-1 space-y-4">
          <Input placeholder="Email" type="email" />
          <Input placeholder="Пароль" type="password" />
          <Input placeholder="Повторите пароль" type="password" />
          
          <div className="pt-4">
              <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" className="mt-1 w-5 h-5 accent-orange-600" />
                  <span className="text-sm text-slate-600">
                      Я согласен с <a href="#" className="text-orange-600 underline">правилами использования</a> и политикой конфиденциальности
                  </span>
              </label>
          </div>
      </div>

      <div className="mt-8">
          <Button fullWidth onClick={onNext}>Продолжить</Button>
          <div className="mt-4 text-center">
              <span className="text-slate-500 text-sm">Уже есть аккаунт? </span>
              <button className="text-slate-900 font-bold text-sm">Войти</button>
          </div>
      </div>
    </div>
  );
};
