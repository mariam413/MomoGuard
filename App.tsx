
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import TransactionInput from './components/TransactionInput';
import AnalysisView from './components/AnalysisView';
import HowItWorks from './components/HowItWorks';
import PrivacySettings from './components/PrivacySettings';
import DreamGoalTracker from './components/DreamGoalTracker';
import { analyzeTransactions } from './services/geminiService';
import { AnalysisResult, AppState, PrivacySettingsState, Language, SavingsGoal } from './types';
import { translations } from './translations';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>('idle');
  const [language, setLanguage] = useState<Language>('en');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [goals, setGoals] = useState<SavingsGoal[]>([]);
  const [privacy, setPrivacy] = useState<PrivacySettingsState>({
    maskBalances: false,
    anonymizeData: true
  });

  const t = translations[language];

  // Load settings and goals from localStorage
  useEffect(() => {
    const savedPrivacy = localStorage.getItem('momoguard_privacy');
    if (savedPrivacy) {
      try { setPrivacy(JSON.parse(savedPrivacy)); } catch (e) {}
    }
    const savedLang = localStorage.getItem('momoguard_lang');
    if (savedLang === 'en' || savedLang === 'lg') {
      setLanguage(savedLang);
    }
    const savedGoals = localStorage.getItem('momoguard_goals');
    if (savedGoals) {
      try { setGoals(JSON.parse(savedGoals)); } catch (e) {}
    }
  }, []);

  const saveGoals = (newGoals: SavingsGoal[]) => {
    setGoals(newGoals);
    localStorage.setItem('momoguard_goals', JSON.stringify(newGoals));
  };

  const handleAddGoal = (goal: SavingsGoal) => {
    saveGoals([...goals, goal]);
  };

  const handleUpdateGoalProgress = (id: string, amount: number) => {
    const newGoals = goals.map(g => 
      g.id === id ? { ...g, currentAmount: g.currentAmount + amount } : g
    );
    saveGoals(newGoals);
  };

  const updatePrivacy = (newSettings: PrivacySettingsState) => {
    setPrivacy(newSettings);
    localStorage.setItem('momoguard_privacy', JSON.stringify(newSettings));
  };

  const toggleLanguage = () => {
    const newLang = language === 'en' ? 'lg' : 'en';
    setLanguage(newLang);
    localStorage.setItem('momoguard_lang', newLang);
  };

  const handleAnalyze = async (text: string) => {
    setState('analyzing');
    setError(null);
    
    let processedText = text;
    if (privacy.anonymizeData) {
      processedText = text.replace(/(?:256|0)7[0-9]{7}/g, '[PHONE]');
      processedText = processedText.replace(/(?:ID|Ref)[:\s]+[a-zA-Z0-9]+/gi, '[ID]');
    }

    try {
      const analysis = await analyzeTransactions(processedText, language);
      setResult(analysis);
      setState('result');
    } catch (err: any) {
      console.error(err);
      setError(language === 'en' 
        ? "MoMoGuard couldn't process this. Please try again later."
        : "MoMoGuard alemeddwa okukebera bino. Gezaako nate mu maaso.");
      setState('idle');
    }
  };

  const handleReset = () => {
    setState('idle');
    setResult(null);
    setError(null);
  };

  const handleHowItWorks = () => setState('how-it-works');
  const handlePrivacy = () => setState('privacy');

  return (
    <div className="min-h-screen pb-24 md:pb-12">
      <Header 
        onReset={handleReset} 
        onHowItWorks={handleHowItWorks} 
        onPrivacy={handlePrivacy}
        language={language}
        onToggleLanguage={toggleLanguage}
      />
      
      <main className="max-w-4xl mx-auto px-4 mt-8">
        {state === 'privacy' && (
          <PrivacySettings 
            settings={privacy} 
            onUpdate={updatePrivacy} 
            onBack={() => result ? setState('result') : setState('idle')}
            onClearData={() => {
              handleReset();
              saveGoals([]);
              alert(language === 'en' ? "Data cleared." : "Ebikwata ku nsimbi bisanguddwa.");
            }}
            language={language}
          />
        )}

        {state === 'how-it-works' && (
          <HowItWorks onBack={handleReset} language={language} />
        )}

        {state === 'idle' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-12">
            <div className="text-center">
              <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
                {t.heroTitle}
              </h1>
              <p className="text-slate-600 max-w-lg mx-auto text-sm md:text-base">
                {t.heroSub}
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
              <div className="lg:col-span-3">
                <TransactionInput 
                  onAnalyze={handleAnalyze} 
                  isLoading={state === 'analyzing'}
                  language={language}
                />
              </div>
              <div className="lg:col-span-2">
                <DreamGoalTracker 
                  language={language} 
                  goals={goals}
                  onAddGoal={handleAddGoal}
                  onUpdateGoalProgress={handleUpdateGoalProgress}
                />
              </div>
            </div>

            {error && (
              <div className="bg-rose-50 border border-rose-100 p-4 rounded-xl text-rose-600 text-sm flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                </svg>
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div 
                onClick={handleHowItWorks}
                className="bg-white p-5 rounded-2xl border border-slate-100 flex items-start gap-4 cursor-pointer hover:border-yellow-200 hover:shadow-md hover:bg-yellow-50/10 transition-all active:scale-[0.98] group"
              >
                <div className="bg-yellow-100 p-2 rounded-lg text-yellow-600 group-hover:scale-110 transition-transform">💸</div>
                <div>
                  <h4 className="font-bold text-slate-800 group-hover:text-yellow-700 transition-colors">{t.leakDetection}</h4>
                  <p className="text-xs text-slate-500">{t.leakDesc}</p>
                </div>
              </div>
              <div 
                onClick={handlePrivacy}
                className="bg-white p-5 rounded-2xl border border-slate-100 flex items-start gap-4 cursor-pointer hover:border-emerald-200 hover:shadow-md hover:bg-emerald-50/10 transition-all active:scale-[0.98] group"
              >
                <div className="bg-emerald-100 p-2 rounded-lg text-emerald-600 group-hover:scale-110 transition-transform">🛡️</div>
                <div>
                  <h4 className="font-bold text-slate-800 group-hover:text-emerald-700 transition-colors">{t.safeAnalysis}</h4>
                  <p className="text-xs text-slate-500">{t.safeDesc}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {state === 'analyzing' && (
          <div className="flex flex-col items-center justify-center min-h-[400px]">
            <div className="relative">
              <div className="w-20 h-20 border-4 border-yellow-200 border-t-yellow-500 rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center text-xl">🛡️</div>
            </div>
            <h3 className="text-xl font-bold text-slate-800 mt-6">{t.thinking}</h3>
            <p className="text-slate-500 mt-2 animate-pulse">
              {language === 'en' ? 'Scanning patterns...' : 'Kebera enkola y\'ensimbi...'}
            </p>
          </div>
        )}

        {state === 'result' && result && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-slate-800">{t.reportTitle}</h2>
              <div className="flex gap-2">
                <button 
                  onClick={handlePrivacy}
                  className={`p-2 rounded-lg transition-colors ${privacy.maskBalances ? 'bg-yellow-500 text-white' : 'bg-slate-100 text-slate-500'}`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                  </svg>
                </button>
                <button 
                  onClick={handleReset}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg text-sm font-medium transition-colors"
                >
                  {t.newScan}
                </button>
              </div>
            </div>
            <AnalysisView 
              data={result} 
              maskAmounts={privacy.maskBalances} 
              language={language} 
              onBack={handleReset}
            />
          </div>
        )}
      </main>

      {/* Persistent Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 py-3 px-6 flex justify-around items-center md:hidden z-50">
         <button onClick={handleReset} className={`flex flex-col items-center gap-1 ${state === 'idle' ? 'text-yellow-600' : 'text-slate-400'}`}>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            <span className="text-[10px]">{t.newScan}</span>
         </button>
         <button onClick={handleHowItWorks} className={`flex flex-col items-center gap-1 ${state === 'how-it-works' ? 'text-yellow-600' : 'text-slate-400'}`}>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
            </svg>
            <span className="text-[10px]">{t.howItWorks}</span>
         </button>
         <button onClick={handlePrivacy} className={`flex flex-col items-center gap-1 ${state === 'privacy' ? 'text-yellow-600' : 'text-slate-400'}`}>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
            <span className="text-[10px]">{t.privacy}</span>
         </button>
      </nav>
    </div>
  );
};

export default App;
