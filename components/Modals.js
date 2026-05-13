'use client';

import { X, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';
import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { createProject, updateProject, fetchProject, addTransaction, removeProject } from '@/lib/api';
import { todayStr } from '@/lib/utils';

// ===== ADD / EDIT PROJECT =====
export function ProjectModal({ editId = null, onDone }) {
  const { closeModal, showToast } = useApp();
  const [name, setName] = useState('');
  const [target, setTarget] = useState('');
  const [desc, setDesc] = useState('');
  const [loading, setLoading] = useState(false);
  const [initialized, setInitialized] = useState(!editId);

  // Load existing values if editing
  if (editId && !initialized) {
    fetchProject(editId).then(p => {
      if (p) { setName(p.name); setTarget(p.targetAmount); setDesc(p.description || ''); }
      setInitialized(true);
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const t = parseFloat(target);
    if (!name.trim() || !t || t <= 0) { showToast('Please fill in all required fields', 'error'); return; }
    setLoading(true);
    try {
      if (editId) {
        await updateProject(editId, { name: name.trim(), targetAmount: t, description: desc.trim() });
        showToast('Project updated!', 'success');
      } else {
        await createProject({ name: name.trim(), targetAmount: t, description: desc.trim() });
        showToast('Project created!', 'success');
      }
      closeModal();
      onDone?.();
    } catch (err) {
      showToast('Something went wrong. Check your connection.', 'error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">{editId ? 'Edit Project' : 'New Project'}</h2>
        <button onClick={closeModal} className="w-9 h-9 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
          <X className="w-4 h-4 text-gray-500" />
        </button>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Project Name *</label>
          <input type="text" required value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Emergency Fund"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 placeholder-gray-300 text-sm transition-all" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Target Amount (KES) *</label>
          <input type="number" required min="1" value={target} onChange={e => setTarget(e.target.value)} placeholder="e.g. 500000"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 placeholder-gray-300 text-sm transition-all" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Description <span className="text-gray-400">(optional)</span></label>
          <textarea rows={2} value={desc} onChange={e => setDesc(e.target.value)} placeholder="What's this savings goal for?"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 placeholder-gray-300 text-sm transition-all resize-none" />
        </div>
        <button type="submit" disabled={loading}
          className="w-full mt-2 py-3.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white rounded-2xl font-semibold shadow-lg shadow-emerald-600/30 transition-all hover:shadow-xl active:scale-[0.98]">
          {loading ? 'Saving…' : editId ? 'Save Changes' : 'Create Project'}
        </button>
      </form>
    </div>
  );
}

// ===== ADD TRANSACTION =====
export function TransactionModal({ projectId, onDone }) {
  const { closeModal, showToast } = useApp();
  const [txnType, setTxnType] = useState('saving');
  const [amount, setAmount] = useState('');
  const [desc, setDesc] = useState('');
  const [date, setDate] = useState(todayStr());
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const amt = parseFloat(amount);
    if (!amt || amt <= 0) { showToast('Please enter a valid amount', 'error'); return; }
    setLoading(true);
    try {
      await addTransaction(projectId, { type: txnType, amount: amt, description: desc.trim(), date: date || todayStr() });
      closeModal();
      showToast(`${txnType === 'saving' ? 'Savings' : 'Expense'} recorded!`, 'success');
      onDone?.();
    } catch {
      showToast('Something went wrong. Check your connection.', 'error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">Add Transaction</h2>
        <button onClick={closeModal} className="w-9 h-9 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
          <X className="w-4 h-4 text-gray-500" />
        </button>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
          <div className="grid grid-cols-2 gap-2">
            <button type="button" onClick={() => setTxnType('saving')}
              className={`type-toggle px-4 py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all ${txnType === 'saving' ? 'active-saving' : 'bg-gray-100 text-gray-500'}`}>
              <ArrowUpCircle className="w-4 h-4" /> Saving
            </button>
            <button type="button" onClick={() => setTxnType('expense')}
              className={`type-toggle px-4 py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all ${txnType === 'expense' ? 'active-expense' : 'bg-gray-100 text-gray-500'}`}>
              <ArrowDownCircle className="w-4 h-4" /> Expense
            </button>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Amount (KES) *</label>
          <input type="number" required min="1" value={amount} onChange={e => setAmount(e.target.value)} placeholder="e.g. 5000"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 placeholder-gray-300 text-sm transition-all" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
          <input type="text" value={desc} onChange={e => setDesc(e.target.value)} placeholder="e.g. Monthly savings"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 placeholder-gray-300 text-sm transition-all" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Date</label>
          <input type="date" value={date} onChange={e => setDate(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 text-sm transition-all" />
        </div>
        <button type="submit" disabled={loading}
          className="w-full mt-2 py-3.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white rounded-2xl font-semibold shadow-lg shadow-emerald-600/30 transition-all hover:shadow-xl active:scale-[0.98]">
          {loading ? 'Saving…' : 'Add Transaction'}
        </button>
      </form>
    </div>
  );
}

// ===== PROJECT MENU =====
export function ProjectMenuModal({ projectId, onEdit, onDelete }) {
  const { closeModal } = useApp();
  return (
    <div className="p-6">
      <h2 className="text-lg font-bold text-gray-900 mb-4">Project Options</h2>
      <div className="space-y-2">
        <button onClick={() => { closeModal(); onEdit?.(); }}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 transition-colors text-left">
          <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
            <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-800">Edit Project</p>
            <p className="text-xs text-gray-400">Update name, target, or description</p>
          </div>
        </button>
        <button onClick={() => onDelete?.()}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-50 transition-colors text-left">
          <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center">
            <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
          </div>
          <div>
            <p className="text-sm font-semibold text-red-600">Delete Project</p>
            <p className="text-xs text-gray-400">Permanently remove this project</p>
          </div>
        </button>
      </div>
      <button onClick={closeModal} className="w-full mt-4 py-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-600 font-medium text-sm transition-colors">Cancel</button>
    </div>
  );
}

// ===== CONFIRM DELETE PROJECT =====
export function ConfirmDeleteProjectModal({ project, onConfirm }) {
  const { closeModal } = useApp();
  const [loading, setLoading] = useState(false);
  return (
    <div className="p-6 text-center">
      <div className="w-16 h-16 rounded-2xl bg-red-50 flex items-center justify-center mx-auto mb-4">
        <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
      </div>
      <h2 className="text-lg font-bold text-gray-900 mb-2">Delete Project?</h2>
      <p className="text-sm text-gray-400 mb-6">This will permanently delete "<strong className="text-gray-700">{project.name}</strong>" and all its transactions. This cannot be undone.</p>
      <div className="flex gap-3">
        <button onClick={closeModal} className="flex-1 py-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-600 font-semibold text-sm transition-colors">Cancel</button>
        <button disabled={loading} onClick={async () => { setLoading(true); await onConfirm?.(); }}
          className="flex-1 py-3 rounded-xl bg-red-500 hover:bg-red-600 disabled:opacity-60 text-white font-semibold text-sm shadow-lg shadow-red-500/30 transition-all active:scale-[0.98]">
          {loading ? 'Deleting…' : 'Delete'}
        </button>
      </div>
    </div>
  );
}

// ===== CONFIRM DELETE TRANSACTION =====
export function ConfirmDeleteTransactionModal({ onConfirm }) {
  const { closeModal } = useApp();
  const [loading, setLoading] = useState(false);
  return (
    <div className="p-6 text-center">
      <div className="w-16 h-16 rounded-2xl bg-red-50 flex items-center justify-center mx-auto mb-4">
        <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
      </div>
      <h2 className="text-lg font-bold text-gray-900 mb-2">Delete Transaction?</h2>
      <p className="text-sm text-gray-400 mb-6">This action cannot be undone.</p>
      <div className="flex gap-3">
        <button onClick={closeModal} className="flex-1 py-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-600 font-semibold text-sm transition-colors">Cancel</button>
        <button disabled={loading} onClick={async () => { setLoading(true); await onConfirm?.(); }}
          className="flex-1 py-3 rounded-xl bg-red-500 hover:bg-red-600 disabled:opacity-60 text-white font-semibold text-sm shadow-lg shadow-red-500/30 transition-all active:scale-[0.98]">
          {loading ? 'Deleting…' : 'Delete'}
        </button>
      </div>
    </div>
  );
}
