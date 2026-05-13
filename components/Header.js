'use client';

import Link from 'next/link';
import { Wallet, ArrowLeft, MoreVertical, Lock, Unlock, ShieldCheck } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { useAdmin } from '@/context/AdminContext';
import { ProjectMenuModal, ProjectModal, ConfirmDeleteProjectModal } from '@/components/Modals';
import AdminPinModal from '@/components/AdminPinModal';
import { removeProject } from '@/lib/api';
import { useRouter } from 'next/navigation';

// ===== HOME HEADER =====
export function HomeHeader() {
  const { openModal } = useApp();
  const { isAdmin, logoutAdmin } = useAdmin();

  function handleAdminToggle() {
    if (isAdmin) {
      logoutAdmin();
    } else {
      openModal(<AdminPinModal />);
    }
  }

  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-white/80 border-b border-gray-100">
      <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900 tracking-tight">The Kairu's Vault</h1>
          <p className="text-xs text-gray-400 font-medium">Savings, Goals and Expenses</p>
        </div>
        <div className="flex items-center gap-2">
          {isAdmin && (
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" /> Admin
            </span>
          )}
          <button
            onClick={handleAdminToggle}
            title={isAdmin ? 'Lock admin' : 'Admin login'}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
              isAdmin
                ? 'bg-emerald-100 hover:bg-emerald-200 text-emerald-700'
                : 'bg-gray-100 hover:bg-gray-200 text-gray-500'
            }`}
          >
            {isAdmin ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
          </button>
          <div className="w-9 h-9 rounded-full bg-emerald-100 flex items-center justify-center">
            <Wallet className="w-4 h-4 text-emerald-600" />
          </div>
        </div>
      </div>
    </header>
  );
}

// ===== DASHBOARD HEADER =====
export function DashboardHeader({ project, onRefresh }) {
  const { openModal, closeModal, showToast } = useApp();
  const { isAdmin, logoutAdmin } = useAdmin();
  const router = useRouter();

  function handleEdit() {
    openModal(
      <ProjectModal editId={project.id} onDone={() => { closeModal(); onRefresh?.(); }} />
    );
  }

  function handleDeleteConfirm() {
    openModal(
      <ConfirmDeleteProjectModal
        project={project}
        onConfirm={async () => {
          await removeProject(project.id);
          closeModal();
          showToast('Project deleted', 'success');
          router.push('/');
        }}
      />
    );
  }

  function handleMenu() {
    openModal(
      <ProjectMenuModal
        projectId={project.id}
        onEdit={handleEdit}
        onDelete={() => { closeModal(); setTimeout(handleDeleteConfirm, 50); }}
      />
    );
  }

  function handleAdminToggle() {
    if (isAdmin) {
      logoutAdmin();
    } else {
      openModal(<AdminPinModal />);
    }
  }

  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-white/80 border-b border-gray-100">
      <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-3">
        <Link href="/" className="w-9 h-9 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
          <ArrowLeft className="w-4 h-4 text-gray-600" />
        </Link>
        <div className="flex-1 min-w-0">
          <h1 className="text-lg font-bold text-gray-900 truncate">{project.name}</h1>
          <p className="text-xs text-gray-400">Project Dashboard</p>
        </div>
        <button
          onClick={handleAdminToggle}
          title={isAdmin ? 'Lock admin' : 'Admin login'}
          className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
            isAdmin ? 'bg-emerald-100 hover:bg-emerald-200 text-emerald-700' : 'bg-gray-100 hover:bg-gray-200 text-gray-500'
          }`}
        >
          {isAdmin ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
        </button>
        {isAdmin && (
          <button onClick={handleMenu} className="w-9 h-9 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
            <MoreVertical className="w-4 h-4 text-gray-600" />
          </button>
        )}
      </div>
    </header>
  );
}
