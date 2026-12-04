import Image from "next/image";
import { ReactNode } from "react";

export default function AuthShell({ children }: { children: ReactNode }) {
  return (
    <main className="bg-white text-waink font-manrope antialiased">
      <Image
        src="/assets/overlay.svg"
        alt=""
        fill
        className="fixed inset-0 h-full w-full object-cover opacity-50 pointer-events-none"
      />
      <div className="relative min-h-dvh flex items-center justify-center px-4 py-3">
        <div className="w-full max-w-[400px] flex justify-center">{children}</div>
      </div>
    </main>
  );
}