"use client";

export default function ConfirmModal({
  title,
  text,
  confirmLabel,
  onConfirm,
  onCancel,
}: {
  title: string;
  text: string;
  confirmLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/40" onClick={onCancel}></div>
      <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 sm:inset-x-0 sm:mx-auto sm:max-w-[400px] bg-white rounded-[8px] shadow-[0_12px_40px_rgba(11,20,26,0.22)] p-4">
        <h3 className="text-[16px] font-medium">{title}</h3>
        <p className="text-[14px] text-wasub leading-[1.5] mt-1.5">{text}</p>
        <div className="flex gap-2 mt-4">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 h-10 rounded-[6px] bg-white border border-waline text-[14px] font-medium hover:bg-[#F0F2F5]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 h-10 rounded-[6px] bg-danger text-white text-[14px] font-medium"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}