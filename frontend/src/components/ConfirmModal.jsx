function ConfirmModal({
  isOpen,
  title,
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
  variant = "danger",
  onConfirm,
  onCancel,
}) {
  if (!isOpen) {
    return null;
  }

  const confirmButtonClass =
    variant === "danger"
      ? "bg-red-500 text-white hover:bg-red-400"
      : "bg-indigo-500 text-white hover:bg-indigo-400";

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center px-6">
      {/* Backdrop */}
      <div
        onClick={onCancel}
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
      ></div>

      {/* Modal */}
      <div className="relative w-full max-w-md rounded-3xl border border-white/10 bg-slate-900 p-6 shadow-2xl shadow-slate-950/60">
        <div className="mb-5">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-red-400/20 bg-red-500/10 text-red-300">
            !
          </div>

          <h2 className="text-2xl font-bold text-white">{title}</h2>

          <p className="mt-3 leading-7 text-slate-300">{message}</p>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            onClick={onCancel}
            className="rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3 font-semibold text-white transition hover:bg-white/[0.08]"
          >
            {cancelText}
          </button>

          <button
            onClick={onConfirm}
            className={`rounded-xl px-5 py-3 font-semibold transition ${confirmButtonClass}`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;