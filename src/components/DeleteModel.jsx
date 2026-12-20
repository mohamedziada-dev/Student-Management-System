


export default function DeleteModel({ isOpen, onClose, onConfirm, studentName, isLoading }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
      <div className="w-full max-w-md rounded-2xl border border-app-border bg-card-bg p-6 shadow-xl">
        <h3 className="text-xl font-bold text-app-text">
          Confirm Delete
        </h3>
        <p className="mt-2 text-sm text-muted-text">
          Are you sure you want to delete{" "}
          <span className="font-semibold text-app-text capitalize">
            {studentName}
          </span>
          ? This action cannot be undone.
        </p>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            disabled={isLoading}
            onClick={onClose}
            className="cursor-pointer rounded-lg border border-app-border bg-app-bg px-4 py-2 text-sm font-medium text-app-text transition hover:bg-app-border disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={isLoading}
            onClick={onConfirm}
            className="cursor-pointer rounded-lg bg-danger px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-danger-hover disabled:opacity-50"
          >
            {isLoading ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}