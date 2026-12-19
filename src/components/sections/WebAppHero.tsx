import { ArrowRight, Search, Mail, Phone, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import CaptchaForm from '../forms/CaptchaForm';

export default function WebAppHero() {
  return (
    <section className="relative bg-white pt-12 pb-0 overflow-hidden border-b border-line">
      {/* Grid Pattern */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.3]" style={{ backgroundImage: `linear-gradient(to right, #e4eaf1 1px, transparent 1px), linear-gradient(to bottom, #e4eaf1 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        {/* 1. TOP HERO PART */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-[2px] bg-blue-brand"></div>
              <span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Web App Development</span>
            </div>
            <h1 className="text-3xl md:text-5xl lg:text-[3.5rem] font-semibold text-ink leading-[1.1] mb-5 tracking-tight">
              Web apps &amp; SaaS <br /> built to grow with you
            </h1>
            <p className="text-[16px] text-slate-text leading-relaxed mb-8 max-w-lg">
              From subscription platforms and customer portals to booking tools, dashboards, and team apps, we create software that helps businesses run smoothly. Textify and Cloud Call are two of our own products, built and used in the real world.
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              <Link to="#consultation-form" className="bg-blue-brand text-white px-6 py-3 rounded-full font-semibold flex items-center gap-2 hover:bg-blue-hover transition-colors">
                Talk through your project <ArrowRight size={16} />
              </Link>
              <Link to="/portfolio" className="bg-white border border-line text-ink px-6 py-3 rounded-full font-semibold hover:bg-mist transition-colors">
                Explore our projects
              </Link>
            </div>
          </div>

          {/* Right Mockup */}
          <div className="relative hidden lg:block">
            <div className="bg-white border border-line rounded-2xl shadow-xl p-4 relative">
              <div className="absolute -top-3 left-6 bg-white border border-line rounded-full px-3 py-1 flex items-center gap-1.5 shadow-sm"><Search size={12} className="text-blue-brand" /><span className="text-[11px] font-semibold text-ink">Roles and permissions</span></div>
              <div className="flex gap-1.5 mb-4"><div className="w-2.5 h-2.5 rounded-full bg-red-400"/><div className="w-2.5 h-2.5 rounded-full bg-yellow-400"/><div className="w-2.5 h-2.5 rounded-full bg-green-400"/></div>
              <div className="border border-line rounded-lg p-4 bg-[#f8fafc]">
                <div className="flex justify-between items-center mb-4"><div className="text-[10px] font-bold text-slate-text">app.yourproduct.com</div></div>
                <div className="grid grid-cols-3 gap-2 mb-4">
                  <div className="bg-white p-2 rounded shadow-sm"><div className="text-[10px] text-slate-text mb-1">Active users</div><div className="font-bold text-sm text-ink">2,481</div></div>
                  <div className="bg-white p-2 rounded shadow-sm"><div className="text-[10px] text-slate-text mb-1">Bookings</div><div className="font-bold text-sm text-ink">736</div></div>
                  <div className="bg-white p-2 rounded shadow-sm"><div className="text-[10px] text-slate-text mb-1">Revenue</div><div className="font-bold text-sm text-ink">$18.4k</div></div>
                </div>
                <div className="bg-white rounded-lg p-3 border border-line mb-4 h-24 flex items-end gap-1">
                  {[30, 40, 50, 45, 60, 70, 80, 75, 90].map((h, i) => (
                    <div key={i} className="w-full bg-blue-brand rounded-t-sm" style={{ height: `${h}%` }}></div>
                  ))}
                </div>
                <div className="space-y-2">
                  {['Acme Ltd', 'Northwind', 'Globex'].map((c, i) => (
                    <div key={i} className="flex justify-between items-center bg-white px-3 py-2 rounded border border-line text-[11px]"><span className="font-medium text-ink">{c}</span><span className="bg-green-100 text-green-700 px-2 py-0.5 rounded text-[9px] font-bold">Paid</span></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. CONSULTATION FORM (Screenshot 2) */}
        <div id="consultation-form" className="bg-[#f8fafc] rounded-3xl border border-line p-8 md:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-blue-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Let’s discuss your idea</span></div>
            <h2 className="text-3xl md:text-4xl font-bold text-ink leading-tight mb-4">Let’s plan the right web app for your business</h2>
            <p className="text-slate-text leading-relaxed mb-8">Share what you have in mind. We’ll follow up to learn more, outline a possible timeline, and prepare a no-cost estimate.</p>
            <div className="space-y-3 text-sm text-slate-text">
              <a href="mailto:info@wixerp.com" className="flex items-center gap-2 hover:text-blue-brand"><Mail size={16} className="text-blue-brand"/> info@wixerp.com</a>
              <a href="tel:+923160217033" className="flex items-center gap-2 hover:text-blue-brand"><Phone size={16} className="text-blue-brand"/> +92 316 021 7033</a>
            </div>
          </div>
          <CaptchaForm
            className="space-y-4 bg-white p-6 rounded-2xl border border-line shadow-sm"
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
            <div className="flex items-center gap-2 bg-blue-light px-4 py-3 rounded-lg border border-blue-brand/20"><CheckCircle size={16} className="text-blue-brand shrink-0" /><span className="text-[13px] font-medium text-ink">Service selected: Web App Development</span></div>
            <div><label className="text-[12px] font-semibold text-ink block mb-1">Budget (optional)</label><select className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-brand bg-white text-slate-text"><option>Select a budget range</option><option>$5,000 - $10,000</option><option>$10,000+</option></select></div>
            <div><label className="text-[12px] font-semibold text-ink block mb-1">Tell us what you need</label><textarea rows={3} placeholder="Describe the web app you have in mind." required minLength={10} maxLength={2000} className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-brand resize-none"></textarea></div>
          </CaptchaForm>
        </div>
      </div>
    </section>
  );
}