import { ArrowRight, CheckCircle, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ShopifyPlus() {
  return (
    <section className="py-12 md:py-16 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="bg-[#eaf6fc] rounded-3xl p-6 md:p-10 border border-blue-brand/20 flex flex-col lg:flex-row gap-10 lg:gap-16 items-center">
          
          {/* Left Text Area */}
          <div className="flex-1 w-full">
            <div className="inline-flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg mb-5 shadow-sm text-[13px] font-semibold text-ink">
              <span className="text-brand">✓</span> Shopify Plus
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-[2.5rem] font-bold text-ink mb-4 leading-[1.15]">
              Built for brands <br className="hidden sm:block" /> on Shopify Plus
            </h2>
            <p className="text-[15px] text-slate-text leading-relaxed mb-6 max-w-lg">
              Many of the brands we work with run on Shopify Plus. We build the parts only Plus stores can use — and look after them for the long run.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8">
              {['Checkout extensibility', 'Shopify Functions', 'Shopify Flow', 'B2B and wholesale', 'Markets and expansion', 'ERP integrations'].map((item, i) => (
                <div key={i} className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-xl border border-line text-[13px] font-medium text-ink shadow-sm">
                  <CheckCircle size={15} className="text-brand shrink-0" /> {item}
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link to="/contact-us" className="bg-brand text-white px-6 py-3 rounded-full text-[14px] font-semibold flex items-center justify-center gap-2 hover:bg-brand-hover transition-colors">
                Talk to a Plus specialist <ArrowRight size={16} />
              </Link>
              <a href="#shopify-services" className="bg-white border border-line text-ink px-6 py-3 rounded-full text-[14px] font-semibold hover:bg-mist transition-colors text-center">
                Shopify Plus services
              </a>
            </div>
          </div>

          {/* Right Mockup Area (Checkout Window) */}
          <div className="flex-1 w-full max-w-[550px] relative">
            <div className="absolute -top-3 left-6 bg-white border border-line rounded-full px-3 py-1 flex items-center gap-1.5 shadow-sm z-10">
               <div className="w-4 h-4 bg-brand rounded-sm flex items-center justify-center">
                 <span className="text-[10px] text-white font-bold">S</span>
               </div>
               <span className="text-[11px] font-semibold text-ink">Shopify Function: 10% B2B discount</span>
            </div>

            <div className="bg-white border border-line rounded-2xl shadow-lg p-4 md:p-6">
              <div className="flex items-center justify-between border-b border-line pb-3 mb-4">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
                </div>
                <div className="text-[11px] text-slate-text flex items-center gap-1">
                  <span className="font-semibold text-ink">checkout.yourbrand.com</span>
                  <span className="bg-blue-light text-blue-brand px-1.5 rounded text-[9px] font-bold">Shopify Plus</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] font-bold text-slate-text uppercase tracking-widest mb-2">Delivery</p>
                  <div className="space-y-2">
                    <div className="bg-[#f8fafc] border border-line rounded-md px-3 py-2 text-[12px] text-ink">Emma Wilson</div>
                    <div className="bg-[#f8fafc] border border-line rounded-md px-3 py-2 text-[12px] text-ink">22 King Street</div>
                    <div className="bg-[#f8fafc] border border-brand rounded-md px-3 py-2 text-[12px] text-ink flex justify-between items-center">
                      London <span className="text-[10px]">▼</span>
                    </div>
                    <div className="bg-[#f8fafc] border border-line rounded-md px-3 py-2 text-[12px] text-slate-text">Company: Northwest Ltd</div>
                  </div>
                  <button className="w-full bg-brand text-white text-[12px] font-bold py-2.5 rounded-md mt-4">Pay now</button>
                </div>

                <div className="bg-[#f8fafc] rounded-xl p-3 border border-line">
                  <p className="text-[10px] font-bold text-slate-text uppercase tracking-widest mb-2">Order Summary</p>
                  <div className="space-y-1.5 text-[11px] text-slate-text">
                    <div className="flex justify-between"><span>Unserved x12</span><span className="text-ink font-medium">$480.00</span></div>
                    <div className="flex justify-between"><span>B2B price list</span><span className="text-green-600 font-medium">-$48.00</span></div>
                    <div className="flex justify-between"><span>Shipping</span><span className="text-ink font-medium">Free</span></div>
                    <div className="flex justify-between border-t border-line pt-1.5 mt-1.5 text-[12px] font-bold text-ink">
                      <span>Total</span><span>$432.00</span>
                    </div>
                  </div>

                  <p className="text-[10px] font-bold text-slate-text uppercase tracking-widest mt-4 mb-2">After the order</p>
                  <div className="space-y-1.5 text-[11px] text-slate-text">
                    <div className="flex items-center gap-1.5"><CheckCircle size={12} className="text-green-500"/> Order tagged B2B</div>
                    <div className="flex items-center gap-1.5"><CheckCircle size={12} className="text-green-500"/> Synced to ERP</div>
                    <div className="flex items-center gap-1.5"><CheckCircle size={12} className="text-green-500"/> Sent to warehouse</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-3 right-6 bg-white border border-line rounded-full px-3 py-1 flex items-center gap-1.5 shadow-sm">
               <ShoppingBag size={12} className="text-brand" />
               <span className="text-[11px] font-semibold text-ink">Flow: order tagged and synced to ERP</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}