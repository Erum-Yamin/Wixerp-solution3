const services = [
  { num: "01", title: "Corporate websites", desc: "Clear messaging, service pages, and case studies that build trust with buyers." },
  { num: "02", title: "WordPress websites", desc: "Custom WordPress themes your team can edit — without heavy page builders slowing things down." },
  { num: "03", title: "Landing pages", desc: "Focused pages for ads and campaigns, built to convert and easy to test." },
  { num: "04", title: "Website redesign", desc: "A modern rebuild of your current site, with your URLs and search rankings protected." },
  { num: "05", title: "Multi-language sites", desc: "Sites in more than one language, with correct SEO setup for each market." },
];

export default function WebsiteServices() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-[2px] bg-brand"></div>
          <span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">What we offer</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-semibold text-ink mb-10">Custom Website Design services</h2>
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
  );
}