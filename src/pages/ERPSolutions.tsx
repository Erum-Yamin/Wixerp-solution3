import { Helmet } from 'react-helmet-async';
import { ArrowRight, Mail, Phone, CheckCircle, FileText, Code, GraduationCap, Settings, Database, BarChart3, Users, Monitor, ShoppingCart, Layers, Plus, X, Package, CreditCard, Building2, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import CaptchaForm from '../components/forms/CaptchaForm';

const services = [
  { num: "01", title: "ERP tailored to your team", desc: "Bring inventory, purchasing, sales, finance, and HR together in a system shaped around your processes." },
  { num: "02", title: "Connect your ERP", desc: "Link Odoo, SAP Business One, or your existing ERP with Shopify and other business tools." },
  { num: "03", title: "Stock and warehouse control", desc: "Track goods across sites with barcode support, stock transfers, and timely low-inventory alerts." },
  { num: "04", title: "Live business insights", desc: "See current sales, inventory, and cash-flow figures in clear, practical dashboards." },
];

const inclusions = [
  { title: "Scope agreed upfront", desc: "Understand the planned work, schedule, and cost before implementation begins.", icon: FileText },
  { title: "Fits your current setup", desc: "Connect your ERP to the systems your business already relies on.", icon: Code },
  { title: "Team onboarding", desc: "Give your staff the knowledge to use and maintain the system confidently.", icon: GraduationCap },
  { title: "Continued support", desc: "Get help refining the system and addressing issues as your needs change.", icon: Settings },
];

const steps = [
  { num: "01", title: "Learn your workflow", desc: "We discuss your priorities, users, and timing, then outline the work and provide a clear quote." },
  { num: "02", title: "Plan the system", desc: "Review the proposed structure and design with us before implementation starts." },
  { num: "03", title: "Build in clear stages", desc: "Regular progress reviews keep you involved as we configure, develop, and connect your system." },
  { num: "04", title: "Go live with support", desc: "We test the setup, help your team get started, and stay available for future improvements." },
];

const tools = ["Laravel", "PostgreSQL", "REST APIs", "React", "Node.js", "MySQL", ".NET", "PHP", "Vue.js", "Docker", "Redis"];

const faqs = [
  { q: "Should we adapt an existing ERP or build our own?", a: "If an established platform already meets most of your needs, we can extend and connect it. When it falls short, a tailored system may be a better long-term fit." },
  { q: "Can the ERP connect to our other business tools?", a: "Yes. We can link your ERP with online stores, customer platforms, payment services, and the other tools your team uses." },
];

export default function ERPSolutions() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <Helmet>
        <title>ERP Solutions | Custom Enterprise Software | Wixerp</title>
        <meta name="description" content="ERP systems built around your team’s processes, with connections to ecommerce stores, delivery services, and accounting tools." />
      </Helmet>

      {/* 1. HERO SECTION */}
      <section className="relative bg-[#f8fafc] pt-16 pb-24 border-b border-line overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.3]" style={{ backgroundImage: `linear-gradient(to right, #e4eaf1 1px, transparent 1px), linear-gradient(to bottom, #e4eaf1 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Content */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-[2px] bg-blue-brand"></div>
                <span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">ERP Solutions</span>
              </div>
              <h1 className="text-3xl md:text-5xl lg:text-[3.5rem] font-semibold text-ink leading-[1.1] mb-5 tracking-tight">
                ERP built around <br /> your business
              </h1>
              <p className="text-[16px] text-slate-text leading-relaxed mb-8 max-w-lg">
                Your software should support the way your team works—not force everyone to change their process. We tailor or connect ERP systems to your operations, online shop, delivery services, and accounting tools.
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                <Link to="/contact-us" className="bg-blue-brand text-white px-6 py-3 rounded-full font-semibold flex items-center gap-2 hover:bg-blue-hover transition-colors">
                  Discuss your ERP needs <ArrowRight size={16} />
                </Link>
                <Link to="/portfolio" className="bg-white border border-line text-ink px-6 py-3 rounded-full font-semibold hover:bg-mist transition-colors">
                  Explore our projects
                </Link>
              </div>
            </div>

            {/* Right Mockup (Flowchart Diagram) */}
            <div className="relative block w-full max-w-[560px] mx-auto lg:mx-0">
              <div className="bg-white border border-line rounded-2xl shadow-xl p-5 relative">
                
                {/* Top Badges */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex gap-3 z-10 whitespace-nowrap">
                  <div className="bg-white border border-line rounded-full px-3 py-1 flex items-center gap-1.5 shadow-sm">
                    <Users size={12} className="text-blue-brand" />
                    <span className="text-[10px] font-semibold text-ink">HR and payroll</span>
                  </div>
                  <div className="bg-white border border-line rounded-full px-3 py-1 flex items-center gap-1.5 shadow-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                    <span className="text-[10px] font-semibold text-ink">All modules in sync</span>
                  </div>
                </div>

                {/* Header */}
                <div className="text-center mb-6 mt-2">
                  <p className="text-[10px] font-bold tracking-widest text-slate-text uppercase mb-1">YOUR ERP</p>
                </div>

                {/* Flowchart Grid */}
                <div className="relative w-full h-[250px] flex items-center justify-center">
                  
                  {/* Center Hub */}
                  <div className="absolute z-10 bg-blue-brand text-white w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-brand/30">
                    <Database size={24} />
                  </div>

                  {/* Connecting Lines (SVG) */}
                  <svg className="absolute inset-0 w-full h-full text-line pointer-events-none" style={{ strokeWidth: 1.5 }}>
                    <line x1="50%" y1="50%" x2="25%" y2="25%" stroke="currentColor" strokeDasharray="4 4" />
                    <line x1="50%" y1="50%" x2="75%" y2="25%" stroke="currentColor" strokeDasharray="4 4" />
                    <line x1="50%" y1="50%" x2="25%" y2="75%" stroke="currentColor" strokeDasharray="4 4" />
                    <line x1="50%" y1="50%" x2="75%" y2="75%" stroke="currentColor" strokeDasharray="4 4" />
                    <circle cx="50%" cy="50%" r="3" className="text-blue-brand" fill="currentColor">
                      <animate attributeName="cx" values="50%;25%;50%" dur="2.4s" repeatCount="indefinite" />
                      <animate attributeName="cy" values="50%;25%;50%" dur="2.4s" repeatCount="indefinite" />
                    </circle>
                    <circle cx="50%" cy="50%" r="3" className="text-blue-brand" fill="currentColor">
                      <animate attributeName="cx" values="50%;75%;50%" dur="2.4s" repeatCount="indefinite" />
                      <animate attributeName="cy" values="50%;25%;50%" dur="2.4s" repeatCount="indefinite" />
                    </circle>
                    <circle cx="50%" cy="50%" r="3" className="text-blue-brand" fill="currentColor">
                      <animate attributeName="cx" values="50%;25%;50%" dur="2.4s" repeatCount="indefinite" />
                      <animate attributeName="cy" values="50%;75%;50%" dur="2.4s" repeatCount="indefinite" />
                    </circle>
                    <circle cx="50%" cy="50%" r="3" className="text-blue-brand" fill="currentColor">
                      <animate attributeName="cx" values="50%;75%;50%" dur="2.4s" repeatCount="indefinite" />
                      <animate attributeName="cy" values="50%;75%;50%" dur="2.4s" repeatCount="indefinite" />
                    </circle>
                  </svg>

                  {/* Top Left Card */}
                  <div className="absolute top-0 left-0 bg-white border border-line rounded-xl p-2.5 shadow-sm w-[44%] max-w-32">
                    <div className="flex items-center gap-2 mb-1">
                      <Package size={14} className="text-blue-brand" />
                      <span className="text-[11px] font-bold text-ink">Inventory</span>
                    </div>
                    <p className="text-[9px] text-slate-text">Stock and barcodes</p>
                  </div>

                  {/* Top Right Card */}
                  <div className="absolute top-0 right-0 bg-white border border-line rounded-xl p-2.5 shadow-sm w-[44%] max-w-32">
                    <div className="flex items-center gap-2 mb-1">
                      <ShoppingCart size={14} className="text-blue-brand" />
                      <span className="text-[11px] font-bold text-ink">Sales</span>
                    </div>
                    <p className="text-[9px] text-slate-text">Orders, invoices</p>
                  </div>

                  {/* Bottom Left Card */}
                  <div className="absolute bottom-0 left-0 bg-white border border-line rounded-xl p-2.5 shadow-sm w-[44%] max-w-32">
                    <div className="flex items-center gap-2 mb-1">
                      <Building2 size={14} className="text-blue-brand" />
                      <span className="text-[11px] font-bold text-ink">Purchasing</span>
                    </div>
                    <p className="text-[9px] text-slate-text">Suppliers, POs</p>
                  </div>

                  {/* Bottom Right Card */}
                  <div className="absolute bottom-0 right-0 bg-white border border-line rounded-xl p-2.5 shadow-sm w-[44%] max-w-32">
                    <div className="flex items-center gap-2 mb-1">
                      <CreditCard size={14} className="text-blue-brand" />
                      <span className="text-[11px] font-bold text-ink">Finance</span>
                    </div>
                    <p className="text-[9px] text-slate-text">Ledger, cash flow</p>
                  </div>

                  {/* Center Label */}
                  <div className="absolute bottom-[35%] bg-white border border-line rounded-full px-2 py-0.5 shadow-sm z-20">
                    <span className="text-[8px] font-bold text-slate-text whitespace-nowrap">One source of truth</span>
                  </div>
                </div>

                {/* Bottom Alert Bar */}
                <div className="mt-4 bg-[#f8fafc] border border-line rounded-xl p-2.5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <AlertCircle size={14} className="text-amber-500" />
                    <span className="text-[11px] text-ink font-medium">Low stock: Cotton tee (M). <span className="text-slate-text">Reorder suggested.</span></span>
                  </div>
                  <button className="bg-blue-brand text-white text-[10px] font-bold px-3 py-1.5 rounded-lg">Create PO</button>
                </div>

                {/* Bottom Floating Badge */}
                <div className="absolute -bottom-4 right-6 bg-white border border-line rounded-full px-3 py-1.5 flex items-center gap-1.5 shadow-sm z-10">
                  <BarChart3 size={12} className="text-blue-brand" />
                  <span className="text-[10px] font-semibold text-ink">Real-time reports</span>
                </div>
              </div>
            </div>
          </div>

          {/* Consultation Form */}
          <div id="consultation-form" className="bg-white rounded-3xl border border-line p-6 md:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-2 gap-10 shadow-sm mt-16">
            <div>
              <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-blue-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Let’s talk through your project</span></div>
              <h2 className="text-3xl md:text-4xl font-bold text-ink leading-tight mb-4">Plan an ERP that works for your team</h2>
              <p className="text-slate-text leading-relaxed mb-8">Tell us what your business needs. We’ll follow up to learn more, discuss the next steps, and put together a free estimate.</p>
              <div className="space-y-3 text-sm text-slate-text">
                <p className="flex items-center gap-2"><Mail size={16} className="text-blue-brand"/> info@wixerp.com</p>
                <p className="flex items-center gap-2 whitespace-nowrap"><Phone size={16} className="text-blue-brand"/> +923160217033</p>
              </div>
            </div>
            <CaptchaForm
              className="space-y-4"
              renderSubmit={(isVerifying) => (
                <div className="flex items-center justify-between pt-2">
                  <p className="text-[11px] text-slate-text">We’ll keep your information confidential.</p>
                  <button type="submit" disabled={isVerifying} className="bg-blue-brand text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-hover transition-colors disabled:opacity-60">Send your enquiry</button>
                </div>
              )}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><label className="text-[12px] font-semibold text-ink block mb-1">Full name</label><input type="text" placeholder="Jane Smith" required minLength={2} maxLength={100} className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-brand" /></div>
                <div><label className="text-[12px] font-semibold text-ink block mb-1">Work email</label><input type="email" placeholder="jane@company.com" required className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-brand" /></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><label className="text-[12px] font-semibold text-ink block mb-1">Phone or WhatsApp</label><input type="tel" placeholder="+1 555 123 4567" pattern="(?=.*[0-9])[+0-9() .-]{7,24}" title="Enter a valid phone number." required className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-brand" /></div>
                <div><label className="text-[12px] font-semibold text-ink block mb-1">Country</label><select required className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-brand bg-white text-slate-text"><option value="">Select your country</option><option>United States</option><option>Pakistan</option></select></div>
              </div>
              <div className="flex items-center gap-2 bg-blue-light px-4 py-3 rounded-lg border border-blue-brand/20"><CheckCircle size={16} className="text-blue-brand shrink-0" /><span className="text-[13px] font-medium text-ink">Service selected: ERP Solutions</span></div>
              <div><label className="text-[12px] font-semibold text-ink block mb-1">Budget (optional)</label><select className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-brand bg-white text-slate-text"><option>Select a budget range</option><option>$5,000 - $10,000</option><option>$10,000+</option></select></div>
              <div><label className="text-[12px] font-semibold text-ink block mb-1">Tell us what you need</label><textarea rows={3} placeholder="Describe the ERP challenges or workflows you want to improve." required minLength={10} maxLength={2000} className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-brand resize-none"></textarea></div>
            </CaptchaForm>
          </div>
        </div>
      </section>

      {/* 2. WHAT WE OFFER */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-blue-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">What we can streamline</span></div>
          <h2 className="text-3xl md:text-4xl font-semibold text-ink mb-10">ERP tools shaped around <span className="text-blue-brand">your workflow</span></h2>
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

      {/* 3. EVERY PROJECT INCLUDES */}
      <section className="py-16 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="bg-blue-light rounded-3xl p-8 md:p-12 border border-blue-brand/20">
            <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-blue-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Built into every project</span></div>
            <h2 className="text-3xl md:text-4xl font-semibold text-ink mb-8">A practical system, with <span className="text-blue-brand">support to match</span></h2>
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

      {/* 4. HOW WE WORK & TOOLS */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-blue-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">How we work</span></div>
          <h2 className="text-3xl md:text-4xl font-semibold text-ink mb-10">A clear plan from discovery <span className="text-blue-brand">to rollout</span></h2>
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
            <h4 className="text-[13px] font-bold text-ink mb-3">Technologies we use</h4>
            <div className="flex flex-wrap gap-2">
              {tools.map((tool, i) => (<span key={i} className="bg-white border border-line px-4 py-1.5 rounded-full text-[12px] font-medium text-ink shadow-sm">{tool}</span>))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ & RELATED */}
      <section className="py-16 bg-[#f8fafc] border-t border-line">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 mb-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-blue-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Helpful answers</span></div>
            <h2 className="text-3xl md:text-4xl font-semibold text-ink leading-tight">What to know before choosing <span className="text-blue-brand">an ERP</span></h2>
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
            {[
              { title: "Shopify Development", desc: "Build, refresh, or migrate your Shopify shop.", icon: ShoppingCart },
              { title: "Custom Website Design", desc: "Fast websites designed around your customers.", icon: Monitor },
              { title: "Ecommerce Development", desc: "Create an online store that fits your business.", icon: Layers },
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