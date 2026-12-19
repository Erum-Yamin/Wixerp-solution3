import { ArrowRight, Search, Mail, Phone, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import CaptchaForm from '../forms/CaptchaForm';

export default function WebsiteDesignHero() {
  return (
    <section className="relative bg-white py-12 md:py-20 overflow-hidden border-b border-line">
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.3]" style={{ backgroundImage: `linear-gradient(to right, #e4eaf1 1px, transparent 1px), linear-gradient(to bottom, #e4eaf1 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          
          {/* Left Text */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-[2px] bg-brand"></div>
              <span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Custom Website Design</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-[3.2rem] font-semibold text-ink leading-[1.1] mb-5">
              Websites that <span className="text-blue-brand">bring you real enquiries</span>, not just visitors.
            </h1>
            <p className="text-[16px] text-slate-text leading-relaxed mb-8 max-w-lg">
              We design and build business websites that load fast, rank well in search, and make it easy for people to get in touch. Every site is built around your customers first — then we choose the platform that fits your team.
            </p>
            <div className="flex gap-3">
              <Link to="/contact-us" className="bg-brand text-white px-6 py-3 rounded-full font-semibold flex items-center gap-2 hover:bg-brand-hover transition-colors">
                Get a free consultation <ArrowRight size={16} />
              </Link>
              <Link to="/shopify" className="bg-white border border-line text-ink px-6 py-3 rounded-full font-semibold hover:bg-mist transition-colors">
                See our work
              </Link>
            </div>
          </div>

          {/* Right Mockup */}
          <div className="relative hidden lg:block max-w-[390px] w-full mx-auto">
            <div className="absolute -top-4 left-5 z-10 bg-white border border-line rounded-full px-3 py-1 flex items-center gap-1.5 shadow-sm">
              <Search size={12} className="text-brand" />
              <span className="text-[11px] font-semibold text-ink">SEO built in</span>
            </div>
            <div className="bg-white border border-line rounded-2xl shadow-xl p-4 relative">
              <div className="flex items-center gap-1.5 mb-4">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                <div className="ml-2 flex-1 border border-line rounded-full px-3 py-1 text-center text-[9px] text-slate-text">yourcompany.com</div>
              </div>
              <div className="border border-line rounded-xl p-4 bg-[#f7fbfe]">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-2.5 rounded-full bg-brand" />
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-1.5 rounded-full bg-line" />
                    <div className="w-5 h-1.5 rounded-full bg-line" />
                    <div className="w-5 h-1.5 rounded-full bg-line" />
                    <div className="rounded-full bg-brand px-2 py-1 text-[8px] font-semibold text-white">Contact</div>
                  </div>
                </div>
                <div className="rounded-2xl bg-white border border-line p-4 grid grid-cols-2 gap-3 items-center">
                  <div>
                    <p className="text-[11px] font-semibold text-ink leading-snug">Trusted engineering for growing businesses</p>
                    <div className="mt-2 space-y-1">
                      <div className="w-full h-1.5 rounded-full bg-line" />
                      <div className="w-4/5 h-1.5 rounded-full bg-line" />
                    </div>
                    <div className="mt-3 inline-flex rounded-full bg-brand px-2.5 py-1 text-[8px] font-semibold text-white">Get a quote <ArrowRight size={9} className="ml-1" /></div>
                  </div>
                  <div className="h-20 rounded-xl bg-gradient-to-br from-brand to-[#0056b3] p-2 flex items-end gap-1.5">
                    <div className="w-1/3 h-8 rounded-t bg-white/40" />
                    <div className="w-1/3 h-12 rounded-t bg-white/55" />
                    <div className="w-1/3 h-10 rounded-t bg-white/35" />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 mt-3">
                  {['Consulting', 'Projects', 'About us'].map((label, i) => (
                    <div key={label} className="rounded-xl bg-white border border-line p-2">
                      <div className="w-5 h-5 rounded-full bg-blue-light flex items-center justify-center mb-2">
                        {i === 0 ? <Search size={10} className="text-blue-brand" /> : <CheckCircle size={10} className="text-blue-brand" />}
                      </div>
                      <p className="text-[8px] font-semibold text-ink">{label}</p>
                      <div className="w-full h-1 rounded-full bg-line mt-1.5" />
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute -bottom-3 right-4 rounded-full bg-white border border-line px-3 py-2 shadow-lg flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-blue-light flex items-center justify-center"><Mail size={10} className="text-blue-brand" /></div>
                <div>
                  <p className="text-[8px] font-semibold text-ink">New enquiry received</p>
                  <p className="text-[7px] text-slate-text">From your contact page just now</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-8 right-4 bg-white border border-line rounded-full px-3 py-1 shadow-sm text-[10px] font-semibold text-ink">Mobile ready</div>
          </div>
        </div>

        {/* Consultation Form */}
        <div id="consultation-form" className="bg-[#f8fafc] rounded-3xl border border-line p-8 md:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-[2px] bg-brand"></div>
              <span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Free Consultation</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-ink leading-tight mb-4">Get a free consultation for custom website design</h2>
            <p className="text-slate-text leading-relaxed mb-8">Tell us a little about your project. We'll get back to you with questions, a timeline, and a free quote.</p>
            <div className="space-y-3 text-sm">
              <p className="flex items-center gap-2 text-slate-text"><Mail size={16} className="text-brand"/> info@wixerp.com</p>
              <p className="flex items-center gap-2 text-slate-text"><Phone size={16} className="text-brand"/> +923160217033 </p>
            </div>
          </div>
          
          <CaptchaForm
            className="space-y-4 bg-white p-6 rounded-2xl border border-line shadow-sm"
            renderSubmit={(isVerifying) => (
              <div className="flex items-center justify-between pt-2">
                <p className="text-[11px] text-slate-text">Your details stay private.</p>
                <button type="submit" disabled={isVerifying} className="bg-brand text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-brand-hover transition-colors disabled:opacity-60">Send request</button>
              </div>
            )}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-[12px] font-semibold text-ink block mb-1">Full name</label>
                <input type="text" placeholder="Jane Smith" required minLength={2} maxLength={100} className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-brand" />
              </div>
              <div>
                <label className="text-[12px] font-semibold text-ink block mb-1">Work email</label>
                <input type="email" placeholder="jane@company.com" required className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-brand" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-[12px] font-semibold text-ink block mb-1">Phone or WhatsApp</label>
                <input type="tel" placeholder="+1 555 123 4567" pattern="(?=.*[0-9])[+0-9() .-]{7,24}" title="Enter a valid phone number." required className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-brand" />
              </div>
              <div>
                <label className="text-[12px] font-semibold text-ink block mb-1">Country</label>
                <select required className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-brand bg-white text-slate-text">
                  <option value="">Select your country</option>
                  <option>United States</option>
                  <option>Pakistan</option>
                </select>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-blue-light px-4 py-3 rounded-lg border border-blue-brand/20">
              <CheckCircle size={16} className="text-blue-brand shrink-0" />
              <span className="text-[13px] font-medium text-ink">Your enquiry: Custom Website Design</span>
            </div>
            <div>
              <label className="text-[12px] font-semibold text-ink block mb-1">Budget (optional)</label>
              <select className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-brand bg-white text-slate-text">
                <option>Select a budget range</option>
                <option>$1,000 - $5,000</option>
                <option>$5,000+</option>
              </select>
            </div>
            <div>
              <label className="text-[12px] font-semibold text-ink block mb-1">Tell us what you need</label>
              <textarea rows={3} placeholder="A few lines about what you need for Custom Website Design." required minLength={10} maxLength={2000} className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-brand resize-none"></textarea>
            </div>
          </CaptchaForm>
        </div>
      </div>
    </section>
  );
}