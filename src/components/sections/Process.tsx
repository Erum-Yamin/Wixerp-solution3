import { Search, FileText, Code, Plug, GraduationCap, Settings } from 'lucide-react';

const steps = [
  { num: "01", title: "Understand your business", desc: "We start by learning how you sell, serve, and work today.", icon: Search },
  { num: "02", title: "Plan the solution", desc: "You get a written scope, a clear timeline, and a free quote.", icon: FileText },
  { num: "03", title: "Build or set up", desc: "We build custom, or set up our software for you — whatever fits best.", icon: Code },
  { num: "04", title: "Connect your tools", desc: "We connect your store, ads, CRM, phone, and anything else you use.", icon: Plug },
  { num: "05", title: "Train your team", desc: "Hands-on training for every role, so everyone knows what to do.", icon: GraduationCap },
  { num: "06", title: "Support and grow", desc: "We stay with you after launch — fixing, improving, and growing together.", icon: Settings },
];

export default function Process() {
  return (
    <section className="bg-[#f8fafc] py-12 md:py-16 border-y border-line">
      <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
        
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-6 h-[2px] bg-brand"></div>
          <span className="text-xs font-bold tracking-widest text-slate-text uppercase">How we deliver</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-semibold leading-tight mb-6">
          <span className="text-blue-brand">A complete solution,</span> <br/> not just software.
        </h2>
        <p className="text-lg text-slate-text max-w-3xl mx-auto mb-10">
          Whether we build something new or set up one of our products, you get the whole job done — planned, built, connected to your tools, with training and support.
        </p>

        <div className="relative flex flex-col md:flex-row justify-between items-start gap-6 md:gap-4 mb-12">
          <div className="hidden md:block absolute top-[28px] left-[5%] right-[5%] h-[2px] bg-line z-0"></div>

          {steps.map((step, i) => (
            <div key={i} className="relative z-10 flex flex-col items-center text-center w-full md:w-1/6">
              <div className="w-14 h-14 rounded-full bg-white border border-line flex items-center justify-center mb-3 shadow-sm">
                <step.icon size={22} className="text-blue-brand" />
              </div>
              <span className="text-[10px] font-bold text-slate-text mb-1">{step.num}</span>
              <h4 className="text-sm font-bold text-ink mb-2 leading-tight">{step.title}</h4>
              <p className="text-xs text-slate-text leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        <div>
          <p className="text-xs font-bold tracking-widest text-slate-text uppercase mb-5">We connect to the tools you already use</p>
          <div className="flex flex-wrap justify-center gap-3">
            {['Shopify', 'WooCommerce', 'WordPress', 'Facebook', 'Instagram', 'WhatsApp'].map((tool, i) => (
              <div key={i} className="flex items-center gap-2 bg-white border border-line px-4 py-2 rounded-full shadow-sm hover:border-blue-brand transition-colors cursor-default">
                <span className="text-sm font-medium text-ink">{tool}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}