export type ToastType = 'success' | 'error' | 'info';

export interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

type ToastListener = (toast: Toast) => void;

const listeners: ToastListener[] = [];

export function subscribe(listener: ToastListener): () => void {
  listeners.push(listener);
  return () => {
    const index = listeners.indexOf(listener);
    if (index > -1) {
      listeners.splice(index, 1);
    }
  };
}

function showToast(message: string, type: ToastType): void {
  const toast: Toast = {
    id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
    message,
    type,
  };
  
  listeners.forEach(listener => listener(toast));
}

export function showSuccess(message: string): void {
  showToast(message, 'success');
}

export function showError(message: string): void {
  showToast(message, 'error');
}

export function showInfo(message: string): void {
  showToast(message, 'info');
}
