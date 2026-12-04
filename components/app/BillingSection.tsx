"use client";

const FEATURES = [
  "Unlimited templates",
  "File attachments with every template",
  "Share on WhatsApp in one click",
  "Contacts book",
  "Works on mobile and desktop",
];

export default function BillingSection() {
  return (
    <div className="flex-1 min-h-0 flex flex-col">
      <header className="h-[52px] shrink-0 bg-white border-b border-waline flex items-center px-4">
        <p className="text-[15px] font-medium">Plans & Billing</p>
      </header>
      <div className="flex-1 min-h-0 overflow-y-auto px-4 py-4 pb-20 lg:pb-4">
        <div className="grid gap-4 lg:grid-cols-2 max-w-[900px]">
          <div className="bg-white border border-waline rounded-[8px] p-5">
            <div className="flex items-center gap-2">
              <p className="flex-1 text-[16px] font-medium">Beta Version</p>
              <span className="text-[11px] font-medium bg-brandtint rounded-full px-2 py-0.5">Current Plan</span>
            </div>
            <p className="mt-3">
              <span className="text-[28px] font-semibold">Free</span>
              <span className="text-[13px] text-wasub"> during beta</span>
            </p>
            <ul className="mt-4 flex flex-col gap-2">
              {FEATURES.map((f) => (
                <li key={f} className="flex items-center gap-2 text-[14px]">
                  <i className="ri-check-line text-[16px] text-branddark"></i>
                  {f}
                </li>
              ))}
            </ul>
            <p className="text-[12px] text-wasub mt-4 leading-[1.5]">
              WhatsMe is free while in beta. Paid plans will arrive with new V2 features — everything you use today stays free during the beta period.
            </p>
          </div>
          <div className="bg-white border border-waline rounded-[8px] p-5">
            <p className="text-[16px] font-medium">Billing History</p>
            <div className="mt-4 border border-dashed border-waline rounded-[8px] py-10 text-center">
              <i className="ri-receipt-line text-[26px] text-wasub"></i>
              <p className="text-[14px] font-medium mt-2">No invoices yet</p>
              <p className="text-[12px] text-wasub mt-1">You are on the free beta plan.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}