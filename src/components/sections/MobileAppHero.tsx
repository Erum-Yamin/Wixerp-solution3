import { ArrowRight, Mail, Phone, CheckCircle, Bell, LayoutDashboard, Search, Globe, ShoppingBag, ShieldCheck, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';
import CaptchaForm from '../forms/CaptchaForm';

export default function MobileAppHero() {
  return (
    <section className="relative bg-[#f8fafc] py-12 md:py-20 overflow-hidden border-b border-line">
      {/* Background Grid */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.3]" 
        style={{ backgroundImage: `linear-gradient(to right, #e4eaf1 1px, transparent 1px), linear-gradient(to bottom, #e4eaf1 1px, transparent 1px)`, backgroundSize: '40px 40px' }} 
      />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        
        {/* --- 1. HERO TOP SECTION --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center mb-20">
          
          {/* Left Text */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-[2px] bg-blue-brand"></div>
              <span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Mobile App Development</span>
            </div>
            <h1 className="text-3xl md:text-5xl lg:text-[3.5rem] font-semibold text-ink leading-[1.1] mb-5 tracking-tight">
              iOS and Android apps <br /> built around your users
            </h1>
            <p className="text-[16px] text-slate-text leading-relaxed mb-8 max-w-lg">
              We create mobile experiences for iPhone and Android using a shared codebase, then help get them listed on the App Store and Google Play. Our own Textify app is available on both.
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              <Link to="/contact-us" className="bg-blue-brand text-white px-6 py-3 rounded-full font-semibold flex items-center gap-2 hover:bg-blue-hover transition-colors">
                Discuss your app idea <ArrowRight size={16} />
              </Link>
              <Link to="/portfolio" className="bg-white border border-line text-ink px-6 py-3 rounded-full font-semibold hover:bg-mist transition-colors">
                Explore our projects
              </Link>
            </div>
          </div>

          {/* Right Side (Mockup + Small Cards) */}
          <div className="relative flex justify-center lg:justify-end items-center gap-4 md:gap-6 mt-10 lg:mt-0">
            
            {/* Left Side Small Cards */}
            <div className="flex flex-col gap-4 mt-20 hidden sm:flex">
              {/* One Codebase Card */}
              <div className="bg-white border border-line rounded-2xl p-4 shadow-sm w-[150px]">
                <p className="text-[10px] font-bold text-slate-text uppercase tracking-widest mb-3">One Codebase</p>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 bg-blue-light rounded flex items-center justify-center text-blue-brand text-xs font-bold">F</div>
                  <span className="text-[11px] font-semibold text-ink">Flutter</span>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 bg-mist rounded flex items-center justify-center text-ink text-[10px] font-bold">iOS</div>
                  <span className="text-[11px] font-semibold text-ink">iOS</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-green-50 rounded flex items-center justify-center text-green-600 text-[10px] font-bold">A</div>
                  <span className="text-[11px] font-semibold text-ink">Android</span>
                </div>
              </div>

              {/* Store Ready Card */}
              <div className="bg-white border border-line rounded-2xl p-4 shadow-sm w-[150px]">
                <p className="text-[10px] font-bold text-slate-text uppercase tracking-widest mb-2">Store Ready</p>
                <div className="h-1.5 w-full bg-mist rounded-full mb-3 overflow-hidden">
                  <div className="h-full bg-green-500 w-[80%] rounded-full"></div>
                </div>
                <p className="text-[10px] text-slate-text font-medium">App Store and Google Play</p>
              </div>
            </div>

            {/* Mobile Phone Mockup */}
            <div className="relative w-[260px] md:w-[280px] shrink-0">
              {/* Top Badge */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white border border-line rounded-full px-4 py-1.5 flex items-center gap-2 shadow-sm z-20 whitespace-nowrap">
                <Bell size={12} className="text-blue-brand" />
                <span className="text-[11px] font-semibold text-ink">Push notifications</span>
              </div>

              {/* Phone Outline */}
              <div className="bg-white border-[6px] border-[#f8fafc] shadow-xl rounded-[2.5rem] overflow-hidden ring-1 ring-line">
                <div className="bg-white pt-4 px-4 pb-6">
                  {/* Dynamic Island / Notch */}
                  <div className="flex justify-center mb-5">
                    <div className="w-20 h-5 bg-slate-900 rounded-full"></div>
                  </div>

                  {/* App Header */}
                  <p className="text-[11px] text-slate-text mb-0.5">Good morning</p>
                  <h3 className="text-lg font-bold text-ink mb-4">Welcome back, Emma.</h3>

                  {/* Blue Rewards Box */}
                  <div className="bg-blue-brand rounded-2xl p-4 mb-4 text-white shadow-sm">
                    <p className="text-[10px] opacity-80 mb-1">Reward points</p>
                    <p className="text-2xl font-bold mb-2">1,250</p>
                    <p className="text-[9px] bg-white/20 px-2 py-0.5 rounded-full inline-block">Gold member</p>
                  </div>

                  {/* 4 Grid Icons */}
                  <div className="grid grid-cols-2 gap-2 mb-6">
                    {[
                      { name: 'Shop', icon: ShoppingBag },
                      { name: 'Bookings', icon: LayoutDashboard },
                      { name: 'Rewards', icon: Globe },
                      { name: 'Support', icon: ShieldCheck }
                    ].map((item, i) => (
                      <div key={i} className="bg-[#f8fafc] border border-line p-3 rounded-xl flex flex-col items-center justify-center">
                        <item.icon size={16} className="text-blue-brand mb-1.5" />
                        <span className="text-[10px] font-semibold text-ink">{item.name}</span>
                      </div>
                    ))}
                  </div>

                  {/* Bottom Nav */}
                  <div className="border-t border-line pt-3 flex justify-around text-slate-text">
                    <LayoutDashboard size={16} />
                    <Search size={16} />
                    <Bell size={16} />
                    <Settings size={16} />
                  </div>
                </div>
              </div>

              {/* Bottom Badge */}
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-white border border-line rounded-full px-4 py-1.5 flex items-center gap-2 shadow-sm z-20 whitespace-nowrap">
                <ShieldCheck size={12} className="text-green-500" />
                <span className="text-[11px] font-semibold text-ink">Crash monitoring</span>
              </div>
            </div>

          </div>
        </div>

        {/* --- 2. CONSULTATION FORM (Screenshot 2) --- */}
        <div id="consultation-form" className="bg-white rounded-3xl border border-line p-6 md:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-2 gap-10 shadow-sm">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-[2px] bg-blue-brand"></div>
              <span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Let’s plan your app</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-ink leading-tight mb-4">
              Let’s create an app your customers will enjoy using
            </h2>
            <p className="text-slate-text leading-relaxed mb-8">
              Tell us what you’re planning. We’ll follow up to learn more, talk through timing, and prepare a free estimate.
            </p>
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
                  <option>Pakistan</option>
                </select>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-blue-light px-4 py-3 rounded-lg border border-blue-brand/20">
              <CheckCircle size={16} className="text-blue-brand shrink-0" />
              <span className="text-[13px] font-medium text-ink">Service selected: Mobile App Development</span>
            </div>
            <div>
              <label className="text-[12px] font-semibold text-ink block mb-1">Budget (optional)</label>
              <select className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-brand bg-white text-slate-text">
                <option>Select a budget range</option>
                <option>$5,000 - $10,000</option>
                <option>$10,000+</option>
              </select>
            </div>
            <div>
              <label className="text-[12px] font-semibold text-ink block mb-1">Tell us what you need</label>
              <textarea rows={3} placeholder="Describe the app you’d like to build." required minLength={10} maxLength={2000} className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-brand resize-none"></textarea>
            </div>
          </CaptchaForm>
        </div>

      </div>
    </section>
  );
}