export default function Footer() {
  return (
    <footer className="bg-footbg text-white">
      <div className="max-w-[1160px] mx-auto px-5 pt-14 pb-8">
        <div className="grid md:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10">
          <div>
            <a href="/" className="flex items-center gap-2">
              <img src="/assets/logo.svg" alt="WhatsMe" className="w-9 h-9" />
              <span className="text-[20px] font-semibold tracking-[-0.01em]">Whats<span className="text-brand">Me</span></span>
            </a>
            <p className="text-[14px] leading-[1.6] text-white/60 mt-4 max-w-[280px]">WhatsApp message templates with files and formatting, ready to share in one click.</p>
            <a href="/sign-up" className="inline-flex h-11 px-6 rounded-full bg-brand text-waink text-[15px] font-medium items-center hover:bg-brandhover mt-5">Get Started</a>
          </div>
          <div>
            <p className="text-[15px] font-medium">Product</p>
            <ul className="mt-3.5 flex flex-col gap-2.5 text-[14px] text-white/70">
              <li><a href="/#features" className="hover:text-white">Features</a></li>
              <li><a href="/#how" className="hover:text-white">How it works</a></li>
              <li><a href="/#pricing" className="hover:text-white">Pricing</a></li>
              <li><a href="/auth" className="hover:text-white">Log In</a></li>
            </ul>
          </div>
          <div>
            <p className="text-[15px] font-medium">Support</p>
            <ul className="mt-3.5 flex flex-col gap-2.5 text-[14px] text-white/70">
              <li><a href="/#support" className="hover:text-white">Help &amp; FAQ</a></li>
              <li><a href="mailto:help@maviimedia.com" className="hover:text-white">Email Support</a></li>
              <li><a href="/app" className="hover:text-white">Support Centre</a></li>
            </ul>
          </div>
          <div>
            <p className="text-[15px] font-medium">Legal</p>
            <ul className="mt-3.5 flex flex-col gap-2.5 text-[14px] text-white/70">
              <li><a href="/terms" className="hover:text-white">Terms of Service</a></li>
              <li><a href="/privacy" className="hover:text-white">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row items-center gap-4">
          <p className="text-[13px] text-white/50">© 2026 WhatsMe. Managed by Maviimedia.</p>
          <div className="flex items-center gap-5 text-[13px] text-white/50 sm:ml-4">
            <a href="/terms" className="hover:text-white">Terms</a>
            <a href="/privacy" className="hover:text-white">Privacy</a>
          </div>
          <div className="flex items-center gap-2.5 sm:ml-auto">
            <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center text-[16px] hover:bg-white/10"><i className="ri-instagram-fill"></i></a>
            <a href="#" aria-label="YouTube" className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center text-[16px] hover:bg-white/10"><i className="ri-youtube-fill"></i></a>
            <a href="#" aria-label="LinkedIn" className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center text-[16px] hover:bg-white/10"><i className="ri-linkedin-fill"></i></a>
            <a href="#" aria-label="Facebook" className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center text-[16px] hover:bg-white/10"><i className="ri-facebook-fill"></i></a>
          </div>
        </div>
      </div>
    </footer>
  );
}