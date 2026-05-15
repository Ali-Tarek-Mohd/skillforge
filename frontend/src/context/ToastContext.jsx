import { createContext, useContext, useState } from "react";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  function showToast(message, type = "success") {
    const id = Date.now();

    setToasts((currentToasts) => [
      ...currentToasts,
      {
        id,
        message,
        type,
      },
    ]);

    setTimeout(() => {
      setToasts((currentToasts) =>
        currentToasts.filter((toast) => toast.id !== id)
      );
    }, 3000);
  }

  function removeToast(id) {
    setToasts((currentToasts) =>
      currentToasts.filter((toast) => toast.id !== id)
    );
  }

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      <div className="fixed right-6 top-24 z-[100] grid w-[calc(100%-3rem)] max-w-sm gap-3">
        {toasts.map((toast) => (
          <ToastItem
            key={toast.id}
            toast={toast}
            onRemove={() => removeToast(toast.id)}
          />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

function ToastItem({ toast, onRemove }) {
  const styles =
    toast.type === "error"
      ? "border-red-400/20 bg-red-500/10 text-red-200"
      : toast.type === "warning"
      ? "border-amber-400/20 bg-amber-500/10 text-amber-200"
      : "border-emerald-400/20 bg-emerald-500/10 text-emerald-200";

  const dotStyles =
    toast.type === "error"
      ? "bg-red-400"
      : toast.type === "warning"
      ? "bg-amber-400"
      : "bg-emerald-400";

  return (
    <div
      className={`rounded-2xl border px-4 py-3 shadow-2xl shadow-slate-950/40 backdrop-blur-xl ${styles}`}
    >
      <div className="flex items-start gap-3">
        <span className={`mt-2 h-2 w-2 rounded-full ${dotStyles}`}></span>

        <p className="min-w-0 flex-1 text-sm font-medium leading-6">
          {toast.message}
        </p>

        <button
          onClick={onRemove}
          className="text-sm opacity-70 transition hover:opacity-100"
        >
          ✕
        </button>
      </div>
    </div>
  );
}

export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used inside ToastProvider");
  }

  return context;
}