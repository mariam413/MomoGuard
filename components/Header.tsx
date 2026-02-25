
import React from 'react';
import { Language } from '../types';
import { translations } from '../translations';

interface Props {
  onReset: () => void;
  onHowItWorks: () => void;
  onPrivacy: () => void;
  language: Language;
  onToggleLanguage: () => void;
}

const Header: React.FC<Props> = ({ onReset, onHowItWorks, onPrivacy, language, onToggleLanguage }) => {
  const t = translations[language];

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
        <div 
          onClick={onReset}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="bg-yellow-500 p-1.5 rounded-lg group-hover:rotate-12 transition-transform shadow-lg shadow-yellow-200">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-6 h-6">
              <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 6a.75.75 0 00-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 000-1.5h-3.75V6z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <span className="text-xl font-black tracking-tight text-slate-800">MoMo<span className="text-yellow-600">Guard</span></span>
            <div className="text-[10px] font-bold text-yellow-600 uppercase tracking-widest leading-none">Guardian AI</div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <nav className="flex items-center gap-4 text-sm font-medium text-slate-500">
            <button onClick={onHowItWorks} className="hover:text-yellow-600 transition-colors">
              {t.howItWorks}
            </button>
            <button onClick={onPrivacy} className="hover:text-yellow-600 transition-colors">
              {t.privacy}
            </button>
          </nav>
          
          <button 
            onClick={onToggleLanguage}
            className="flex items-center gap-1.5 text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-600 px-3 py-1.5 rounded-full transition-colors"
          >
            <span>🌐</span>
            {language === 'en' ? 'Luganda' : 'English'}
          </button>

          <div className="bg-yellow-100 px-3 py-1 rounded-full text-[10px] font-bold text-yellow-700 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full animate-pulse"></span>
            UGANDA 🇺🇬
          </div>
        </div>

        <div className="md:hidden flex items-center gap-2">
          <button 
            onClick={onToggleLanguage}
            className="text-xs font-bold bg-slate-100 text-slate-600 px-2 py-1 rounded-lg"
          >
            {language === 'en' ? 'LG' : 'EN'}
          </button>
          <button onClick={onPrivacy} className="p-2 text-slate-400">
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
