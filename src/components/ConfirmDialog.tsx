"use client";

import { useEffect, useRef } from "react";

/** iOS-style alert built on the native <dialog>: Cancel plus one destructive action. */
export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onClose,
}: {
  open: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className="alert m-auto w-[270px] overflow-hidden rounded-[14px] bg-sheet/95 p-0 text-label backdrop-blur-xl"
    >
      <div className="px-4 pt-5 pb-4 text-center">
        <h2 className="text-[17px] font-semibold">{title}</h2>
        <p className="mt-1 text-[13px]">{message}</p>
      </div>
      <div className="grid grid-cols-2 border-t border-separator text-[17px]">
        <button type="button" onClick={onClose} className="border-e border-separator py-[11px] font-semibold text-tint">
          {cancelLabel}
        </button>
        <button
          type="button"
          onClick={() => {
            onConfirm();
            onClose();
          }}
          className="py-[11px] text-destructive"
        >
          {confirmLabel}
        </button>
      </div>
    </dialog>
  );
}
