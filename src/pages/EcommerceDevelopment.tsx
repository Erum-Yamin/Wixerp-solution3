import { Helmet } from 'react-helmet-async';
import { ArrowRight, Mail, Phone, CheckCircle, FileText, Code, GraduationCap, Settings, ShoppingCart, Monitor, Layers, Plus, X, Store } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import CaptchaForm from '../components/forms/CaptchaForm';

// DATA
const services = [
  { num: "01", title: "Shopify online shops", desc: "A quick-to-launch, secure storefront that’s simple to manage for many growing brands." },
  { num: "02", title: "WordPress stores", desc: "Choose WooCommerce when you want greater say over your content and hosting setup." },
  { num: "03", title: "Tailored ecommerce", desc: "Create a marketplace, wholesale ordering portal, or subscription store around your requirements." },
  { num: "04", title: "Checkout and delivery", desc: "Set up regional or global payment options, courier services, and up-to-date delivery rates." },
  { num: "05", title: "Product catalogues", desc: "Bring products in at scale, organize options and filters, and prepare feeds for Google and Meta." },
  { num: "06", title: "Automated order messages", desc: "Keep buyers informed by email, SMS, or WhatsApp with tools proven in our own products." },
];

const inclusions = [
  { title: "A clear project plan", desc: "Confirm the scope, schedule, and price before the build begins.", icon: FileText },
  { title: "Connected to your tools", desc: "Link your store with the services and systems you already use.", icon: Code },
  { title: "Guided handover", desc: "We help your team learn how to manage and update the store.", icon: GraduationCap },
  { title: "Help after go-live", desc: "Keep improving your shop with ongoing fixes and support.", icon: Settings },
];

const steps = [
  { num: "01", title: "Get aligned", desc: "We learn about your products, customers, and goals, then agree on a clear scope and price." },
  { num: "02", title: "Plan the store", desc: "Review the page layouts and visual direction with us before development starts." },
  { num: "03", title: "Build in steps", desc: "See steady progress through short development cycles and regular project demos." },
  { num: "04", title: "Open for business", desc: "We test and launch your shop, show your team the ropes, and stay available for improvements." },
];

const tools = ["Shopify", "WooCommerce", "Laravel", "Next.js", "PayPal", "Stripe", "WordPress", "React", "Node.js", "Meta"];

const faqs = [
  { q: "Which platform makes more sense: Shopify or WooCommerce?", a: "Shopify suits many businesses looking for a simpler, lower-maintenance setup. WooCommerce can work well when you need more control or already use WordPress. We’ll help compare both for your situation." },
  { q: "Can my shop work with our courier or ERP?", a: "Yes. We can connect your store to payment providers, local or international delivery services, and ERP tools to streamline order handling." },
];

export default function EcommerceDevelopment() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <Helmet>
        <title>Ecommerce Website Development | Stores Built to Sell | H3 Technologies</title>
      </Helmet>

      {/* 1. HERO SECTION */}
      <section className="relative bg-[#f8fafc] py-16 md:py-24 border-b border-line">
        <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.3]" style={{ backgroundImage: `linear-gradient(to right, #e4eaf1 1px, transparent 1px), linear-gradient(to bottom, #e4eaf1 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-[2px] bg-blue-brand"></div>
                <span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Ecommerce Development</span>
              </div>
              <h1 className="text-3xl md:text-5xl lg:text-[3.5rem] font-semibold text-ink leading-[1.1] mb-5 tracking-tight">
                Online stores <br /> built for more sales
              </h1>
              <p className="text-[16px] text-slate-text leading-relaxed mb-8 max-w-lg">
                Whether you’re opening your first shop or managing a large product range, we create online stores that make shopping simple and day-to-day management easier. We recommend the platform that fits your business.
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                <Link to="/contact-us" className="bg-blue-brand text-white px-6 py-3 rounded-full font-semibold flex items-center gap-2 hover:bg-blue-hover transition-colors">
                  Talk about your store <ArrowRight size={16} />
                </Link>
                <Link to="/portfolio" className="bg-white border border-line text-ink px-6 py-3 rounded-full font-semibold hover:bg-mist transition-colors">
                  Explore our projects
                </Link>
              </div>
            </div>

                       {/* Right Mockup (Exact Square Shape Layout) */}
            <div className="relative hidden lg:block">
              <div className="bg-white border border-line rounded-2xl shadow-xl p-5 relative w-full max-w-[450px] ml-auto">
                
                {/* Floating Badge 1 */}
                <div className="absolute -top-3 left-6 bg-white border border-line rounded-full px-3 py-1.5 flex items-center gap-1.5 shadow-sm z-10">
                  <Store size={12} className="text-blue-brand" />
                  <span className="text-[11px] font-semibold text-ink">Payments and shipping</span>
                </div>

                {/* Browser Header */}
                <div className="flex items-center gap-3 mb-5 border-b border-line pb-3">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
                  </div>
                  <div className="flex-1 bg-[#f8fafc] border border-line rounded-md text-center py-1">
                    <span className="text-[10px] text-slate-text">yourstore.com</span>
                  </div>
                </div>

                {/* Main Grid Area */}
                <div className="grid grid-cols-2 gap-4">
                  
                  {/* Left Side: Products (Squares) */}
                  <div className="space-y-4">
                    {/* Product 1 */}
                    <div className="bg-[#f8fafc] border border-line rounded-xl p-3 flex flex-col justify-between h-[110px]">
                      <div className="w-full h-10 bg-[#fef3c7] rounded-md mb-2"></div>
                      <div>
                        <p className="text-[11px] font-bold text-ink">Linen shirt</p>
                        <div className="flex justify-between items-center mt-1">
                          <span className="text-[10px] text-slate-text">$48</span>
                          <span className="text-[9px] bg-blue-brand text-white px-1.5 py-0.5 rounded font-bold">x2</span>
                        </div>
                      </div>
                    </div>
                    {/* Product 2 */}
                    <div className="bg-[#f8fafc] border border-line rounded-xl p-3 flex flex-col justify-between h-[110px]">
                      <div className="w-full h-10 bg-[#fef3c7] rounded-md mb-2"></div>
                      <div>
                        <p className="text-[11px] font-bold text-ink">Canvas tote</p>
                        <div className="flex justify-between items-center mt-1">
                          <span className="text-[10px] text-slate-text">$32</span>
                          <span className="text-[9px] bg-blue-brand text-white px-1.5 py-0.5 rounded font-bold">x1</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Side: Checkout Box */}
                  <div className="bg-white border border-line rounded-xl p-3 flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] font-bold text-ink uppercase tracking-wider mb-3">Checkout</p>
                      
                      <div className="space-y-2 text-[10px]">
                        <div className="flex items-center justify-between border border-line rounded-md p-1.5">
                          <div className="flex flex-col">
                            <span className="font-semibold text-ink">Linen shirt</span>
                            <span className="text-[9px] text-slate-text">Qty 1</span>
                          </div>
                          <span className="font-bold text-ink">$48</span>
                        </div>
                        
                        <div className="flex justify-between items-center pt-1">
                          <span className="text-slate-text">Shipping</span>
                          <span className="font-medium text-ink">Free</span>
                        </div>
                        
                        <div className="flex justify-between items-center border-t border-line pt-2 mt-1">
                          <span className="font-bold text-ink text-[11px]">Total</span>
                          <span className="font-bold text-ink">$48.00</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className="flex gap-1.5 mb-2 mt-4">
                        <div className="flex-1 bg-[#f8fafc] border border-line rounded text-[9px] font-medium text-center py-1.5">Card</div>
                        <div className="flex-1 bg-[#f8fafc] border border-line rounded text-[9px] font-medium text-center py-1.5">Wallet</div>
                      </div>
                      <button className="w-full bg-blue-brand text-white text-[10px] py-2 rounded-md font-bold">Place order</button>
                    </div>
                  </div>

                </div>

                {/* Floating Badge 2 */}
                <div className="absolute -bottom-3 right-6 bg-white border border-line rounded-full px-3 py-1.5 shadow-sm flex items-center gap-1.5 z-10">
                  <CheckCircle size={12} className="text-green-500" />
                  <span className="text-[11px] font-semibold text-ink">Order updates</span>
                </div>

              </div>
            </div>
          </div>

          {/* Consultation Form */}
          <div id="consultation-form" className="bg-white rounded-3xl border border-line p-6 md:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-2 gap-10 shadow-sm mt-16">
            <div>
              <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-blue-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Let’s plan your store</span></div>
              <h2 className="text-3xl md:text-4xl font-bold text-ink leading-tight mb-4">Tell us what you want to sell online</h2>
              <p className="text-slate-text leading-relaxed mb-8">Share a few details and we’ll get in touch to understand your goals, discuss timing, and prepare a free estimate.</p>
              <div className="space-y-3 text-sm text-slate-text">
                <p className="flex items-center gap-2"><Mail size={16} className="text-blue-brand"/> info@.com</p>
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
              <div className="flex items-center gap-2 bg-blue-light px-4 py-3 rounded-lg border border-blue-brand/20"><CheckCircle size={16} className="text-blue-brand shrink-0" /><span className="text-[13px] font-medium text-ink">Service selected: Ecommerce Development</span></div>
              <div><label className="text-[12px] font-semibold text-ink block mb-1">Budget (optional)</label><select className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-brand bg-white text-slate-text"><option>Select a budget range</option><option>$5,000 - $10,000</option><option>$10,000+</option></select></div>
              <div><label className="text-[12px] font-semibold text-ink block mb-1">Tell us what you need</label><textarea rows={3} placeholder="Tell us about the online store you want to create." required minLength={10} maxLength={2000} className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-brand resize-none"></textarea></div>
            </CaptchaForm>
          </div>
        </div>
      </section>

      {/* 2. WHAT WE OFFER */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-blue-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Ways we can help</span></div>
          <h2 className="text-3xl md:text-4xl font-semibold text-ink mb-10">Ecommerce built around <span className="text-blue-brand">your goals</span></h2>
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
            <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-blue-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Included with every store</span></div>
            <h2 className="text-3xl md:text-4xl font-semibold text-ink mb-8">Support for a smooth <span className="text-blue-brand">launch and beyond</span></h2>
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
          <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-blue-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Our approach</span></div>
          <h2 className="text-3xl md:text-4xl font-semibold text-ink mb-10">From the first chat <span className="text-blue-brand">to opening day</span></h2>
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
            <h4 className="text-[13px] font-bold text-ink mb-3">Platforms and tools</h4>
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
            <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-blue-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">A little more information</span></div>
            <h2 className="text-3xl md:text-4xl font-semibold text-ink leading-tight">Questions about starting <span className="text-blue-brand">an online store</span></h2>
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
          <h3 className="text-[15px] font-bold text-ink mb-4">Other services you may need</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { title: "Shopify Development", desc: "Launch or refresh a Shopify storefront.", icon: ShoppingCart },
              { title: "Custom Website Design", desc: "Fast websites designed to help people find you.", icon: Monitor },
              { title: "Web App Development", desc: "Portals, subscription tools, and dashboards.", icon: Layers },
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