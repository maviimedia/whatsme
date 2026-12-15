import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Privacy Policy — WhatsMe",
  description:
    "How WhatsMe collects, uses and protects your information, templates and files.",
  alternates: { canonical: "/privacy" },
};

export default function Page() {
  return (
    <>
      <Header />
      <section className="bg-herobg">
        <div className="max-w-[1160px] mx-auto px-5 py-12 lg:py-16">
          <h1 className="text-[40px] lg:text-[48px] leading-[1.12] font-medium tracking-[-0.01em]">Privacy Policy</h1>
          <p className="text-[15px] text-wasub mt-3">Last updated: 2 December 2026</p>
        </div>
      </section>

      <main className="max-w-[760px] mx-auto px-5 py-12">
        <h2 className="text-[20px] font-medium mt-9">1. What we collect</h2>
        <p className="text-[15px] text-wasub leading-[1.65] mt-2.5">We collect the information you give us when you create an account (name, email and mobile number), the templates and files you create and store in WhatsMe, and basic technical information needed to run the service, such as device and browser details.</p>
        <h2 className="text-[20px] font-medium mt-9">2. How we use it</h2>
        <p className="text-[15px] text-wasub leading-[1.65] mt-2.5">We use your information only to provide and improve WhatsMe: to run your account, store and show your templates, let you share them to WhatsApp, respond to your support emails, and keep the service secure.</p>
        <h2 className="text-[20px] font-medium mt-9">3. Sharing</h2>
        <p className="text-[15px] text-wasub leading-[1.65] mt-2.5">We do not sell your personal information. Your templates and files are private to your account. When you tap Share, the message and files are handed to WhatsApp at your direction, and WhatsApp’s own privacy policy applies from that point.</p>
        <h2 className="text-[20px] font-medium mt-9">4. Storage and security</h2>
        <p className="text-[15px] text-wasub leading-[1.65] mt-2.5">Your data is stored on secure servers with access controls. We keep your templates and files for as long as your account is active. Deleted templates stay in Trash for 30 days so you can restore them, and are then removed permanently.</p>
        <h2 className="text-[20px] font-medium mt-9">5. Cookies</h2>
        <p className="text-[15px] text-wasub leading-[1.65] mt-2.5">We use only the cookies needed to keep you logged in and to make the service work. We do not use advertising cookies.</p>
        <h2 className="text-[20px] font-medium mt-9">6. Your choices</h2>
        <p className="text-[15px] text-wasub leading-[1.65] mt-2.5">You can edit your profile at any time inside the app. You can ask us to delete your account and data by emailing us at help@maviimedia.com, and we will complete the request within a reasonable time.</p>
        <h2 className="text-[20px] font-medium mt-9">7. Changes to this policy</h2>
        <p className="text-[15px] text-wasub leading-[1.65] mt-2.5">If we make important changes to this policy, we will notify you inside the app or by email before the changes take effect.</p>
        <h2 className="text-[20px] font-medium mt-9">8. Contact</h2>
        <p className="text-[15px] text-wasub leading-[1.65] mt-2.5">For any privacy question, contact us at help@maviimedia.com.</p>
      </main>
      <Footer />
    </>
  );
}