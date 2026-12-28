import { Helmet } from 'react-helmet-async';
import WebAppHero from '../components/sections/WebAppHero';
import { ArrowRight, Plus, X, Monitor, ShoppingCart, Layers, FileText, Code, GraduationCap, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';

// --- DATA ---
const webAppServices = [
  { num: "01", title: "Subscription software", desc: "Build a subscription service with account permissions, payments, and admin controls that can grow alongside your business." },
  { num: "02", title: "Client self-service portals", desc: "Give customers a safe, convenient place to check orders, arrange bookings, access files, and ask for help." },
  { num: "03", title: "Business dashboards", desc: "Make day-to-day figures easier to understand with useful visual reports based on your live data." },
  { num: "04", title: "Tools for your team", desc: "Move recurring tasks out of spreadsheets and into straightforward apps shaped around your team's workflow." },
  { num: "05", title: "Connected systems and APIs", desc: "Bring your app together with the payment, messaging, CRM, and external services your business depends on." },
  { num: "06", title: "Practical AI capabilities", desc: "Use AI for conversation, summaries, voice support, or routine automation where it can make a real difference." },
];

const inclusions = [
  { title: "Scope and estimate upfront", desc: "Know what we’ll deliver and when before development gets underway.", icon: FileText },
  { title: "Works with your existing tools", desc: "We link the app with the platforms and services already in your workflow.", icon: Code },
  { title: "A confident handover", desc: "We show your team how to manage and maintain the finished product.", icon: GraduationCap },
  { title: "Help beyond launch", desc: "Get ongoing assistance as you fix issues, refine features, and expand.", icon: Settings },
];

const steps = [
  { num: "01", title: "Understand", desc: "We talk through your goals, audience, and schedule, then share a clear plan and agreed price." },
  { num: "02", title: "Shape the experience", desc: "First, we prepare wireframes and visual concepts for you to review and sign off." },
  { num: "03", title: "Develop together", desc: "We build in focused stages and show you working progress regularly, keeping decisions transparent." },
  { num: "04", title: "Go live and improve", desc: "After testing, we launch the app, guide your team, and help make it better over time." },
];

const tools = ["React", "React.js", "Next.js", "Laravel", "Node.js", "PostgreSQL", "MySQL", ".NET", "Tailwind CSS", "PHP", "TypeScript", "MongoDB"];
const faqs = [
  { q: "Could we begin with a small first version?", a: "Absolutely. We can focus on the essential features, put your idea in front of users, and plan what comes next using their feedback." },
  { q: "How will I know how the work is progressing?", a: "You’ll see regular demos as we complete short development stages, receive a weekly progress note, and can contact us whenever needed." },
  { q: "Will the finished code belong to me?", a: "Yes. Once the final payment is complete, the intellectual property is transferred to you along with organized code repositories and documentation." },
];
const related = [
  { title: "Shopify Development", desc: "Launch, refresh, or move your Shopify store.", icon: ShoppingCart },
  { title: "Custom Website Design", desc: "Responsive business sites built for speed and search.", icon: Monitor },
  { title: "Ecommerce Development", desc: "Sell online with a store tailored to your business.", icon: Layers },
];

export default function WebAppDevelopment() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <Helmet>
        <title>Custom Software Development | Web Apps & SaaS | Wixerp</title>
      </Helmet>

      <WebAppHero />

      {/* 1. WHAT WE OFFER */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-blue-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">What we can build</span></div>
          <h2 className="text-3xl md:text-4xl font-semibold text-ink mb-10">Web apps designed around <span className="text-blue-brand">your business</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {webAppServices.map((item, i) => (
              <div key={i} className="border border-line rounded-2xl p-6 hover:shadow-md transition-shadow bg-white">
                <span className="text-blue-brand text-[13px] font-bold block mb-3">{item.num}</span>
                <h3 className="text-[16px] font-bold text-ink mb-2">{item.title}</h3>
                <p className="text-[13px] text-slate-text leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. EVERY PROJECT INCLUDES */}
      <section className="py-16 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="bg-blue-light rounded-3xl p-8 md:p-12 border border-blue-brand/20">
            <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-blue-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Included in every build</span></div>
            <h2 className="text-3xl md:text-4xl font-semibold text-ink mb-8">Everything you need for a <span className="text-blue-brand">confident launch</span></h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {inclusions.map((item, i) => (
                <div key={i} className="bg-white rounded-2xl p-5 border border-line shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-blue-light flex items-center justify-center mb-3"><item.icon size={20} className="text-blue-brand" /></div>
                  <h4 className="text-[14px] font-bold text-ink mb-1.5">{item.title}</h4>
                  <p className="text-[12px] text-slate-text leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. HOW WE WORK & TOOLS */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-blue-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Our approach</span></div>
          <h2 className="text-3xl md:text-4xl font-semibold text-ink mb-10">A clear path from idea <span className="text-blue-brand">to launch</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {steps.map((step, i) => (
              <div key={i} className="bg-[#f8fafc] border border-line rounded-2xl p-6 shadow-sm">
                <span className="text-blue-brand text-[13px] font-bold block mb-3">{step.num}</span>
                <h3 className="text-[16px] font-bold text-ink mb-2">{step.title}</h3>
                <p className="text-[13px] text-slate-text leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
          <div>
            <h4 className="text-[13px] font-bold text-ink mb-3">Technologies we work with</h4>
            <div className="flex flex-wrap gap-2">
              {tools.map((tool, i) => (<span key={i} className="bg-white border border-line px-4 py-1.5 rounded-full text-[12px] font-medium text-ink shadow-sm hover:border-blue-brand transition-colors">{tool}</span>))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. FAQ & RELATED */}
      <section className="py-16 bg-[#f8fafc] border-t border-line">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 mb-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-blue-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Good to know</span></div>
            <h2 className="text-3xl md:text-4xl font-semibold text-ink leading-tight">Questions about <span className="text-blue-brand">web app projects</span></h2>
          </div>
          <div className="lg:col-span-7 space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border-b border-line pb-4">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex justify-between items-center text-left py-2 focus:outline-none">
                  <span className="text-[16px] font-semibold text-ink pr-4">{faq.q}</span>
                  <div className="w-6 h-6 rounded-full border border-line flex items-center justify-center shrink-0 bg-white">{openFaq === i ? <X size={14} className="text-slate-text" /> : <Plus size={14} className="text-slate-text" />}</div>
                </button>
                {openFaq === i && <p className="text-[14px] text-slate-text leading-relaxed pt-2 pr-10">{faq.a}</p>}
              </div>
            ))}
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h3 className="text-[15px] font-bold text-ink mb-4">Other ways we can help</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {related.map((item, i) => (
              <Link key={i} to="#" className="border border-line rounded-2xl p-4 flex items-center gap-3 hover:border-blue-brand transition-colors bg-white group">
                <div className="w-10 h-10 rounded-xl bg-blue-light flex items-center justify-center shrink-0"><item.icon size={18} className="text-blue-brand" /></div>
                <div className="min-w-0 flex-1"><h4 className="text-[14px] font-bold text-ink group-hover:text-blue-brand">{item.title}</h4><p className="text-[12px] text-slate-text truncate">{item.desc}</p></div>
                <ArrowRight size={16} className="text-slate-text group-hover:text-blue-brand shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}