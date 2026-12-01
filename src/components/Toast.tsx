import React, { useEffect } from "react";
import { CheckCircle2, X } from "lucide-react";

interface ToastProps {
  message: string | null;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, onClose }) => {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => {
      onClose();
    }, 3500);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div className="fixed top-20 right-4 z-50 flex items-center gap-3 bg-[#5B1316] border border-amber-300/40 text-[#FAF6EE] px-4 py-3 rounded-2xl shadow-2xl animate-in slide-in-from-top-4 duration-300">
      <CheckCircle2 className="w-5 h-5 text-amber-300 shrink-0" />
      <span className="text-xs sm:text-sm font-semibold">{message}</span>
      <button
        onClick={onClose}
        className="p-1 text-amber-200 hover:text-white rounded-lg transition"
        aria-label="Dismiss"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
