import { Helmet } from 'react-helmet-async';
import { Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import CaptchaForm from '../components/forms/CaptchaForm';

export default function ContactUs() {
  return (
    <>
      <Helmet>
        <title>Contact Us | Wixerp</title>
      </Helmet>

      <section className="relative bg-[#f8fafc] py-16 md:py-24 border-b border-line overflow-hidden">
        {/* Background Grid */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.3]" style={{ backgroundImage: `linear-gradient(to right, #e4eaf1 1px, transparent 1px), linear-gradient(to bottom, #e4eaf1 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* LEFT COLUMN: INFO */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-[2px] bg-blue-brand"></div>
              <span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Get in touch</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-semibold text-ink leading-[1.1] mb-5">
              Tell us what <br/> <span className="text-blue-brand">you’re planning</span>
            </h1>
            <p className="text-[15px] text-slate-text leading-relaxed mb-8 max-w-md">
              Share a little about your goals. Our team will follow up to learn more and discuss a suitable next step.
            </p>

            {/* Contact Boxes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="bg-white border border-line rounded-2xl p-4 flex items-center gap-3 shadow-sm">
                <div className="w-10 h-10 rounded-full bg-[#e6f0fa] flex items-center justify-center text-blue-brand shrink-0"><Mail size={16} /></div>
                <div>
                  <p className="text-[11px] text-slate-text">Send us an email</p>
                  <p className="text-[13px] font-bold text-ink">info@wixerp.com</p>
                </div>
              </div>
              <div className="bg-white border border-line rounded-2xl p-4 flex items-center gap-3 shadow-sm">
                <div className="w-10 h-10 rounded-full bg-[#e6f0fa] flex items-center justify-center text-green-500 shrink-0"><Phone size={16} /></div>
                <div>
                  <p className="text-[11px] text-slate-text">Message us on WhatsApp</p>
                  <p className="text-[13px] font-bold text-ink">+92 316 021 7033</p>
                </div>
              </div>
            </div>

            {/* Map & Offices */}
            <div className="bg-white border border-line rounded-3xl p-6 shadow-sm">
              <p className="text-[11px] font-bold tracking-widest text-slate-text uppercase mb-4">Find our office</p>
              {/* Map Placeholder */}
              <div className="w-full h-40 bg-[#e5e5e5] rounded-xl mb-6 flex items-center justify-center text-[12px] text-slate-text relative overflow-hidden">
                 {/* Simple Dotted Map CSS */}
                 <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '10px 10px' }}></div>
                 <span className="relative z-10">Karachi office</span>
              </div>
              
              <div className="grid grid-cols-1 gap-4">
                {[
                  { country: "Karachi (Head Office)", address: "1st Floor, 61 T, Block 6, PECHS, Karachi" },
                ].map((loc, i) => (
                  <div key={i} className="bg-[#f8fafc] rounded-xl p-3 border border-line">
                    <p className="text-[12px] font-bold text-ink mb-1">{loc.country}</p>
                    <p className="text-[11px] text-slate-text leading-tight mb-1">{loc.address}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: FORM */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl border border-line p-6 md:p-10 shadow-lg">
              <h2 className="text-xl font-bold text-ink mb-1">Let’s discuss your project</h2>
              <p className="text-[13px] text-slate-text mb-6">This form takes around two minutes to complete.</p>

              <CaptchaForm
                className="space-y-6"
                renderSubmit={(isVerifying) => (
                  <>
                    <div className="flex flex-col sm:flex-row items-center justify-between pt-2 gap-4">
                      <p className="text-[11px] text-slate-text">We’ll only use your information to respond.</p>
                      <button type="submit" disabled={isVerifying} className="bg-blue-brand text-white px-8 py-3 rounded-full text-sm font-bold hover:bg-blue-hover transition-colors w-full sm:w-auto disabled:opacity-60">Send your message</button>
                    </div>
                    <p className="text-[10px] text-slate-text text-center sm:text-left mt-2">When you submit this form, we may use your details to reply. Read our <Link to="/privacy-policy" className="underline">privacy notice</Link>.</p>
                  </>
                )}
              >
                {/* Row 1 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[12px] font-semibold text-ink block mb-1">Full name</label>
                    <input type="text" placeholder="Jane Smith" required minLength={2} maxLength={100} className="w-full border border-line rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-brand bg-white" />
                  </div>
                  <div>
                    <label className="text-[12px] font-semibold text-ink block mb-1">Work email</label>
                    <input type="email" placeholder="jane@company.com" required className="w-full border border-line rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-brand bg-white" />
                  </div>
                </div>

                {/* Row 2 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[12px] font-semibold text-ink block mb-1">Phone or WhatsApp</label>
                    <input type="tel" placeholder="+1 555 123 4567" pattern="(?=.*[0-9])[+0-9() .-]{7,24}" title="Enter a valid phone number." required className="w-full border border-line rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-brand bg-white" />
                  </div>
                  <div>
                    <label className="text-[12px] font-semibold text-ink block mb-1">Country</label>
                    <select required className="w-full border border-line rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-brand bg-white text-slate-text">
                      <option value="">Select your country</option>
                      <option>United States</option>
                      <option>Pakistan</option>
                      <option>United Arab Emirates</option>
                    </select>
                  </div>
                </div>

                {/* Company Website */}
                <div>
                  <label className="text-[12px] font-semibold text-ink block mb-1">Company website (optional)</label>
                  <input type="url" placeholder="https://" className="w-full border border-line rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-brand bg-white" />
                </div>

                {/* What do you need */}
                <div>
                  <label className="text-[12px] font-semibold text-ink block mb-2">Which areas can we help with? (select all that apply)</label>
                  <div className="space-y-3">
                    <details className="rounded-lg border border-line bg-white">
                      <summary className="flex cursor-pointer list-none items-center justify-between px-3 py-2.5 text-sm font-medium text-ink">
                        Services
                        <span aria-hidden="true" className="text-slate-text">+</span>
                      </summary>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 border-t border-line p-3">
                        {['Shopify Development', 'Custom Website Design', 'Ecommerce Development', 'Web App Development', 'Mobile App Development', 'UI/UX & Branding', 'ERP Solutions', 'Cloud Services', 'Website Optimization', 'Digital Marketing', 'Voice Services', 'Staff Augmentation'].map((service) => (
                          <label key={service} className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-[12px] text-slate-text hover:bg-[#f8fafc]">
                            <input type="checkbox" name="services" value={service} className="accent-blue-600" />
                            {service}
                          </label>
                        ))}
                      </div>
                    </details>

                   
                  </div>
                </div>

                {/* Budget */}
                <div>
                  <label className="text-[12px] font-semibold text-ink block mb-1">Budget (optional)</label>
                  <select className="w-full border border-line rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-brand bg-white text-slate-text">
                    <option value="">Select a budget range</option>
                    <option>Under $5,000</option>
                    <option>$5,000 - $10,000</option>
                    <option>$10,000 - $25,000</option>
                    <option>$25,000+</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="text-[12px] font-semibold text-ink block mb-1">How can we help?</label>
                  <textarea rows={4} placeholder="Share a little about your project or tell us which product you’d like to explore." required minLength={10} maxLength={2000} className="w-full border border-line rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-brand bg-white resize-none"></textarea>
                </div>

              </CaptchaForm>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}