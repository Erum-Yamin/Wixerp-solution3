import { ArrowRight, Plus, X, Monitor, ShoppingCart, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';

const faqs = [
  { q: "How long does a website take?", a: "A typical business website takes 3 to 6 weeks from approved design to launch." },
  { q: "Will my site rank on Google?", a: "Yes, we build with SEO best practices, clean code, and fast performance so your site can rank well." },
  { q: "Can you redesign my site without losing traffic?", a: "Absolutely. We map old URLs to new ones with proper redirects and protect your existing SEO rankings." },
];

const related = [
  { title: "Shopify Development", desc: "New stores, redesigns, migrations and...", icon: ShoppingCart },
  { title: "Ecommerce Development", desc: "Online stores on Shopify, WooCommerce...", icon: Layers },
  { title: "Web App Development", desc: "SaaS products, portals and dashboard...", icon: Monitor },
];

export default function WebsiteFooterSections() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-white">
      {/* FAQ */}
      <section className="py-16 bg-[#f8fafc] border-y border-line">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-[2px] bg-brand"></div>
              <span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">FAQ</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold text-ink leading-tight">Custom Website Design: common questions</h2>
          </div>
          <div className="lg:col-span-7 space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border-b border-line pb-4">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex justify-between items-center text-left py-2 focus:outline-none">
                  <span className="text-[16px] font-semibold text-ink pr-4">{faq.q}</span>
                  <div className="w-6 h-6 rounded-full border border-line flex items-center justify-center shrink-0 bg-white">
                    {openFaq === i ? <X size={14} className="text-slate-text" /> : <Plus size={14} className="text-slate-text" />}
                  </div>
                </button>
                {openFaq === i && <p className="text-[14px] text-slate-text leading-relaxed pt-2 pr-10">{faq.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h3 className="text-[15px] font-bold text-ink mb-4">Related services</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {related.map((item, i) => (
              <Link key={i} to="#" className="border border-line rounded-2xl p-4 flex items-center gap-3 hover:border-blue-brand transition-colors bg-white group">
                <div className="w-10 h-10 rounded-xl bg-blue-light flex items-center justify-center shrink-0">
                  <item.icon size={18} className="text-blue-brand" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-[14px] font-bold text-ink group-hover:text-blue-brand">{item.title}</h4>
                  <p className="text-[12px] text-slate-text truncate">{item.desc}</p>
                </div>
                <ArrowRight size={16} className="text-slate-text group-hover:text-blue-brand shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}