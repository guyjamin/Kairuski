// ===== UTILITIES =====

export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 6);
}

export function formatKES(amount) {
  return new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-KE', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function formatDateShort(dateStr) {
  const d = new Date(dateStr);
  const now = new Date();
  const diff = Math.floor((now - d) / 86400000);
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Yesterday';
  if (diff < 7) return `${diff}d ago`;
  return d.toLocaleDateString('en-KE', { day: 'numeric', month: 'short' });
}

export function getTotalSaved(project) {
  return project.transactions.filter(t => t.type === 'saving').reduce((s, t) => s + t.amount, 0);
}

export function getTotalExpenses(project) {
  return project.transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
}

export function getBalance(project) {
  return getTotalSaved(project) - getTotalExpenses(project);
}

export function getRemaining(project) {
  return Math.max(0, project.targetAmount - getBalance(project));
}

export function getProgress(project) {
  if (project.targetAmount <= 0) return 0;
  return Math.min(100, Math.round((getBalance(project) / project.targetAmount) * 100));
}

export function getStatusInfo(progress) {
  if (progress >= 100) return { label: 'Completed', color: 'emerald', bg: 'bg-emerald-100', text: 'text-emerald-700', dot: 'bg-emerald-500' };
  if (progress >= 75) return { label: 'Nearly Done', color: 'emerald', bg: 'bg-emerald-50', text: 'text-emerald-600', dot: 'bg-emerald-400' };
  if (progress >= 50) return { label: 'Halfway', color: 'amber', bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-400' };
  if (progress >= 25) return { label: 'On Track', color: 'blue', bg: 'bg-blue-50', text: 'text-blue-700', dot: 'bg-blue-400' };
  return { label: 'Just Started', color: 'gray', bg: 'bg-gray-100', text: 'text-gray-600', dot: 'bg-gray-400' };
}

export function todayStr() {
  return new Date().toISOString().split('T')[0];
}
