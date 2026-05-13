import { supabase } from './supabase';
import { generateId } from './utils';

// ===== PROJECTS =====

export async function fetchProjects() {
  const { data, error } = await supabase
    .from('projects')
    .select('*, transactions(*)')
    .order('created_at', { ascending: false });
  if (error) { console.error('fetchProjects error:', error); return []; }
  return data.map(mapProject);
}

export async function fetchProject(id) {
  const { data, error } = await supabase
    .from('projects')
    .select('*, transactions(*)')
    .eq('id', id)
    .single();
  if (error) { console.error('fetchProject error:', error); return null; }
  return mapProject(data);
}

export async function createProject({ name, targetAmount, description }) {
  const id = generateId();
  const { error } = await supabase.from('projects').insert({
    id,
    name,
    target_amount: targetAmount,
    description: description || null,
    created_at: new Date().toISOString(),
  });
  if (error) throw error;
  return id;
}

export async function updateProject(id, { name, targetAmount, description }) {
  const { error } = await supabase
    .from('projects')
    .update({ name, target_amount: targetAmount, description: description || null })
    .eq('id', id);
  if (error) throw error;
}

export async function removeProject(id) {
  const { error } = await supabase.from('projects').delete().eq('id', id);
  if (error) throw error;
}

// ===== TRANSACTIONS =====

export async function addTransaction(projectId, { type, amount, description, date }) {
  const { error } = await supabase.from('transactions').insert({
    id: generateId(),
    project_id: projectId,
    type,
    amount,
    description: description || null,
    date,
    created_at: new Date().toISOString(),
  });
  if (error) throw error;
}

export async function removeTransaction(txnId) {
  const { error } = await supabase.from('transactions').delete().eq('id', txnId);
  if (error) throw error;
}

// ===== SEED =====
export async function seedIfEmpty() {
  const { count } = await supabase
    .from('projects')
    .select('*', { count: 'exact', head: true });
  if (count > 0) return;

  const projects = [
    {
      id: generateId(),
      name: "Emergency Fund",
      target_amount: 500000,
      description: 'Build a 6-month emergency safety net',
      created_at: new Date(Date.now() - 30 * 86400000).toISOString(),
      txns: [
        { type: 'saving', amount: 50000, description: 'January savings', date: '2025-01-15' },
        { type: 'saving', amount: 45000, description: 'February savings', date: '2025-02-14' },
        { type: 'saving', amount: 30000, description: 'March savings', date: '2025-03-10' },
        { type: 'expense', amount: 5000, description: 'Bank fees', date: '2025-02-28' },
        { type: 'saving', amount: 50000, description: 'April savings', date: '2025-04-12' },
      ],
    },
    {
      id: generateId(),
      name: 'New Laptop',
      target_amount: 120000,
      description: 'MacBook Pro for development work',
      created_at: new Date(Date.now() - 15 * 86400000).toISOString(),
      txns: [
        { type: 'saving', amount: 20000, description: 'Initial deposit', date: '2025-04-01' },
        { type: 'saving', amount: 15000, description: 'Side project income', date: '2025-04-20' },
        { type: 'expense', amount: 3000, description: 'Transfer fees', date: '2025-04-15' },
      ],
    },
    {
      id: generateId(),
      name: 'Family Vacation',
      target_amount: 250000,
      description: 'Diani Beach holiday December 2025',
      created_at: new Date(Date.now() - 7 * 86400000).toISOString(),
      txns: [
        { type: 'saving', amount: 10000, description: 'Monthly set aside', date: '2025-05-01' },
      ],
    },
  ];

  for (const p of projects) {
    await supabase.from('projects').insert({
      id: p.id, name: p.name, target_amount: p.target_amount,
      description: p.description, created_at: p.created_at,
    });
    for (const t of p.txns) {
      await supabase.from('transactions').insert({
        id: generateId(), project_id: p.id, ...t,
        created_at: new Date().toISOString(),
      });
    }
  }
}

// ===== MAPPER =====
function mapProject(row) {
  return {
    id: row.id,
    name: row.name,
    targetAmount: row.target_amount,
    description: row.description || '',
    createdAt: row.created_at,
    transactions: (row.transactions || []).map(t => ({
      id: t.id,
      type: t.type,
      amount: t.amount,
      description: t.description || '',
      date: t.date,
    })),
  };
}
