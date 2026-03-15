import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../ui/Button';

interface TutorialViewProps {
  onComplete: () => void;
}

export const TutorialView: React.FC<TutorialViewProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);

  const slides = [
    {
      title: "Научные контакты в одном месте",
      description: "Найдите коллег для обсуждения идей, консультаций и совместных исследований!"
    },
    {
      title: "Обсуждайте и сотрудничайте",
      description: "Публикуйте идеи, получайте обратную связь и решайте научные задачи вместе."
    },
    {
      title: "Расскажите о себе миру науки",
      description: "Заполните анкету после регистрации, чтобы коммуникация была эффективнее.\n\nВ анкете 5 обязательных шага."
    }
  ];

  const handleNext = () => {
    if (step < slides.length - 1) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  const handlePrev = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };

  return (
    <div className="min-h-screen relative flex flex-col font-sans text-slate-900 overflow-hidden bg-blue-950">
      {/* Background Image Layer */}
      <div className="absolute inset-0 z-0">
         <img 
            src="https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=2670&auto=format&fit=crop" 
            alt="Background" 
            className="w-full h-full object-cover opacity-80"
        />
        {/* Gradient overlay to ensure text/controls visibility at the bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/40 via-blue-500/20 to-white/90"></div>
      </div>

      <div className="relative z-10 flex-1 flex flex-col justify-end pb-12 px-6">
        
        {/* White Card */}
        <div className="bg-[#F2F4F7] rounded-[2rem] p-8 mb-10 shadow-xl animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-[28px] font-bold leading-[1.1] mb-4 text-slate-900 tracking-tight">
                {slides[step].title}
            </h2>
            <p className="text-slate-600 text-[17px] leading-relaxed whitespace-pre-line">
                {slides[step].description}
            </p>
        </div>

        {/* Navigation / Action */}
        <div className="h-16 flex items-center justify-center">
            {step < slides.length - 1 ? (
                <div className="flex items-center justify-between w-full px-4">
                    <button 
                        onClick={handlePrev} 
                        className={`p-2 transition-all hover:bg-black/5 rounded-full ${step === 0 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
                    >
                        <ChevronLeft size={32} className="text-slate-800" strokeWidth={1} />
                    </button>

                    <div className="flex gap-3">
                        {slides.map((_, idx) => (
                            <div 
                                key={idx}
                                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${idx === step ? 'bg-slate-700 scale-110' : 'bg-slate-400/50'}`}
                            />
                        ))}
                    </div>

                    <button onClick={handleNext} className="p-2 hover:bg-black/5 rounded-full transition-colors">
                         <ChevronRight size={32} className="text-slate-800" strokeWidth={1} />
                    </button>
                </div>
            ) : (
                <Button 
                    fullWidth 
                    onClick={onComplete}
                    className="bg-[#EA580C] hover:bg-[#C2410C] text-white text-lg font-semibold py-4 rounded-2xl shadow-lg shadow-orange-500/20 active:scale-[0.98] transition-all"
                >
                    Зарегистрироваться
                </Button>
            )}
        </div>

      </div>
    </div>
  );
};
