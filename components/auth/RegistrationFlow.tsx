import React, { useState, useRef } from 'react';
import { ChevronLeft, Plus, Image as ImageIcon } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { DISCIPLINES, SCIENCE_SPECIALIZATIONS } from '../../constants';
import { User } from '../../types';

interface RegistrationFlowProps {
  onComplete: (data: Partial<User>) => void;
  onBack: () => void;
}

const STEP_TITLES = [
  "", 
  "О Вас",
  "Дисциплина",
  "Цели",
  "Образование",
  "Опыт работы",
  "Публикации",
  "Конференции",
  "Степень",
  "Фото"
];

export const RegistrationFlow: React.FC<RegistrationFlowProps> = ({ onComplete, onBack }) => {
  const [step, setStep] = useState(1);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const totalSteps = 9;

  const [formData, setFormData] = useState<Partial<User & { 
    gender: string, 
    goal: string, 
    birthDate: string
  }>>({
    name: '',
    gender: '',
    birthDate: '',
    city: '',
    bio: '',
    discipline: '',
    goal: '',
    degree: '',
    title: '',
    avatar: '', // Will hold the base64/blob URL
  });

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      onComplete({
        ...formData,
        age: formData.birthDate ? new Date().getFullYear() - new Date(formData.birthDate).getFullYear() : 25,
        avatar: formData.avatar || `https://picsum.photos/seed/${formData.name}/400/400`
      });
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      onBack();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, avatar: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const renderStepContent = () => {
    const availableSpecializations = formData.discipline
      ? SCIENCE_SPECIALIZATIONS[formData.discipline] || []
      : [];

    switch (step) {
      case 1: // Basic Info
        return (
          <div className="space-y-5">
            <h1 className="text-4xl font-bold text-slate-900 leading-[1.1] mb-6">Заполните основную информацию</h1>
            <div>
                <span className="text-slate-500 text-sm mb-2 block">Вы:</span>
                <div className="flex gap-3">
                    <button 
                        onClick={() => setFormData({...formData, gender: 'male'})}
                        className={`flex-1 py-3 border-2 rounded-2xl font-medium transition-all ${formData.gender === 'male' ? 'border-slate-900 text-slate-900 bg-slate-50' : 'border-slate-300 text-slate-500 hover:border-slate-400 bg-transparent'}`}
                    >
                        Мужчина
                    </button>
                    <button 
                        onClick={() => setFormData({...formData, gender: 'female'})}
                        className={`flex-1 py-3 border-2 rounded-2xl font-medium transition-all ${formData.gender === 'female' ? 'border-slate-900 text-slate-900 bg-slate-50' : 'border-slate-300 text-slate-500 hover:border-slate-400 bg-transparent'}`}
                    >
                        Женщина
                    </button>
                </div>
            </div>
            <Input placeholder="Имя" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
            <Input placeholder="Дата рождения" type="date" value={formData.birthDate} onChange={(e) => setFormData({...formData, birthDate: e.target.value})} />
            <Input placeholder="Город проживания" value={formData.city} onChange={(e) => setFormData({...formData, city: e.target.value})} />
            <textarea className="w-full p-4 rounded-2xl border-2 border-slate-300 h-32 resize-none text-slate-900 bg-transparent" placeholder="Био" value={formData.bio} onChange={(e) => setFormData({...formData, bio: e.target.value})}></textarea>
          </div>
        );
      case 2: // Discipline
        return (
          <div className="space-y-4">
             <h1 className="text-3xl font-bold text-slate-900 leading-tight">Дисциплина</h1>
             <div className="flex flex-wrap gap-2 pt-4">
              {DISCIPLINES.map(d => (
                <button 
                    key={d} 
                    onClick={() => setFormData({ ...formData, discipline: d, specialization: '' })}
                    className={`px-5 py-3 rounded-2xl border-2 text-sm font-medium transition-all ${formData.discipline === d ? 'bg-slate-900 text-white border-slate-900' : 'border-slate-200 text-slate-600 hover:border-slate-400 bg-white'}`}
                >
                  {d}
                </button>
              ))}
            </div>
            {formData.discipline && (
              <div className="pt-3">
                <h2 className="text-xl font-semibold text-slate-800 mb-3">Специализация</h2>
                <div className="flex flex-wrap gap-2">
                  {availableSpecializations.map((specialization) => (
                    <button
                      key={specialization}
                      onClick={() => setFormData({ ...formData, specialization })}
                      className={`px-4 py-2 rounded-xl border text-sm transition-all ${
                        formData.specialization === specialization
                          ? 'bg-orange-600 text-white border-orange-600'
                          : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
                      }`}
                    >
                      {specialization}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      case 9: // Photos
        return (
          <div className="space-y-6 text-center">
            <h1 className="text-3xl font-bold text-slate-900 leading-tight">Добавьте фото профиля</h1>
            <input 
              type="file" 
              accept="image/*" 
              className="hidden" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
            />
            <div className="flex justify-center py-10">
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="w-48 h-48 bg-slate-100 rounded-[3rem] border-2 border-dashed border-slate-300 flex items-center justify-center text-slate-400 relative overflow-hidden cursor-pointer hover:border-orange-500 transition-colors"
                >
                    {formData.avatar ? (
                      <img src={formData.avatar} className="w-full h-full object-cover" alt="Preview" />
                    ) : (
                      <ImageIcon size={64} />
                    )}
                    <div className="absolute bottom-4 right-4 bg-orange-600 rounded-full p-3 shadow-md text-white">
                        <Plus size={24} />
                    </div>
                </div>
            </div>
            <p className="text-slate-500">Нажмите на область выше, чтобы загрузить свою картинку или фото</p>
          </div>
        );
      default:
        return <div className="py-20 text-center text-slate-400">Настройка шага {step}...</div>;
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900 flex flex-col font-sans z-[100]">
      <div className="px-6 pt-10 pb-6 flex justify-between items-center text-white shrink-0">
          <button onClick={handlePrev} className="w-10 h-10 bg-white rounded-full text-slate-900 flex items-center justify-center"><ChevronLeft size={24} /></button>
          <span className="text-xl font-medium">{STEP_TITLES[step]}</span>
          <span className="font-medium text-lg opacity-80">{step}/{totalSteps}</span>
      </div>
      <div className="flex-1 bg-white rounded-t-[2.5rem] overflow-hidden flex flex-col relative">
         <div className="flex-1 overflow-y-auto p-6 pt-10 pb-4">{renderStepContent()}</div>
         <div className="p-6 pt-2 pb-8 bg-white shrink-0 z-10 border-t border-slate-50">
            <Button onClick={handleNext} fullWidth className="py-4 text-lg font-semibold">{step === 9 ? 'Начать нетворкинг!' : 'Продолжить'}</Button>
         </div>
      </div>
    </div>
  );
};
