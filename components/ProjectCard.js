'use client';

import { useRouter } from 'next/navigation';
import { getProgress, getRemaining, getTotalSaved, getStatusInfo, formatKES } from '@/lib/utils';

export default function ProjectCard({ project, index }) {
  const router = useRouter();
  const progress = getProgress(project);
  const remaining = getRemaining(project);
  const saved = getTotalSaved(project);
  const status = getStatusInfo(progress);
  const delay = ['', 'anim-stagger-1', 'anim-stagger-2', 'anim-stagger-3', 'anim-stagger-4', 'anim-stagger-5'][Math.min(index + 1, 5)];

  return (
    <div
      className={`project-card bg-white rounded-2xl p-5 shadow-sm border border-gray-100 cursor-pointer anim-fade-up ${delay} opacity-0`}
      onClick={() => router.push(`/project/${project.id}`)}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className={`status-dot ${status.dot}`} />
            <span className={`text-xs font-medium ${status.text}`}>{status.label}</span>
          </div>
          <h3 className="text-lg font-bold text-gray-900 truncate">{project.name}</h3>
          {project.description && (
            <p className="text-xs text-gray-400 truncate mt-0.5">{project.description}</p>
          )}
        </div>
        <div className="text-right ml-4">
          <div className="text-2xl font-extrabold text-emerald-600">{progress}%</div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden mb-3">
        <div
          className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-600 progress-bar-fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex items-center justify-between text-xs">
        <div>
          <span className="text-gray-400">Saved</span>
          <span className="font-semibold text-gray-700 ml-1">{formatKES(saved)}</span>
        </div>
        <div>
          <span className="text-gray-400">Remaining</span>
          <span className="font-semibold text-gray-700 ml-1">{formatKES(remaining)}</span>
        </div>
      </div>
    </div>
  );
}
