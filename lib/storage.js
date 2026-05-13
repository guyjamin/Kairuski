import { generateId } from './utils';

const STORAGE_KEY = 'fintrack_projects';

export function getProjects() {
  if (typeof window === 'undefined') return [];
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
}

export function saveProjects(projects) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}

export function getProject(id) {
  return getProjects().find(p => p.id === id) || null;
}

export function saveProject(project) {
  const projects = getProjects();
  const idx = projects.findIndex(p => p.id === project.id);
  if (idx >= 0) projects[idx] = project;
  else projects.unshift(project);
  saveProjects(projects);
}

export function deleteProject(id) {
  saveProjects(getProjects().filter(p => p.id !== id));
}

// ===== SEED DATA =====
export function seedIfEmpty() {
  if (getProjects().length > 0) return;

  const demoProjects = [
    {
      id: generateId(),
      name: 'Emergency Fund',
      targetAmount: 500000,
      description: 'Build a 6-month emergency safety net',
      createdAt: new Date(Date.now() - 30 * 86400000).toISOString(),
      transactions: [
        { id: generateId(), type: 'saving', amount: 50000, description: 'January savings', date: '2025-01-15' },
        { id: generateId(), type: 'saving', amount: 45000, description: 'February savings', date: '2025-02-14' },
        { id: generateId(), type: 'saving', amount: 30000, description: 'March savings', date: '2025-03-10' },
        { id: generateId(), type: 'expense', amount: 5000, description: 'Bank fees', date: '2025-02-28' },
        { id: generateId(), type: 'saving', amount: 50000, description: 'April savings', date: '2025-04-12' },
      ],
    },
    {
      id: generateId(),
      name: 'New Laptop',
      targetAmount: 120000,
      description: 'MacBook Pro for development work',
      createdAt: new Date(Date.now() - 15 * 86400000).toISOString(),
      transactions: [
        { id: generateId(), type: 'saving', amount: 20000, description: 'Initial deposit', date: '2025-04-01' },
        { id: generateId(), type: 'saving', amount: 15000, description: 'Side project income', date: '2025-04-20' },
        { id: generateId(), type: 'expense', amount: 3000, description: 'Missing transfer fees', date: '2025-04-15' },
      ],
    },
    {
      id: generateId(),
      name: 'Family Vacation',
      targetAmount: 250000,
      description: 'Diani Beach holiday December 2025',
      createdAt: new Date(Date.now() - 7 * 86400000).toISOString(),
      transactions: [
        { id: generateId(), type: 'saving', amount: 10000, description: 'Monthly set aside', date: '2025-05-01' },
      ],
    },
  ];

  saveProjects(demoProjects);
}
