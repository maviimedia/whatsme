import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FaqItem from "@/components/FaqItem";

export const metadata = {
  alternates: { canonical: "/" },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "WhatsMe",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: "https://whatsme.site",
  description:
    "Create reusable WhatsApp message templates with files, formatting and emojis, and share them to WhatsApp in one click.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
  publisher: { "@type": "Organization", name: "Maviimedia" },
};

const EXAMPLES = [
  {
    name: "Payment Reminder",
    category: "Reminder",
    body: "Namaste 🙏\nThis is a gentle reminder that a payment of *Rs. 4,500* for Invoice No. 1042 is still pending.\n\nPlease complete the payment by *tomorrow* so that your service continues without any break.\n\nIf you have already paid, please ignore this message. Thank you!",
  },
  {
    name: "Weekend Offer",
    category: "Offer",
    body: "🎉 *Weekend Sale is LIVE!* 🎉\n\nGet *flat 20% OFF* on all products, only this Saturday and Sunday.\n\nUse code: *WEEKEND20*\n\nVisit our store or reply to this message to place your order. Offer valid till stock lasts — hurry! 🏃",
  },
  {
    name: "Festive Greeting",
    category: "Greeting",
    body: "🪔 *Happy Diwali* 🪔\n\nWishing you and your family health, happiness and prosperity this Diwali.\n\nMay your home be filled with light and your year with success.\n\nWarm wishes,\n*Team Shree Collection*",
  },
];

function renderExampleText(body: string) {
  return body.split(/(\*[^*]+\*)/g).map((part, i) =>
    part.startsWith("*") && part.endsWith("*") && part.length > 2 ? (
      <strong key={i} className="font-semibold">{part.slice(1, -1)}</strong>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <Header />
      <main>
        <section className="bg-herobg">
          <div className="max-w-[1160px] mx-auto px-5 py-12 lg:py-[72px] grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div>
              <h1 className="text-[40px] lg:text-[54px] leading-[1.1] font-medium tracking-[-0.01em]">WhatsApp templates,<br />ready to send in one click</h1>
              <p className="text-[17px] leading-[1.55] text-wasub mt-4 max-w-[470px]">Create reusable message templates with files, formatting and emojis, then share them straight to WhatsApp. No retyping, no copy-paste.</p>
              <div className="mt-9 max-w-[450px]">
                <div className="bg-white rounded-[20px] border border-black/5 p-3.5 flex items-center gap-3.5">
                  <img src="/assets/hero-logo.svg" alt="WhatsMe" className="w-[52px] h-[52px] shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-[16px] font-medium leading-[1.3]">WhatsMe App</p>
                    <p className="text-[13px] text-wasub leading-[1.4] mt-0.5">Beta Version</p>
                  </div>
                  <a href="/auth" className="h-11 px-5 rounded-full bg-brand text-waink text-[15px] font-medium flex items-center hover:bg-brandhover shrink-0">Open App</a>
                </div>
                <p className="text-[14px] text-wasub mt-3.5">New here? <a href="/sign-up" className="font-medium text-branddark underline underline-offset-4">Create a free account</a></p>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <img src="/assets/home-hero.png" alt="WhatsMe app preview" className="w-full max-w-[560px] max-h-[540px] object-contain" />
            </div>
          </div>
        </section>

        <section id="features" className="bg-white">
          <div className="max-w-[1160px] mx-auto px-5 py-14 lg:py-[72px]">
            <div className="flex flex-col lg:flex-row lg:items-end gap-3 lg:gap-10">
              <h2 className="text-[30px] lg:text-[40px] leading-[1.15] font-medium flex-1">Everything you need to share faster</h2>
            </div>
            <div className="grid lg:grid-cols-2 gap-x-14 mt-6">
              <div className="flex gap-4 py-6 border-t border-waline">
                <span className="w-12 h-12 rounded-[14px] bg-brandtint flex items-center justify-center text-[23px] text-branddark shrink-0"><i className="ri-chat-smile-ai-line"></i></span>
                <div className="min-w-0">
                  <h3 className="text-[18px] font-medium">Template Library</h3>
                  <p className="text-[15px] text-wasub leading-[1.55] mt-1">Save every message you send often and reuse it in seconds. Organised, searchable and always ready.</p>
                </div>
              </div>
              <div className="flex gap-4 py-6 border-t border-waline">
                <span className="w-12 h-12 rounded-[14px] bg-brandtint flex items-center justify-center text-[23px] text-branddark shrink-0"><i className="ri-attachment-2"></i></span>
                <div className="min-w-0">
                  <h3 className="text-[18px] font-medium">Any File Attachments</h3>
                  <p className="text-[15px] text-wasub leading-[1.55] mt-1">Attach PDFs, documents, spreadsheets, images, anything, right inside the template itself.</p>
                </div>
              </div>
              <div className="flex gap-4 py-6 border-t border-waline">
                <span className="w-12 h-12 rounded-[14px] bg-brandtint flex items-center justify-center text-[23px] text-branddark shrink-0"><i className="ri-emotion-line"></i></span>
                <div className="min-w-0">
                  <h3 className="text-[18px] font-medium">Formatting &amp; Emojis</h3>
                  <p className="text-[15px] text-wasub leading-[1.55] mt-1">Bold, italic, strikethrough, mono and emojis, exactly the way WhatsApp renders them.</p>
                </div>
              </div>
              <div className="flex gap-4 py-6 border-t border-waline">
                <span className="w-12 h-12 rounded-[14px] bg-brandtint flex items-center justify-center text-[23px] text-branddark shrink-0"><i className="ri-share-circle-line"></i></span>
                <div className="min-w-0">
                  <h3 className="text-[18px] font-medium">One-Click Share</h3>
                  <p className="text-[15px] text-wasub leading-[1.55] mt-1">One tap shares your message to WhatsApp, with a download link for the files inside it.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="how" className="bg-wachtabg">
          <div className="max-w-[1160px] mx-auto px-5 py-14 lg:py-[72px]">
            <h2 className="text-[30px] lg:text-[40px] leading-[1.15] font-medium">How it works</h2>
            <div className="grid md:grid-cols-3 gap-4 mt-9">
              <div className="bg-white rounded-[24px] border border-black/5 p-6">
                <span className="w-[52px] h-[52px] rounded-full bg-wadeep text-white flex items-center justify-center text-[24px]"><i className="ri-pencil-line"></i></span>
                <h3 className="text-[19px] font-medium mt-5">Create a template</h3>
                <p className="text-[15px] text-wasub leading-[1.55] mt-1.5">Write your message once, with formatting and emojis.</p>
              </div>
              <div className="bg-white rounded-[24px] border border-black/5 p-6">
                <span className="w-[52px] h-[52px] rounded-full bg-wadeep text-white flex items-center justify-center text-[24px]"><i className="ri-attachment-2"></i></span>
                <h3 className="text-[19px] font-medium mt-5">Attach your files</h3>
                <p className="text-[15px] text-wasub leading-[1.55] mt-1.5">Add the price list, catalogue or document that always goes with the message.</p>
              </div>
              <div className="bg-white rounded-[24px] border border-black/5 p-6">
                <span className="w-[52px] h-[52px] rounded-full bg-wadeep text-white flex items-center justify-center text-[24px]"><i className="ri-share-line"></i></span>
                <h3 className="text-[19px] font-medium mt-5">Share on WhatsApp</h3>
                <p className="text-[15px] text-wasub leading-[1.55] mt-1.5">Share the message, then the files. Same message, same files, every time.</p>
              </div>
            </div>
            <h3 className="text-[20px] font-medium mt-12">Who is it for</h3>
            <div className="grid md:grid-cols-3 gap-x-10 gap-y-5 mt-4">
              <div className="border-t-2 border-wadeep pt-3.5">
                <p className="text-[16px] font-medium">Sales Teams</p>
                <p className="text-[14px] text-wasub leading-[1.55] mt-1">Send price lists, catalogues and offers without retyping them for every customer.</p>
              </div>
              <div className="border-t-2 border-wadeep pt-3.5">
                <p className="text-[16px] font-medium">Support Teams</p>
                <p className="text-[14px] text-wasub leading-[1.55] mt-1">Keep approved replies ready for every common question your customers ask.</p>
              </div>
              <div className="border-t-2 border-wadeep pt-3.5">
                <p className="text-[16px] font-medium">Small Businesses</p>
                <p className="text-[14px] text-wasub leading-[1.55] mt-1">Look professional with consistent, well-formatted messages every single time.</p>
              </div>
            </div>
          </div>
        </section>

              <section id="examples" className="bg-white">
          <div className="max-w-[1160px] mx-auto px-5 py-14 lg:py-[72px]">
            <h2 className="text-[30px] lg:text-[40px] leading-[1.15] font-medium">Try an example template</h2>
            <p className="text-[16px] text-wasub leading-[1.55] mt-3 max-w-[560px]">These templates come ready inside WhatsMe. Tap share and send one on WhatsApp right now — no account needed.</p>
            <div className="grid md:grid-cols-3 gap-4 mt-9">
              {EXAMPLES.map((ex) => (
                <div key={ex.name} className="border border-waline rounded-[24px] p-5 flex flex-col">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-[18px] font-medium">{ex.name}</h3>
                    <span className="text-[12px] font-medium px-2.5 py-1 rounded-full bg-brandtint text-branddark shrink-0">{ex.category}</span>
                  </div>
                  <div className="bg-wachtabg rounded-[16px] p-3.5 mt-4 flex-1">
                    <div className="bg-wabubble rounded-[10px] rounded-tr-none shadow-sm px-3 py-2.5 max-w-[92%] ml-auto">
                      <p className="text-[14px] leading-[1.5] whitespace-pre-wrap">{renderExampleText(ex.body)}</p>
                      <p className="text-[11px] text-wasub text-right mt-1">10:24 AM <i className="ri-check-double-line text-[14px] text-watick align-[-2px]"></i></p>
                    </div>
                  </div>
                  <a href={`https://wa.me/?text=${encodeURIComponent(ex.body)}`} target="_blank" rel="noreferrer" className="mt-4 h-11 rounded-full bg-brand text-waink text-[15px] font-medium flex items-center justify-center gap-2 hover:bg-brandhover"><i className="ri-whatsapp-line text-[19px]"></i>Share on WhatsApp</a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="bg-herobg">
          <div className="max-w-[1160px] mx-auto px-5 py-14 lg:py-[72px]">
            <h2 className="text-[30px] lg:text-[40px] leading-[1.15] font-medium">Simple pricing</h2>
            <div className="bg-white border border-black/5 rounded-[24px] p-6 lg:p-8 mt-8 grid lg:grid-cols-2 gap-8">
              <div>
                <span className="text-[12px] font-medium px-2.5 py-1 rounded-full bg-brandtint text-branddark">Beta Version</span>
                <p className="mt-4"><span className="text-[44px] leading-none font-medium">Free</span></p>
                <p className="text-[15px] text-wasub leading-[1.55] mt-2 max-w-[380px]">All features are free during the beta period. No card required. Paid plans will arrive later, together with new features.</p>
                <a href="/sign-up" className="inline-flex h-11 px-6 rounded-full bg-brand text-waink text-[15px] font-medium items-center hover:bg-brandhover mt-5">Create free account</a>
              </div>
              <div className="flex flex-col justify-center gap-2">
                <p className="flex items-center gap-2.5 text-[15px]"><i className="ri-check-line text-[19px] text-branddark"></i>Unlimited templates</p>
                <p className="flex items-center gap-2.5 text-[15px]"><i className="ri-check-line text-[19px] text-branddark"></i>Any file attachments</p>
                <p className="flex items-center gap-2.5 text-[15px]"><i className="ri-check-line text-[19px] text-branddark"></i>Formatting and emojis</p>
                <p className="flex items-center gap-2.5 text-[15px]"><i className="ri-check-line text-[19px] text-branddark"></i>One-click WhatsApp share</p>
                <p className="flex items-center gap-2.5 text-[15px]"><i className="ri-check-line text-[19px] text-branddark"></i>Support Centre access</p>
              </div>
            </div>
          </div>
        </section>

        <section id="support" className="bg-white">
          <div className="max-w-[1160px] mx-auto px-5 py-14 lg:py-[72px] grid lg:grid-cols-[1fr_1.25fr] gap-10">
            <div>
              <h2 className="text-[30px] lg:text-[40px] leading-[1.15] font-medium">Need help?</h2>
              <p className="text-[16px] text-wasub leading-[1.55] mt-3 max-w-[400px]">Most questions are answered on the right. If you are still stuck, write to us and we will help you out.</p>
              <div className="border border-waline rounded-[24px] p-6 mt-7 max-w-[420px]">
                <p className="text-[18px] font-medium">Email support</p>
                <p className="text-[15px] text-wasub leading-[1.55] mt-1.5">Write to us at help@maviimedia.com and we will get back to you.</p>
                <a href="mailto:help@maviimedia.com" className="inline-flex h-11 px-6 rounded-full bg-white border border-waink/70 text-[15px] font-medium items-center hover:bg-wapanel mt-4">Email Support</a>
              </div>
            </div>
            <div>
              <FaqItem question="How do I share a template on WhatsApp?" answer="Open any template and tap Share. First share the message — if the template has files, a download link for them is added to the message automatically. After that, you can also share the files themselves as a second step. You pick the contact inside WhatsApp." />
              <FaqItem question="Which file types can I attach?" answer="Any file type: PDF, Word, Excel, CSV, images, video, ZIP and more. Files are shared together with the message." />
              <FaqItem question="Is WhatsMe really free?" answer="Yes. Every feature is free while WhatsMe is in beta. Paid plans will arrive later with new features, and we will tell you in advance." />
              <FaqItem question="Do I need to install anything?" answer="No. WhatsMe runs in your browser on any device. Just create a free account and start creating templates." />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}