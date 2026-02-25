
import React from 'react';
import { PrivacySettingsState, Language } from '../types';
import { translations } from '../translations';

interface Props {
  settings: PrivacySettingsState;
  onUpdate: (settings: PrivacySettingsState) => void;
  onBack: () => void;
  onClearData: () => void;
  language: Language;
}

const PrivacySettings: React.FC<Props> = ({ settings, onUpdate, onBack, onClearData, language }) => {
  const t = translations[language];
  const toggleMask = () => onUpdate({ ...settings, maskBalances: !settings.maskBalances });
  const toggleAnonymize = () => onUpdate({ ...settings, anonymizeData: !settings.anonymizeData });

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-2xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-500">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
        </button>
        <h2 className="text-2xl font-black text-slate-900">{t.privacySettings}</h2>
      </div>

      <div className="space-y-6">
        <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-2xl flex items-start gap-4">
          <div className="text-2xl">🛡️</div>
          <div>
            <h3 className="font-bold text-emerald-800">{language === 'en' ? 'Our Zero-Storage Guarantee' : 'Obukuumi bwaffe Obutuufu'}</h3>
            <p className="text-emerald-700 text-sm leading-relaxed mt-1">
              {language === 'en' 
                ? "MoMoGuard is designed to be fully transient. Your transaction data never touches our database. It disappears when you close the tab."
                : "MoMoGuard tetutereka bikwata ku nsimbi zo. Ebintu byo biddamu okusanguka lw'oggalirawo omukutu guno."}
            </p>
          </div>
        </div>

        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm divide-y divide-slate-50">
          <div className="p-6 flex items-center justify-between">
            <div className="pr-8">
              <h4 className="font-bold text-slate-800">{t.maskBalances}</h4>
              <p className="text-xs text-slate-500 mt-1">{t.maskDesc}</p>
            </div>
            <button 
              onClick={toggleMask}
              className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${settings.maskBalances ? 'bg-yellow-500' : 'bg-slate-200'}`}
            >
              <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${settings.maskBalances ? 'translate-x-5' : 'translate-x-0'}`} />
            </button>
          </div>

          <div className="p-6 flex items-center justify-between">
            <div className="pr-8">
              <h4 className="font-bold text-slate-800">{t.anonymize}</h4>
              <p className="text-xs text-slate-500 mt-1">{t.anonymizeDesc}</p>
            </div>
            <button 
              onClick={toggleAnonymize}
              className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${settings.anonymizeData ? 'bg-yellow-500' : 'bg-slate-200'}`}
            >
              <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${settings.anonymizeData ? 'translate-x-5' : 'translate-x-0'}`} />
            </button>
          </div>
        </div>

        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6">
          <h4 className="font-bold text-slate-800 mb-2 text-rose-600">Danger Zone</h4>
          <p className="text-xs text-slate-500 mb-4">{language === 'en' ? 'Wipe all current session data from browser memory.' : 'Sangulawo byonna bye tukebezza kati mu ssimu yo.'}</p>
          <button 
            onClick={onClearData}
            className="w-full py-3 bg-rose-50 text-rose-600 rounded-xl font-bold hover:bg-rose-100 transition-colors border border-rose-100"
          >
            {t.clearData}
          </button>
        </div>

        <div className="text-center">
           <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Processed securely in Uganda 🇺🇬</p>
        </div>
      </div>
    </div>
  );
};

export default PrivacySettings;
