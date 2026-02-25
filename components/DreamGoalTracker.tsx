
import React, { useState } from 'react';
import { Language, SavingsGoal } from '../types';
import { translations } from '../translations';

interface Props {
  language: Language;
  goals: SavingsGoal[];
  onAddGoal: (goal: SavingsGoal) => void;
  onUpdateGoalProgress: (id: string, amount: number) => void;
}

const DreamGoalTracker: React.FC<Props> = ({ language, goals, onAddGoal, onUpdateGoalProgress }) => {
  const t = translations[language];
  const [isAdding, setIsAdding] = useState(false);
  const [newGoal, setNewGoal] = useState({ name: '', target: '' });

  const leakCalculation = {
    daily: 1000,
    monthly: 30000,
    sixMonth: 180000,
    yearly: 365000,
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoal.name || !newGoal.target) return;
    onAddGoal({
      id: Date.now().toString(),
      name: newGoal.name,
      targetAmount: parseInt(newGoal.target),
      currentAmount: 0,
      icon: '🎯'
    });
    setNewGoal({ name: '', target: '' });
    setIsAdding(false);
  };

  return (
    <div className="space-y-6">
      {/* Leak Multiplier Widget */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-6 rounded-3xl text-white shadow-xl overflow-hidden relative">
        <div className="absolute top-0 right-0 opacity-10 text-8xl -mr-8 -mt-8 rotate-12">💰</div>
        <h3 className="text-xl font-black mb-1">{t.multiplierTitle}</h3>
        <p className="text-slate-400 text-sm mb-6">{t.multiplierSub}</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative z-10">
          <div className="bg-white/5 border border-white/10 p-4 rounded-2xl backdrop-blur-sm">
            <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">{t.oneMonth}</p>
            <p className="text-lg font-bold text-yellow-500">UGX {leakCalculation.monthly.toLocaleString()}</p>
            <p className="text-xs text-slate-300 mt-2 flex items-center gap-2">
              🍱 {Math.floor(leakCalculation.monthly / 3000)} {t.kikomando}
            </p>
          </div>
          <div className="bg-white/5 border border-white/10 p-4 rounded-2xl backdrop-blur-sm">
            <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">{t.sixMonths}</p>
            <p className="text-lg font-bold text-yellow-500">UGX {leakCalculation.sixMonth.toLocaleString()}</p>
            <p className="text-xs text-slate-300 mt-2 flex items-center gap-2">
              🧱 {Math.floor(leakCalculation.sixMonth / 35000)} {t.cement}
            </p>
          </div>
          <div className="bg-white/5 border border-white/10 p-4 rounded-2xl backdrop-blur-sm">
            <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">{t.oneYear}</p>
            <p className="text-lg font-bold text-yellow-500">UGX {leakCalculation.yearly.toLocaleString()}</p>
            <p className="text-xs text-slate-300 mt-2 flex items-center gap-2">
              🎓 1 {t.schoolFees}
            </p>
          </div>
        </div>
        
        <div className="mt-4 pt-4 border-t border-white/10 text-center">
          <p className="text-xs italic text-slate-400">{t.dailyLeak}</p>
        </div>
      </div>

      {/* Goals List */}
      <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <span>{t.dreamGoals}</span>
            <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-bold">LIVE</span>
          </h3>
          <button 
            onClick={() => setIsAdding(!isAdding)}
            className="text-sm font-bold text-yellow-600 hover:text-yellow-700 transition-colors"
          >
            {isAdding ? 'Cancel' : `+ ${t.setGoal}`}
          </button>
        </div>

        {isAdding && (
          <form onSubmit={handleSubmit} className="mb-8 p-4 bg-slate-50 rounded-2xl border border-slate-100 animate-in fade-in zoom-in-95">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">{t.goalName}</label>
                <input 
                  type="text" 
                  value={newGoal.name}
                  onChange={e => setNewGoal({...newGoal, name: e.target.value})}
                  className="w-full p-2 bg-white border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-yellow-400"
                  placeholder="e.g. New Solar Panel"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">{t.targetAmount}</label>
                <input 
                  type="number" 
                  value={newGoal.target}
                  onChange={e => setNewGoal({...newGoal, target: e.target.value})}
                  className="w-full p-2 bg-white border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-yellow-400"
                  placeholder="e.g. 500000"
                />
              </div>
            </div>
            <button className="w-full mt-4 bg-slate-900 text-white py-2 rounded-xl font-bold hover:bg-slate-800 transition-colors">
              Save Goal
            </button>
          </form>
        )}

        <div className="space-y-4">
          {goals.length === 0 ? (
            <div className="text-center py-10">
              <div className="text-4xl mb-2 opacity-20">🚀</div>
              <p className="text-slate-400 text-sm">No goals set yet. What are you dreaming of?</p>
            </div>
          ) : (
            goals.map(goal => {
              const progress = Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
              return (
                <div key={goal.id} className="group p-4 bg-slate-50 rounded-2xl border border-transparent hover:border-yellow-200 transition-all">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{goal.icon}</span>
                      <div>
                        <h4 className="font-bold text-slate-800">{goal.name}</h4>
                        <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest">
                          UGX {goal.currentAmount.toLocaleString()} / {goal.targetAmount.toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-black text-slate-800">{Math.round(progress)}%</span>
                    </div>
                  </div>
                  <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-yellow-500 rounded-full transition-all duration-1000" 
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <div className="mt-3 flex gap-2">
                    <button 
                      onClick={() => onUpdateGoalProgress(goal.id, 5000)}
                      className="text-[10px] font-bold bg-white border border-slate-200 px-3 py-1 rounded-lg hover:bg-yellow-50 hover:border-yellow-200 transition-colors"
                    >
                      + 5,000 Save
                    </button>
                    <button 
                      onClick={() => onUpdateGoalProgress(goal.id, 10000)}
                      className="text-[10px] font-bold bg-white border border-slate-200 px-3 py-1 rounded-lg hover:bg-yellow-50 hover:border-yellow-200 transition-colors"
                    >
                      + 10,000 Save
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default DreamGoalTracker;
