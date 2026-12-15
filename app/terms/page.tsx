import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Terms of Service — WhatsMe",
  description:
    "The terms for using WhatsMe, the WhatsApp template message app by Maviimedia.",
  alternates: { canonical: "/terms" },
};

export default function Page() {
  return (
    <>
      <Header />
      <section className="bg-herobg">
        <div className="max-w-[1160px] mx-auto px-5 py-12 lg:py-16">
          <h1 className="text-[40px] lg:text-[48px] leading-[1.12] font-medium tracking-[-0.01em]">Terms of Service</h1>
          <p className="text-[15px] text-wasub mt-3">Last updated: 2 December 2026</p>
        </div>
      </section>

      <main className="max-w-[760px] mx-auto px-5 py-12">
        <h2 className="text-[20px] font-medium mt-9">1. About WhatsMe</h2>
        <p className="text-[15px] text-wasub leading-[1.65] mt-2.5">WhatsMe is a web application that helps you create reusable WhatsApp message templates with text formatting and file attachments, and share them to WhatsApp. WhatsMe is currently in beta and is provided free of charge during the beta period.</p>
        <h2 className="text-[20px] font-medium mt-9">2. Your account</h2>
        <p className="text-[15px] text-wasub leading-[1.65] mt-2.5">You need an account to use WhatsMe. You are responsible for the information you provide, for keeping your password safe, and for all activity under your account. You must provide accurate information and keep it up to date.</p>
        <h2 className="text-[20px] font-medium mt-9">3. Acceptable use</h2>
        <p className="text-[15px] text-wasub leading-[1.65] mt-2.5">You agree to use WhatsMe only for lawful purposes. You must not use WhatsMe to send spam, unsolicited bulk messages, or content that violates the rights of others or the policies of WhatsApp. You are solely responsible for the templates, files and messages you create and send.</p>
        <h2 className="text-[20px] font-medium mt-9">4. Your content</h2>
        <p className="text-[15px] text-wasub leading-[1.65] mt-2.5">Your templates and files belong to you. By storing them in WhatsMe, you give us the permission needed to store, process and display them back to you as part of the service. We do not claim ownership of your content.</p>
        <h2 className="text-[20px] font-medium mt-9">5. Beta and pricing</h2>
        <p className="text-[15px] text-wasub leading-[1.65] mt-2.5">During the beta period, all features are free. We may introduce paid plans in the future together with new features. We will notify you in advance before any charge applies, and nothing will ever be charged automatically without your consent.</p>
        <h2 className="text-[20px] font-medium mt-9">6. Availability and changes</h2>
        <p className="text-[15px] text-wasub leading-[1.65] mt-2.5">We work to keep WhatsMe available and reliable, but the beta service is provided "as is" without warranties of any kind. We may update, change or discontinue parts of the service, and we will try to give reasonable notice of major changes.</p>
        <h2 className="text-[20px] font-medium mt-9">7. Liability</h2>
        <p className="text-[15px] text-wasub leading-[1.65] mt-2.5">To the maximum extent permitted by law, WhatsMe is not liable for indirect or consequential losses arising from your use of the service, including messages sent through WhatsApp.</p>
        <h2 className="text-[20px] font-medium mt-9">8. Contact</h2>
        <p className="text-[15px] text-wasub leading-[1.65] mt-2.5">If you have questions about these terms, contact us at help@maviimedia.com.</p>
      </main>
      <Footer />
    </>
  );
}