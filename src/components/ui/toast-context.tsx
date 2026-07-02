'use client';

import { createContext, useContext, useReducer, useCallback } from 'react';
import { ToastContainer } from './toast';
import type { ToastData, ToastVariant } from './toast';

interface ToastState {
  toasts: ToastData[];
  queue: ToastData[];
}

type ToastAction =
  | { type: 'ADD'; toast: ToastData }
  | { type: 'DISMISS'; id: string }
  | { type: 'SHIFT_QUEUE' };

const MAX_VISIBLE = 3;

function toastReducer(state: ToastState, action: ToastAction): ToastState {
  switch (action.type) {
    case 'ADD': {
      if (state.toasts.length < MAX_VISIBLE) {
        return { ...state, toasts: [...state.toasts, action.toast] };
      }
      return { ...state, queue: [...state.queue, action.toast] };
    }
    case 'DISMISS': {
      const toasts = state.toasts.filter((t) => t.id !== action.id);
      if (state.queue.length > 0 && toasts.length < MAX_VISIBLE) {
        const [next, ...rest] = state.queue;
        return { toasts: [...toasts, next], queue: rest };
      }
      return { ...state, toasts };
    }
    case 'SHIFT_QUEUE': {
      if (state.queue.length > 0 && state.toasts.length < MAX_VISIBLE) {
        const [next, ...rest] = state.queue;
        return { toasts: [...state.toasts, next], queue: rest };
      }
      return state;
    }
    default:
      return state;
  }
}

interface ToastContextValue {
  addToast: (variant: ToastVariant, title: string, description?: string) => void;
  dismissToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

let toastCounter = 0;

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(toastReducer, { toasts: [], queue: [] });

  const addToast = useCallback((variant: ToastVariant, title: string, description?: string) => {
    const id = `toast-${++toastCounter}`;
    const toast: ToastData = { id, variant, title, description };
    dispatch({ type: 'ADD', toast });

    setTimeout(() => {
      dispatch({ type: 'DISMISS', id });
    }, 5000);
  }, []);

  const dismissToast = useCallback((id: string) => {
    dispatch({ type: 'DISMISS', id });
  }, []);

  return (
    <ToastContext.Provider value={{ addToast, dismissToast }}>
      {children}
      <ToastContainer toasts={state.toasts} onDismiss={dismissToast} />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}
