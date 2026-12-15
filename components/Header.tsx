"use client";

import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-waline">
        <div className="max-w-[1160px] mx-auto px-5 h-[72px] flex items-center gap-8">
          <a href="/" className="flex items-center gap-2.5 shrink-0">
            <img src="/assets/logo.svg" alt="WhatsMe" className="w-10 h-10" />
            <span className="text-[21px] font-semibold tracking-[-0.01em]">Whats<span className="text-branddark">Me</span></span>
          </a>
          <nav className="hidden lg:flex items-center gap-8 text-[15px] font-medium">
            <a href="/#features" className="hover:text-branddark">Features</a>
            <a href="/#how" className="hover:text-branddark">How it works</a>
            <a href="/#pricing" className="hover:text-branddark">Pricing</a>
            <a href="/#support" className="hover:text-branddark">Support</a>
          </nav>
          <div className="hidden lg:flex items-center gap-5 ml-auto">
            <a href="/auth" className="text-[15px] font-medium hover:text-branddark">Log In</a>
            <a href="/sign-up" className="h-11 px-6 rounded-full bg-brand text-waink text-[15px] font-medium flex items-center hover:bg-brandhover">Get Started</a>
          </div>
          <button type="button" onClick={() => setOpen(true)} aria-label="Menu" className="lg:hidden ml-auto w-11 h-11 flex items-center justify-center text-[30px]"><i className="ri-menu-fill"></i></button>
        </div>
      </header>

      <div className={open ? "fixed inset-0 z-50 lg:hidden" : "hidden fixed inset-0 z-50 lg:hidden"} onClick={() => setOpen(false)}></div>
      <aside id="mobileMenu" className={"fixed top-0 right-0 z-[60] h-full w-[320px] max-w-[88vw] bg-white transition-transform duration-300 ease-out lg:hidden flex flex-col " + (open ? "" : "translate-x-full")} style={{ boxShadow: "-12px 0 32px rgba(16,20,24,0.14)" }}>
        <div className="h-[72px] shrink-0 flex items-center gap-2.5 px-5 border-b border-waline">
          <img src="/assets/logo.svg" alt="WhatsMe" className="w-9 h-9" />
          <span className="text-[19px] font-semibold flex-1">Whats<span className="text-branddark">Me</span></span>
          <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="w-10 h-10 rounded-full border border-waline flex items-center justify-center text-[19px]"><i className="ri-close-line"></i></button>
        </div>
        <nav className="px-5 py-3 flex flex-col text-[17px] font-medium">
          <a href="/#features" onClick={() => setOpen(false)} className="flex items-center gap-3 py-3.5 border-b border-waline"><i className="ri-chat-ai-4-line text-[20px] text-branddark"></i>Features</a>
          <a href="/#how" onClick={() => setOpen(false)} className="flex items-center gap-3 py-3.5 border-b border-waline"><i className="ri-route-line text-[20px] text-branddark"></i>How it works</a>
          <a href="/#pricing" onClick={() => setOpen(false)} className="flex items-center gap-3 py-3.5 border-b border-waline"><i className="ri-receipt-line text-[20px] text-branddark"></i>Pricing</a>
          <a href="/#support" onClick={() => setOpen(false)} className="flex items-center gap-3 py-3.5 border-b border-waline"><i className="ri-question-line text-[20px] text-branddark"></i>Support</a>
        </nav>
        <div className="px-5 mt-4 flex flex-col gap-2">
          <a href="/sign-up" className="h-12 rounded-full bg-brand text-waink text-[16px] font-medium flex items-center justify-center">Get Started</a>
          <a href="/auth" className="h-12 rounded-full bg-white border border-waink/60 text-[16px] font-medium flex items-center justify-center">Log In</a>
        </div>
        <div className="mt-auto px-5 py-5 border-t border-waline">
          <p className="text-[13px] font-medium text-wasub">Need help?</p>
          <a href="/#support" onClick={() => setOpen(false)} className="flex items-center gap-2 mt-2 text-[15px] font-medium text-branddark"><i className="ri-question-line text-[18px]"></i>Visit the Support Centre</a>
          <a href="mailto:help@maviimedia.com" className="flex items-center gap-2 mt-2.5 text-[15px] font-medium text-branddark"><i className="ri-mail-line text-[18px]"></i>Email Support</a>
          <div className="flex items-center gap-2 mt-4">
            <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-full border border-waline flex items-center justify-center text-[16px] text-wasub"><i className="ri-instagram-fill"></i></a>
            <a href="#" aria-label="YouTube" className="w-9 h-9 rounded-full border border-waline flex items-center justify-center text-[16px] text-wasub"><i className="ri-youtube-fill"></i></a>
            <a href="#" aria-label="LinkedIn" className="w-9 h-9 rounded-full border border-waline flex items-center justify-center text-[16px] text-wasub"><i className="ri-linkedin-fill"></i></a>
            <a href="#" aria-label="Facebook" className="w-9 h-9 rounded-full border border-waline flex items-center justify-center text-[16px] text-wasub"><i className="ri-facebook-fill"></i></a>
          </div>
        </div>
      </aside>
    </>
  );
}