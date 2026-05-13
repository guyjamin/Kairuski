'use client';

import { useEffect, useState } from 'react';
import { use } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardHeader } from '@/components/Header';
import DashboardStats from '@/components/DashboardStats';
import DoughnutChart from '@/components/DoughnutChart';
import TransactionList from '@/components/TransactionList';
import FAB from '@/components/FAB';
import { useApp } from '@/context/AppContext';
import { TransactionModal } from '@/components/Modals';
import { fetchProject } from '@/lib/api';

export default function ProjectPage({ params }) {
  const { id } = use(params);
  const router = useRouter();
  const { openModal, closeModal } = useApp();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  async function loadProject() {
    const p = await fetchProject(id);
    if (!p) { router.push('/'); return; }
    setProject(p);
    setLoading(false);
  }

  useEffect(() => {
    loadProject();
  }, [id]);

  function handleAddTransaction() {
    openModal(
      <TransactionModal projectId={id} onDone={() => { closeModal(); loadProject(); }} />
    );
  }

  if (loading || !project) {
    return (
      <>
        <div className="sticky top-0 z-40 backdrop-blur-xl bg-white/80 border-b border-gray-100 h-[65px]" />
        <main className="px-4 pt-4 space-y-4">
          <div className="skeleton rounded-3xl h-64" />
          <div className="grid grid-cols-2 gap-3">
            {[1, 2, 3, 4].map(i => <div key={i} className="skeleton rounded-2xl h-24" />)}
          </div>
          <div className="skeleton rounded-2xl h-48" />
        </main>
      </>
    );
  }

  return (
    <>
      <DashboardHeader project={project} onRefresh={loadProject} />
      <main className="px-4 pt-4">
        <DashboardStats project={project} />
        <DoughnutChart project={project} />
        <TransactionList project={project} onRefresh={loadProject} />
      </main>
      <FAB onClick={handleAddTransaction} />
    </>
  );
}
