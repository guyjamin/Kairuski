'use client';

import { TrendingUp, TrendingDown, Scale, Target, CheckCircle2 } from 'lucide-react';
import { getProgress, getTotalSaved, getTotalExpenses, getBalance, getRemaining, getStatusInfo, formatKES } from '@/lib/utils';

export default function DashboardStats({ project }) {
  const progress = getProgress(project);
  const saved = getTotalSaved(project);
  const expenses = getTotalExpenses(project);
  const balance = getBalance(project);
  const remaining = getRemaining(project);
  const status = getStatusInfo(progress);
  const isCompleted = progress >= 100;

  const circ = 2 * Math.PI * 80;
  const offset = circ * (1 - progress / 100);

  return (
    <>
      {/* Progress Ring */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 text-center mb-4 anim-scale">
        {isCompleted && (
          <div className="mb-3 inline-flex items-center gap-1 px-3 py-1 bg-emerald-100 rounded-full text-emerald-700 text-xs font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Goal Reached!
          </div>
        )}
        <div className="relative w-44 h-44 mx-auto mb-4">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 180 180">
            <circle cx="90" cy="90" r="80" fill="none" className="progress-ring-bg" strokeWidth="10" />
            <circle
              cx="90" cy="90" r="80" fill="none"
              stroke={isCompleted ? '#059669' : '#10b981'}
              strokeWidth="10"
              strokeDasharray={circ}
              strokeDashoffset={offset}
              className="progress-ring-fill circle-progress"
              style={{ '--circumference': circ }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-extrabold text-gray-900 stat-number">{progress}%</span>
            <span className="text-xs text-gray-400 font-medium">of target</span>
          </div>
        </div>
        <h2 className="text-sm font-semibold text-gray-500 mb-1">Target: {formatKES(project.targetAmount)}</h2>
        <div className="flex items-center justify-center gap-1.5">
          <span className={`status-dot ${status.dot}`} />
          <span className={`text-sm font-medium ${status.text}`}>{status.label}</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        {[
          { icon: TrendingUp, color: 'emerald', label: 'Total Saved', value: formatKES(saved), valueClass: 'text-gray-900', delay: 'anim-stagger-1' },
          { icon: TrendingDown, color: 'red', label: 'Expenses', value: formatKES(expenses), valueClass: 'text-gray-900', delay: 'anim-stagger-2' },
          { icon: Scale, color: 'blue', label: 'Balance', value: formatKES(balance), valueClass: balance >= 0 ? 'text-gray-900' : 'text-red-600', delay: 'anim-stagger-3' },
          { icon: Target, color: 'amber', label: 'Remaining', value: formatKES(remaining), valueClass: 'text-gray-900', delay: 'anim-stagger-4' },
        ].map(({ icon: Icon, color, label, value, valueClass, delay }) => (
          <div key={label} className={`bg-white rounded-2xl p-4 shadow-sm border border-gray-100 anim-fade-up ${delay} opacity-0`}>
            <div className="flex items-center gap-2 mb-2">
              <div className={`w-8 h-8 rounded-xl bg-${color}-50 flex items-center justify-center`}>
                <Icon className={`w-4 h-4 text-${color}-${color === 'red' ? '500' : '600'}`} />
              </div>
            </div>
            <p className="text-xs text-gray-400 font-medium">{label}</p>
            <p className={`text-lg font-bold ${valueClass} stat-number`}>{value}</p>
          </div>
        ))}
      </div>

      {/* Progress Bar */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-4 anim-fade-up anim-stagger-4 opacity-0">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-gray-700">Progress</span>
          <span className="text-sm font-bold text-emerald-600">{progress}%</span>
        </div>
        <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-emerald-500 to-emerald-600 progress-bar-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between mt-2 text-xs text-gray-400">
          <span>{formatKES(balance)} saved</span>
          <span>{formatKES(project.targetAmount)} target</span>
        </div>
      </div>
    </>
  );
}
