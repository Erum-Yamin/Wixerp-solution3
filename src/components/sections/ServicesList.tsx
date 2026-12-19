import { ShoppingCart, Monitor, Layers, Smartphone, PenTool, Box, Settings, ArrowRight, Wrench, Cloud, Megaphone } from 'lucide-react';

const buildServices = [
  { title: "Shopify Development", desc: "We build new stores, redesign existing ones, handle migrations, and provide ongoing support from our Shopify team.", icon: ShoppingCart },
  { title: "Custom Website Design", desc: "Fast, SEO-ready websites that are designed around your customers — not just how they look, but how they work.", icon: Monitor },
  { title: "Ecommerce Development", desc: "Whether it's Shopify, WooCommerce, or a custom platform, we build online stores that are ready to sell and scale.", icon: Layers },
  { title: "Web App Development", desc: "SaaS products, customer portals, and dashboards that are built to handle real business growth.", icon: Smartphone },
  { title: "Mobile App Development", desc: "iOS and Android apps from a single codebase, published and ready for your users.", icon: Smartphone },
  { title: "UI/UX & Branding", desc: "Product design, brand identity, and creative content that makes your business stand out.", icon: PenTool },
];

const shopifyServices = [
  { title: "Shopify agency", desc: "Everything we do for Shopify stores — all in one place.", icon: ShoppingCart },
  { title: "Shopify App Development", desc: "Public and custom Shopify apps from a team that has published 25+ apps on the App Store.", icon: Box },
  { title: "Shopify Theme Development", desc: "Custom Online Store 2.0 themes that are fast, flexible, and easy for your team to edit.", icon: Monitor },
  { title: "Shopify Custom App Development", desc: "Private apps built just for your store — automation, integrations, and admin tools.", icon: Settings },
  { title: "Shopify Store Maintenance", desc: "Monthly fixes, updates, and improvements to keep your Shopify store running smoothly.", icon: Wrench },
  { title: "Shopify Store Migration", desc: "Move to Shopify from WooCommerce, Magento, or any other platform — safely and without losing data.", icon: ArrowRight },
  { title: "Shopify Store Revamp", desc: "Redesign your Shopify store for a better look and, more importantly, more sales.", icon: Layers },
];

const growServices = [
  { title: "ERP Solutions", desc: "Custom ERP and business systems for inventory, sales, and finance — built around how you work.", icon: Box },
  { title: "Cloud Services", desc: "Hosting, migration, and DevOps on secure cloud infrastructure.", icon: Cloud },
  { title: "Website Optimization", desc: "Speed, Core Web Vitals, and technical SEO fixes that make a real difference.", icon: Monitor },
  { title: "Digital Marketing", desc: "SEO, Google Ads, and Meta Ads that bring measurable leads — not just clicks.", icon: Megaphone },
];

export default function ServicesList() {
  return (
    <div className="bg-white">
      {/* 1. BUILD SECTION */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 className="text-[22px] font-bold text-ink mb-3">Build</h2>
            <p className="text-[15px] text-slate-text leading-[1.6]">
              Websites, stores, and software — designed and developed from start to finish.
            </p>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            {buildServices.map((item, i) => (
              <div key={i} className="border border-line rounded-2xl p-6 hover:shadow-sm transition-shadow bg-white flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-light flex items-center justify-center shrink-0">
                  <item.icon size={20} className="text-blue-brand" />
                </div>
                <div>
                  <h3 className="text-[15px] font-bold text-ink mb-1.5">{item.title}</h3>
                  <p className="text-[13px] text-slate-text leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <hr className="border-line max-w-7xl mx-auto" />

      {/* 2. SHOPIFY SECTION */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 className="text-[22px] font-bold text-ink mb-3">Shopify</h2>
            <p className="text-[15px] text-slate-text leading-[1.6]">
              Deep Shopify expertise from a team that publishes its own apps on the App Store.
            </p>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            {shopifyServices.map((item, i) => (
              <div key={i} className="border border-line rounded-2xl p-6 hover:shadow-sm transition-shadow bg-white flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-light flex items-center justify-center shrink-0">
                  <item.icon size={20} className="text-blue-brand" />
                </div>
                <div>
                  <h3 className="text-[15px] font-bold text-ink mb-1.5">{item.title}</h3>
                  <p className="text-[13px] text-slate-text leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <hr className="border-line max-w-7xl mx-auto" />

      {/* 3. RUN AND GROW SECTION */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 className="text-[22px] font-bold text-ink mb-3">Run and grow</h2>
            <p className="text-[15px] text-slate-text leading-[1.6]">
              Systems, hosting, and marketing that keep your business moving forward.
            </p>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            {growServices.map((item, i) => (
              <div key={i} className="border border-line rounded-2xl p-6 hover:shadow-sm transition-shadow bg-white flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-light flex items-center justify-center shrink-0">
                  <item.icon size={20} className="text-blue-brand" />
                </div>
                <div>
                  <h3 className="text-[15px] font-bold text-ink mb-1.5">{item.title}</h3>
                  <p className="text-[13px] text-slate-text leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}