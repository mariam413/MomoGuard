
import React from 'react';
import { Language } from '../types';
import { translations } from '../translations';

interface Props {
  onBack: () => void;
  language: Language;
}

const HowItWorks: React.FC<Props> = ({ onBack, language }) => {
  const t = translations[language];

  const steps = [
    {
      icon: "📋",
      title: language === 'en' ? "1. Copy & Paste" : "1. Teekamu eby'ensimbi",
      description: language === 'en' 
        ? "Copy your transaction SMS directly from your MoMo or Airtel Money history and paste it here."
        : "Noga (copy) obubaka bwa Mobile Money oba Airtel Money obwo we bumalira obuteeke wano."
    },
    {
      icon: "🤖",
      title: language === 'en' ? "2. AI Categorization" : "2. Okukebera kw'amagezi",
      description: language === 'en'
        ? "MoMoGuard automatically sorts your spend into categories like Boda fares, Airtime, and Rent."
        : "MoMoGuard agenda kugeraageranya gy'otadde ensimbi zo nga mu Boda, Airtime, ne Rent."
    },
    {
      icon: "💡",
      title: language === 'en' ? "3. Smart Advice" : "3. Amagezi amatuufu",
      description: language === 'en'
        ? "Get tips for the Ugandan market—like bulk buying at Nakasero or managing Yaka."
        : "Funa amagezi ku ngeri y'okutereka mu Uganda - nga okugula ebintu e Nakasero oba okukekkereza Yaka."
    },
    {
      icon: "🛡️",
      title: language === 'en' ? "4. Total Privacy" : "4. Obukuumi bw'Ebyama",
      description: language === 'en'
        ? "We don't store your data. Everything is processed locally and disappears when you refresh."
        : "Tetutereka bikwata ku nsimbi zo. Buli kimu kiggwawo ssesini lwe n'eggwaako."
    }
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-black text-slate-900 mb-2">{t.howWorksTitle}</h2>
        <p className="text-slate-600">{t.howWorksSub}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {steps.map((step, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="text-4xl mb-4">{step.icon}</div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">{step.title}</h3>
            <p className="text-slate-600 text-sm leading-relaxed">{step.description}</p>
          </div>
        ))}
      </div>

      <div className="bg-yellow-50 border border-yellow-100 p-8 rounded-3xl text-center">
        <h3 className="text-xl font-bold text-yellow-800 mb-3">{t.readyToSave}</h3>
        <p className="text-yellow-700 text-sm mb-6 max-w-md mx-auto">
          {language === 'en' 
            ? "Take control of your Mobile Money today. Every small Boda trip or extra 500 airtime counts!"
            : "Tandika okufuga ensimbi zo leero. Buli Boda oba Airtime w'okekkereza aba mugezi!"}
        </p>
        <button 
          onClick={onBack}
          className="bg-yellow-500 text-white px-8 py-3 rounded-xl font-bold hover:bg-yellow-600 transition-colors shadow-lg shadow-yellow-200"
        >
          {language === 'en' ? 'Start Now' : 'Tandika Kati'}
        </button>
      </div>
      
      <button 
        onClick={onBack}
        className="mt-8 mx-auto flex items-center gap-2 text-slate-400 hover:text-slate-600 font-medium transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
        </svg>
        {t.backToDash}
      </button>
    </div>
  );
};

export default HowItWorks;
