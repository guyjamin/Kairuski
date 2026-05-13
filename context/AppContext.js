'use client';

import { createContext, useContext, useReducer, useCallback } from 'react';

const AppContext = createContext(null);

const initialState = {
  projects: [],
  modal: { open: false, content: null },
  toasts: [],
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_PROJECTS':
      return { ...state, projects: action.payload };
    case 'OPEN_MODAL':
      return { ...state, modal: { open: true, content: action.payload } };
    case 'CLOSE_MODAL':
      return { ...state, modal: { open: false, content: null } };
    case 'ADD_TOAST':
      return { ...state, toasts: [...state.toasts, action.payload] };
    case 'REMOVE_TOAST':
      return { ...state, toasts: state.toasts.filter(t => t.id !== action.payload) };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const setProjects = useCallback((projects) => {
    dispatch({ type: 'SET_PROJECTS', payload: projects });
  }, []);

  const openModal = useCallback((content) => {
    dispatch({ type: 'OPEN_MODAL', payload: content });
  }, []);

  const closeModal = useCallback(() => {
    dispatch({ type: 'CLOSE_MODAL' });
  }, []);

  const showToast = useCallback((message, type = 'info') => {
    const id = Date.now().toString();
    dispatch({ type: 'ADD_TOAST', payload: { id, message, type } });
    setTimeout(() => {
      dispatch({ type: 'REMOVE_TOAST', payload: id });
    }, 2800);
  }, []);

  return (
    <AppContext.Provider value={{ ...state, setProjects, openModal, closeModal, showToast }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
