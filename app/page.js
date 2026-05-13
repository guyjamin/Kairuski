'use client';

import { useEffect, useState } from 'react';
import { PiggyBank } from 'lucide-react';
import { HomeHeader } from '@/components/Header';
import ProjectCard from '@/components/ProjectCard';
import FAB from '@/components/FAB';
import { useApp } from '@/context/AppContext';
import { useAdmin } from '@/context/AdminContext';
import { ProjectModal } from '@/components/Modals';
import { fetchProjects, seedIfEmpty } from '@/lib/api';

export default function HomePage() {
  const { openModal, closeModal } = useApp();
  const { isAdmin } = useAdmin();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadProjects() {
    setLoading(true);
    const data = await fetchProjects();
    setProjects(data);
    setLoading(false);
  }

  useEffect(() => {
    async function init() {
      await seedIfEmpty();
      await loadProjects();
    }
    init();
  }, []);

  function handleAddProject() {
    openModal(
      <ProjectModal onDone={() => { closeModal(); loadProjects(); }} />
    );
  }

  if (loading) {
    return (
      <>
        <HomeHeader />
        <main className="px-4 pt-4 space-y-3">
          {[1, 2, 3].map(i => (
            <div key={i} className="skeleton rounded-2xl h-32" />
          ))}
        </main>
      </>
    );
  }

  return (
    <>
      <HomeHeader />
      <main className="px-4 pt-4">
        {projects.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 anim-fade-up">
            <div className="empty-illustration mb-6">
              <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-emerald-100 to-emerald-50 flex items-center justify-center mx-auto shadow-lg shadow-emerald-100">
                <PiggyBank className="w-12 h-12 text-emerald-500" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">No Projects Yet</h2>
            <p className="text-gray-400 mb-8 max-w-xs">
              {isAdmin
                ? 'Create your first savings project to get started'
                : "The admin hasn't created any projects yet. Check back soon!"}
            </p>
            {isAdmin && (
              <button
                onClick={handleAddProject}
                className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-semibold shadow-lg shadow-emerald-600/30 transition-all hover:shadow-xl hover:scale-105 active:scale-95"
              >
                Create First Project
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="mb-4 anim-fade-up">
              <div className="flex items-center justify-between mb-1">
                <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Projects</h2>
                <span className="text-xs text-gray-300 font-medium">
                  {projects.length} project{projects.length !== 1 ? 's' : ''}
                </span>
              </div>
            </div>
            <div className="space-y-3">
              {projects.map((p, i) => (
                <ProjectCard key={p.id} project={p} index={i} />
              ))}
            </div>
          </>
        )}
      </main>
      <FAB onClick={handleAddProject} />
    </>
  );
}
