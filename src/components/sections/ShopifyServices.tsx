import { ArrowRight, ShoppingCart, Layers, Settings, Monitor, Wrench, Box, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';

const cards = [
  { title: "Store Setup, 30% off", desc: "Get every Shopify service at 30% off until 31 December 2026.", icon: ShoppingCart },
  { title: "Shopify Development", desc: "New stores, redesigns, migrations, and ongoing support from our Shopify team.", icon: ShoppingCart },
  { title: "Shopify App Development", desc: "Public and custom Shopify apps from a team with 25+ apps on the App Store.", icon: Box },
  { title: "Shopify Theme Development", desc: "Custom Online Store 2.0 themes that are fast, flexible, and easy to edit.", icon: Monitor },
  { title: "Shopify Custom App Development", desc: "Private apps built for your store: automation, integrations, and admin tools.", icon: Settings },
  { title: "Shopify Store Maintenance", desc: "Monthly fixes, updates, and improvements to keep your store running smoothly.", icon: Wrench },
  { title: "Shopify Store Migration", desc: "Move to Shopify from WooCommerce, Magento, or any other platform — safely.", icon: ArrowRight },
  { title: "Shopify Store Revamp", desc: "Redesign your Shopify store for a better look and, more importantly, more sales.", icon: Layers },
  { title: "Shopify Plus Development", desc: "Checkout extensions, Functions, Flow, B2B, and integrations for Plus stores.", icon: Briefcase },
];

export default function ShopifyServices() {
  return (
    <section id="shopify-services" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-[2px] bg-brand"></div>
          <span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Shopify Services</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-semibold text-ink mb-10">What we do for your store</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {cards.map((card, i) => (
            <div key={i} className="border border-line rounded-2xl p-6 flex flex-col justify-between hover:shadow-md transition-shadow bg-white">
              <div>
                <div className="w-10 h-10 rounded-xl bg-blue-light flex items-center justify-center mb-4">
                  <card.icon size={20} className="text-blue-brand" />
                </div>
                <h3 className="text-[16px] font-bold text-ink mb-2">{card.title}</h3>
                <p className="text-[13px] text-slate-text leading-relaxed mb-6">{card.desc}</p>
              </div>
              <Link to="#" className="text-[13px] font-semibold text-blue-brand flex items-center gap-1 hover:underline">
                Learn more <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}