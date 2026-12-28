import { Helmet } from 'react-helmet-async';
import MobileAppHero from '../components/sections/MobileAppHero';
import { ArrowRight, Plus, X, Monitor, ShoppingCart, Layers, FileText, Code, GraduationCap, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';

// DATA
const services = [
  { num: "01", title: "iOS and Android apps", desc: "Launch on both platforms from one Flutter or React Native project, saving development time and cost." },
  { num: "02", title: "Product design", desc: "Plan easy-to-use screens and user journeys, then test the design before development begins." },
  { num: "03", title: "App infrastructure", desc: "Power your product with secure APIs, useful admin tools, and timely push messages." },
  { num: "04", title: "App store launch", desc: "We prepare your App Store and Google Play listings, screenshots, privacy details, and submissions." },
  { num: "05", title: "Apps that extend your platform", desc: "Bring your website, online shop, or SaaS service to customers’ phones." },
  { num: "06", title: "Ongoing app care", desc: "Keep your app healthy with operating system updates, crash checks, and new capabilities." },
];

const inclusions = [
  { title: "A plan you can rely on", desc: "Agree on the deliverables, schedule, and price before development begins.", icon: FileText },
  { title: "Fits your existing setup", desc: "Connect the app with the tools and services your team already depends on.", icon: Code },
  { title: "A smooth handover", desc: "We walk your team through managing and maintaining the app.", icon: GraduationCap },
  { title: "Ongoing guidance", desc: "Get help with fixes and refinements as your app and audience grow.", icon: Settings },
];

const steps = [
  { num: "01", title: "Plan together", desc: "We learn about your goals, audience, and timing, then provide a clear scope and agreed quote." },
  { num: "02", title: "Map the experience", desc: "Review and approve the app’s structure and visual design before coding starts." },
  { num: "03", title: "Build in stages", desc: "Regular demos during focused development cycles help you follow progress and share feedback." },
  { num: "04", title: "Release and refine", desc: "We test and publish your app, show your team how to use it, and continue improving it." },
];

const tools = ["Flutter", "React Native", "Firebase", "Laravel", "Node.js", "Kotlin", "Swift", "TypeScript", "REST APIs"];

const faqs = [
  { q: "Should I choose native or cross-platform development?", a: "For many business apps, Flutter or React Native is a practical way to support both platforms. We can use native development when a feature calls for it." },
  { q: "Can you take care of publishing the app?", a: "Yes. We prepare and submit your listings to Apple’s App Store and Google Play, including the required screenshots and privacy information." },
  { q: "What budget should I expect for a mobile app?", a: "The cost depends on the features and complexity. Once we understand your needs, we’ll provide a free estimate and help you plan the scope." },
];

export default function MobileAppDevelopment() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <Helmet>
        <title>Mobile App Development Company | iOS & Android | H3 Technologies</title>
      </Helmet>

      <MobileAppHero />

      {/* 1. WHAT WE OFFER */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-blue-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">What we can create</span></div>
          <h2 className="text-3xl md:text-4xl font-semibold text-ink mb-10">Mobile apps made for <span className="text-blue-brand">your customers</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((item, i) => (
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
            <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-blue-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">What comes with your project</span></div>
            <h2 className="text-3xl md:text-4xl font-semibold text-ink mb-8">Ready for more than <span className="text-blue-brand">the app stores</span></h2>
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
          <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-blue-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Our process</span></div>
          <h2 className="text-3xl md:text-4xl font-semibold text-ink mb-10">A thoughtful route from idea <span className="text-blue-brand">to release</span></h2>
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
            <h4 className="text-[13px] font-bold text-ink mb-3">Technologies behind your app</h4>
            <div className="flex flex-wrap gap-2">
              {tools.map((tool, i) => (<span key={i} className="bg-white border border-line px-4 py-1.5 rounded-full text-[12px] font-medium text-ink shadow-sm">{tool}</span>))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. FAQ & RELATED */}
      <section className="py-16 bg-[#f8fafc] border-t border-line">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 mb-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-blue-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Helpful answers</span></div>
            <h2 className="text-3xl md:text-4xl font-semibold text-ink leading-tight">A few things to know about <span className="text-blue-brand">mobile apps</span></h2>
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
            <p className="text-[13px] text-slate-text pt-4">Thinking about costs? Explore our guide to mobile app development pricing in the US and UK.</p>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h3 className="text-[15px] font-bold text-ink mb-4">More ways we can support you</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { title: "Shopify Development", desc: "Create or improve your Shopify store.", icon: ShoppingCart },
              { title: "Custom Website Design", desc: "Fast, search-friendly websites for business.", icon: Monitor },
              { title: "Ecommerce Development", desc: "Build an online shop around your needs.", icon: Layers },
            ].map((item, i) => (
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