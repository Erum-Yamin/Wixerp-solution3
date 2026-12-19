import { useState } from 'react';
import { Plus, X } from 'lucide-react';

const faqs = [
  { q: "What does a Shopify agency do?", a: "A Shopify agency designs, builds, and grows Shopify stores — from new stores and redesigns to migrations, custom themes, apps, speed fixes, and monthly support. One team covers design, development, and support." },
  { q: "Why hire Shopify experts instead of doing it yourself?", a: "Shopify experts save you time and costly mistakes. We know the platform, the apps, and the best practices, so your store launches faster and is built to sell from day one." },
  { q: "What Shopify experience does Wixerp have?", a: "We build and grow Shopify stores and apps, drawing on hands-on platform experience and more than 25 of our own apps." },
  { q: "How much does it cost to hire a Shopify agency?", a: "Costs depend on the scope of your project. We provide a free, detailed quote after understanding your business needs. Get in touch to discuss your project." },
  { q: "Do you work with stores in the US?", a: "Yes, we work with businesses worldwide, including the US, UK, Europe, Australia, and the Middle East." },
  { q: "How do we get started?", a: "Simply reach out via the contact form. We'll discuss your goals, provide a plan and a free quote, and get your project moving." },
];

export default function ShopifyFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-16 bg-white border-t border-line">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-[2px] bg-brand"></div>
            <span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">FAQ</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-semibold text-ink leading-tight mb-4">
            Hiring a Shopify <br /> agency: common <br /> questions
          </h2>
        </div>

        <div className="lg:col-span-7 space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-line pb-4">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex justify-between items-center text-left py-2 focus:outline-none"
              >
                <span className="text-[16px] font-semibold text-ink pr-4">{faq.q}</span>
                <div className="w-6 h-6 rounded-full border border-line flex items-center justify-center shrink-0">
                  {openIndex === i ? <X size={14} className="text-slate-text" /> : <Plus size={14} className="text-slate-text" />}
                </div>
              </button>
              {openIndex === i && (
                <p className="text-[14px] text-slate-text leading-relaxed pt-2 pr-10">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
          <p className="text-[13px] text-slate-text pt-4">
            Planning your budget? Read <a href="#" className="text-blue-brand hover:underline">How much does a Shopify store cost.</a>
          </p>
        </div>

      </div>
    </section>
  );
}