import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FaqItem from "@/components/FaqItem";

export default function Home() {
  return (
    <>
      <Header />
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
                <p className="text-[15px] text-wasub leading-[1.55] mt-1">Bold, italic, strikethrough, mono, variables and emojis, exactly the way WhatsApp renders them.</p>
              </div>
            </div>
            <div className="flex gap-4 py-6 border-t border-waline">
              <span className="w-12 h-12 rounded-[14px] bg-brandtint flex items-center justify-center text-[23px] text-branddark shrink-0"><i className="ri-share-circle-line"></i></span>
              <div className="min-w-0">
                <h3 className="text-[18px] font-medium">One-Click Share</h3>
                <p className="text-[15px] text-wasub leading-[1.55] mt-1">Pick a contact and WhatsMe opens WhatsApp with the message and files ready to send.</p>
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
              <p className="text-[15px] text-wasub leading-[1.55] mt-1.5">Write your message once, with formatting, emojis and variables like name or amount.</p>
            </div>
            <div className="bg-white rounded-[24px] border border-black/5 p-6">
              <span className="w-[52px] h-[52px] rounded-full bg-wadeep text-white flex items-center justify-center text-[24px]"><i className="ri-attachment-2"></i></span>
              <h3 className="text-[19px] font-medium mt-5">Attach your files</h3>
              <p className="text-[15px] text-wasub leading-[1.55] mt-1.5">Add the price list, catalogue or document that always goes with the message.</p>
            </div>
            <div className="bg-white rounded-[24px] border border-black/5 p-6">
              <span className="w-[52px] h-[52px] rounded-full bg-wadeep text-white flex items-center justify-center text-[24px]"><i className="ri-share-line"></i></span>
              <h3 className="text-[19px] font-medium mt-5">Share on WhatsApp</h3>
              <p className="text-[15px] text-wasub leading-[1.55] mt-1.5">Choose a contact and send. The message and files go together, every time.</p>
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
              <p className="flex items-center gap-2.5 text-[15px]"><i className="ri-check-line text-[19px] text-branddark"></i>Formatting, emojis and variables</p>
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
            <p className="text-[16px] text-wasub leading-[1.55] mt-3 max-w-[400px]">Most questions are answered on the right. If you are still stuck, raise a ticket and our team will reply.</p>
            <div className="border border-waline rounded-[24px] p-6 mt-7 max-w-[420px]">
              <p className="text-[18px] font-medium">Raise a ticket</p>
              <p className="text-[15px] text-wasub leading-[1.55] mt-1.5">Tell us what went wrong and our team will reply within 24 hours. Tickets live inside the app, in the Support Centre.</p>
              <a href="/auth" className="inline-flex h-11 px-6 rounded-full bg-white border border-waink/70 text-[15px] font-medium items-center hover:bg-wapanel mt-4">Raise a Ticket</a>
            </div>
          </div>
          <div>
            <FaqItem question="How do I share a template on WhatsApp?" answer="Open any template and tap Share. Pick a contact and WhatsMe opens WhatsApp with the message and files ready to send." />
            <FaqItem question="Which file types can I attach?" answer="Any file type: PDF, Word, Excel, CSV, images, video, ZIP and more. Files are shared together with the message." />
            <FaqItem question="Is WhatsMe really free?" answer="Yes. Every feature is free while WhatsMe is in beta. Paid plans will arrive later with new features, and we will tell you in advance." />
            <FaqItem question="Do I need to install anything?" answer="No. WhatsMe runs in your browser on any device. Just create a free account and start creating templates." />
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}