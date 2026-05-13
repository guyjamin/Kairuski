'use client';

import { useState } from 'react';
import { ArrowUpCircle, ArrowDownCircle, Trash2, Receipt, PlusCircle } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { useAdmin } from '@/context/AdminContext';
import { TransactionModal, ConfirmDeleteTransactionModal } from '@/components/Modals';
import { removeTransaction } from '@/lib/api';
import { formatKES, formatDateShort } from '@/lib/utils';

export default function TransactionList({ project, onRefresh }) {
  const { openModal, closeModal, showToast } = useApp();
  const { isAdmin } = useAdmin();
  const [filter, setFilter] = useState('all');

  let txns = [...project.transactions].sort((a, b) => new Date(b.date) - new Date(a.date));
  if (filter !== 'all') txns = txns.filter(t => t.type === filter);

  function handleAddTransaction() {
    openModal(
      <TransactionModal projectId={project.id} onDone={() => { closeModal(); onRefresh?.(); }} />
    );
  }

  function handleDeleteTransaction(txnId) {
    openModal(
      <ConfirmDeleteTransactionModal
        onConfirm={async () => {
          await removeTransaction(txnId);
          closeModal();
          showToast('Transaction deleted', 'success');
          onRefresh?.();
        }}
      />
    );
  }

  const pills = [
    { key: 'all', label: 'All' },
    { key: 'saving', label: 'Savings' },
    { key: 'expense', label: 'Expenses' },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 mb-4 anim-fade-up anim-stagger-5 opacity-0">
      <div className="p-5 pb-3">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-gray-700">Recent Activity</h3>
          {isAdmin && (
            <button
              onClick={handleAddTransaction}
              className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 transition-colors flex items-center gap-1"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              Add
            </button>
          )}
        </div>

        {/* Filter Pills */}
        <div className="flex gap-2 mb-4">
          {pills.map(p => (
            <button
              key={p.key}
              onClick={() => setFilter(p.key)}
              className={`filter-pill px-3 py-1.5 rounded-full text-xs font-medium ${filter === p.key ? 'active' : 'bg-gray-100 text-gray-600'}`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {txns.length === 0 ? (
        <div className="px-5 pb-6 text-center">
          <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center mx-auto mb-3">
            <Receipt className="w-6 h-6 text-gray-300" />
          </div>
          <p className="text-sm text-gray-400">No transactions yet</p>
          <p className="text-xs text-gray-300 mt-1">
            {isAdmin ? 'Add your first saving or expense' : 'No activity recorded yet'}
          </p>
        </div>
      ) : (
        <div>
          {txns.map((t, i) => {
            const isSaving = t.type === 'saving';
            return (
              <div
                key={t.id}
                className={`flex items-center gap-3 px-5 py-3 ${i < txns.length - 1 ? 'border-t border-gray-50' : ''} hover:bg-gray-50/50 transition-colors`}
              >
                <div className={`w-10 h-10 rounded-xl ${isSaving ? 'bg-emerald-50' : 'bg-red-50'} flex items-center justify-center flex-shrink-0`}>
                  {isSaving
                    ? <ArrowUpCircle className="w-5 h-5 text-emerald-500" />
                    : <ArrowDownCircle className="w-5 h-5 text-red-400" />
                  }
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">
                    {t.description || (isSaving ? 'Savings' : 'Expense')}
                  </p>
                  <p className="text-xs text-gray-400">{formatDateShort(t.date)}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className={`text-sm font-bold ${isSaving ? 'text-emerald-600' : 'text-red-500'}`}>
                    {isSaving ? '+' : '-'}{formatKES(t.amount)}
                  </p>
                </div>
                {isAdmin && (
                  <button
                    onClick={() => handleDeleteTransaction(t.id)}
                    className="w-7 h-7 rounded-lg hover:bg-red-50 flex items-center justify-center flex-shrink-0 opacity-40 hover:opacity-100 transition-all"
                  >
                    <Trash2 className="w-3.5 h-3.5 text-red-400" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
