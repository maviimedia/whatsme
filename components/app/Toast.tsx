"use client";

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";

const ToastCtx = createContext<(msg: string) => void>(() => {});

export const useToast = () => useContext(ToastCtx);

export default function ToastProvider({ children }: { children: ReactNode }) {
  const [msg, setMsg] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = useCallback((m: string) => {
    setMsg(m);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setMsg(null), 2200);
  }, []);

  return (
    <ToastCtx.Provider value={show}>
      {children}
      {msg && (
        <div className="fixed left-1/2 -translate-x-1/2 bottom-[68px] lg:bottom-6 z-[60] bg-waink text-white text-[13px] font-medium pl-3 pr-3.5 py-2 rounded-full shadow-[0_6px_24px_rgba(11,20,26,0.25)] flex items-center gap-1.5 pointer-events-none">
          <i className="ri-information-line text-[15px] text-brand"></i>
          {msg}
        </div>
      )}
    </ToastCtx.Provider>
  );
}