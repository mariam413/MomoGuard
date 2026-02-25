
import React from 'react';
import { AnalysisResult, Language } from '../types';
import { translations } from '../translations';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

interface Props {
  data: AnalysisResult;
  maskAmounts: boolean;
  language: Language;
  onBack: () => void;
}

const COLORS = ['#EAB308', '#EF4444', '#3B82F6', '#10B981', '#F97316', '#8B5CF6', '#EC4899', '#64748B'];

const AnalysisView: React.FC<Props> = ({ data, maskAmounts, language, onBack }) => {
  const t = translations[language];
  const sortedCategories = [...data.categories].sort((a, b) => b.amount - a.amount);
  const top3Names = sortedCategories.slice(0, 3).map(c => c.name);
  
  const chartData = data.categories.map(c => ({ name: c.name, value: c.amount }));
  const hasSuggested = data.categories.some(c => c.suggestedBudget !== undefined && c.suggestedBudget > 0);

  const CurrencyDisplay = ({ amount, isSmall = false }: { amount: number, isSmall?: boolean }) => {
    const formatted = `UGX ${amount.toLocaleString()}`;
    if (!maskAmounts) return <span>{formatted}</span>;
    return (
      <span 
        className={`hover:blur-none cursor-help transition-all duration-300 ${isSmall ? 'blur-[3px]' : 'blur-[6px]'}`}
        title="Hover to reveal"
      >
        {formatted}
      </span>
    );
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-sm font-medium text-slate-500 mb-1">{t.totalIncome}</p>
          <p className="text-2xl font-bold text-emerald-600">
            <CurrencyDisplay amount={data.totalIncome} />
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-sm font-medium text-slate-500 mb-1">{t.totalExpenses}</p>
          <p className="text-2xl font-bold text-rose-600">
            <CurrencyDisplay amount={data.totalExpense} />
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-sm font-medium text-slate-500 mb-1">{t.netBalance}</p>
          <p className={`text-2xl font-bold ${data.netBalance >= 0 ? 'text-blue-600' : 'text-rose-600'}`}>
            <CurrencyDisplay amount={data.netBalance} />
          </p>
        </div>
      </div>

      {/* Leak Spotter Section */}
      <div className="bg-white border-2 border-blue-100 rounded-3xl overflow-hidden shadow-sm">
        <div className="bg-blue-50 px-6 py-4 flex items-center justify-between border-b border-blue-100">
          <div className="flex items-center gap-2">
            <span className="text-2xl animate-bounce">💧</span>
            <h3 className="text-lg font-black text-blue-900 uppercase tracking-tight">{t.leakSpotter}</h3>
          </div>
          <span className="text-[10px] bg-blue-200 text-blue-700 px-2 py-0.5 rounded-full font-bold uppercase">{t.leakAlert}</span>
        </div>
        <div className="p-6">
          {data.leaks && data.leaks.length > 0 ? (
            <div className="space-y-4">
              {data.leaks.map((leak, idx) => (
                <div key={idx} className="bg-slate-50 border border-slate-100 p-4 rounded-2xl flex flex-col md:flex-row md:items-center gap-4 transition-all hover:border-blue-200">
                   <div className="bg-white p-3 rounded-xl shadow-sm border border-blue-50 flex flex-col items-center justify-center min-w-[120px]">
                      <p className="text-[10px] text-slate-400 font-bold uppercase">{t.estMonthlyLoss}</p>
                      <p className="text-lg font-black text-rose-600">
                        <CurrencyDisplay amount={leak.estimatedMonthlyCost} isSmall />
                      </p>
                   </div>
                   <div className="flex-1">
                      <h4 className="font-bold text-slate-800 flex items-center gap-2">
                        {leak.pattern}
                        <span className="text-[10px] bg-slate-200 text-slate-600 px-1.5 py-0.5 rounded font-normal uppercase">{leak.frequency}</span>
                      </h4>
                      <div className="mt-2 flex items-start gap-2 bg-emerald-50 p-2 rounded-lg border border-emerald-100">
                        <span className="text-sm">✅</span>
                        <p className="text-xs text-emerald-800 italic">
                          <span className="font-bold">{t.tryThisInstead}</span> {leak.betterAlternative}
                        </p>
                      </div>
                   </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6 text-slate-400 flex flex-col items-center gap-2">
              <span className="text-3xl">🛡️</span>
              <p className="text-sm font-medium">{t.noLeaks}</p>
            </div>
          )}
        </div>
      </div>

      {hasSuggested && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <span className="text-xl">📊</span> {language === 'en' ? 'Budget Comparison' : 'Okupima omugeto'}
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.categories} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                <YAxis hide />
                <Tooltip 
                  formatter={(value: number) => maskAmounts ? '***' : `UGX ${value.toLocaleString()}`}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Legend />
                <Bar name={language === 'en' ? 'Actual' : 'Enkozesa'} dataKey="amount" fill="#EAB308" radius={[4, 4, 0, 0]} />
                <Bar name={language === 'en' ? 'Target' : 'Omugeto'} dataKey="suggestedBudget" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-4">{language === 'en' ? 'Expense Breakdown' : 'Ebikozesebwa'}</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value: number) => maskAmounts ? '***' : `UGX ${value.toLocaleString()}`}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="mt-4 space-y-2">
            {data.categories.map((c, idx) => {
              const topRank = top3Names.indexOf(c.name);
              const isTop3 = topRank !== -1;
              return (
                <div key={idx} className={`p-3 rounded-xl border transition-all ${isTop3 ? 'bg-yellow-50 border-yellow-200 shadow-sm' : 'bg-white border-transparent'}`}>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-600 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></span>
                      <span className={isTop3 ? 'font-bold text-slate-900' : ''}>{c.name}</span>
                      {isTop3 && (
                        <span className="text-[10px] bg-yellow-200 text-yellow-800 px-1.5 py-0.5 rounded font-black uppercase">Top {topRank + 1}</span>
                      )}
                    </span>
                    <span className="font-bold text-slate-800">
                      <CurrencyDisplay amount={c.amount} isSmall />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-yellow-50 border border-yellow-100 p-6 rounded-2xl shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">💡</span>
              <h3 className="text-lg font-bold text-yellow-800">{t.habitAnalysis}</h3>
            </div>
            <p className="text-yellow-900 mb-4 font-medium italic text-sm">{data.summary}</p>
            <ul className="space-y-3">
              {data.insights.map((insight, idx) => (
                <li key={idx} className="flex gap-3 text-sm text-yellow-800">
                  <span className="font-bold text-yellow-400">•</span>
                  {insight}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-2xl shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">💰</span>
              <h3 className="text-lg font-bold text-emerald-800">{t.actionableTips}</h3>
            </div>
            <ul className="space-y-3">
              {data.recommendations.map((rec, idx) => (
                <li key={idx} className="flex gap-3 text-sm text-emerald-800">
                  <span className="bg-emerald-200 w-5 h-5 flex items-center justify-center rounded-full text-[10px] font-bold flex-shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  {rec}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center gap-6 mt-12 border-t border-slate-100 pt-8">
        <button 
          onClick={onBack}
          className="bg-yellow-500 text-white px-8 py-3 rounded-xl font-bold hover:bg-yellow-600 transition-all shadow-lg shadow-yellow-200 active:scale-[0.98] flex items-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          {t.backToDash}
        </button>
        <p className="text-[10px] text-slate-400 text-center italic">
          MoMoGuard AI • {language === 'en' ? 'Privacy mode active' : 'Obukuumi bwa ssesini'}: {maskAmounts ? 'YES' : 'NO'}
        </p>
      </div>
    </div>
  );
};

export default AnalysisView;
