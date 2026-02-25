
import React, { useState } from 'react';
import { Language } from '../types';
import { translations } from '../translations';

interface Props {
  onAnalyze: (text: string) => void;
  isLoading: boolean;
  language: Language;
}

const TransactionInput: React.FC<Props> = ({ onAnalyze, isLoading, language }) => {
  const [text, setText] = useState('');
  const t = translations[language];

  const handleQuickAction = (type: 'budget' | 'habits' | 'sample') => {
    if (type === 'sample') {
      setText(`2026-02-01 Salary +800000\n2026-02-02 Groceries -45000\n2026-02-03 Boda to work -8000\n2026-02-04 Airtime topup -5000\n2026-02-05 Rent -300000`);
    } else if (type === 'budget') {
      setText(language === 'en' 
        ? `My monthly income is 1,200,000 UGX. Help me create a realistic monthly budget for a small family in Kampala.`
        : `Nfuna 1,200,000 UGX buli mweezi. Nnyamba nteekereze omugeto (budget) ogw'amagezi ogw'amaka amatonotono mu Kampala.`);
    } else if (type === 'habits') {
      setText(`History:\n2026-02-01 +500000 Salary\n2026-02-02 -5000 Airtime\n2026-02-03 -5000 Airtime\n2026-02-04 -5000 Airtime\n2026-02-05 -15000 Boda\n2026-02-06 -12000 Lunch\nAnalyze habits.`);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 mb-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
        <h2 className="text-xl font-bold text-slate-800">{t.quickActions}</h2>
        <div className="flex gap-2">
          <button 
            onClick={() => handleQuickAction('budget')}
            className="text-xs font-bold bg-yellow-50 text-yellow-700 px-3 py-1.5 rounded-full border border-yellow-100 hover:bg-yellow-100 transition-colors"
          >
            📋 {t.createBudget}
          </button>
          <button 
            onClick={() => handleQuickAction('habits')}
            className="text-xs font-bold bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full border border-blue-100 hover:bg-blue-100 transition-colors"
          >
            🔍 {t.analyzeHabits}
          </button>
          <button 
            onClick={() => handleQuickAction('sample')}
            className="text-xs font-bold bg-slate-50 text-slate-700 px-3 py-1.5 rounded-full border border-slate-100 hover:bg-slate-100 transition-colors"
          >
            ✨ {t.sampleData}
          </button>
        </div>
      </div>
      
      <p className="text-sm text-slate-500 mb-4">
        {language === 'en' ? 'Paste your mobile money history or describe your spending.' : 'Teekamu ebikwata ku nsimbi zo eza Mobile Money oba nnyonnyola gy'ozikozesa.'}
      </p>

      <textarea
        className="w-full h-48 p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-yellow-400 focus:border-transparent outline-none transition-all font-mono text-sm mb-4"
        placeholder={t.placeholder}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button
        onClick={() => onAnalyze(text)}
        disabled={isLoading || !text.trim()}
        className={`w-full py-4 rounded-xl font-bold text-white transition-all flex items-center justify-center gap-2 ${
          isLoading || !text.trim() 
            ? 'bg-slate-300 cursor-not-allowed' 
            : 'bg-yellow-500 hover:bg-yellow-600 active:scale-[0.98]'
        }`}
      >
        {isLoading ? (
          <>
            <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
            {t.thinking}
          </>
        ) : (
          <>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
            {t.askButton}
          </>
        )}
      </button>
    </div>
  );
};

export default TransactionInput;
