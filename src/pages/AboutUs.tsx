import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, User, Layers, Globe, Quote, Eye, Target, MessageSquare, Wrench, FileText, Heart, ArrowUpRight, Star } from 'lucide-react';
import ceoImage from '../assets/Ceo2.jpg';
import mapImage from '../assets/Map.jpg';

export default function AboutUs() {
  return (
    <>
      <Helmet>
        <title>About Us | Wixerp</title>
      </Helmet>

      {/* 1. HERO SECTION */}
      <section className="relative bg-[#e6f0fa] py-20 md:py-28 border-b border-line overflow-hidden">
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.3]" style={{ backgroundImage: `linear-gradient(to right, #e4eaf1 1px, transparent 1px), linear-gradient(to bottom, #e4eaf1 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
        
        <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-8 text-center">
          <div className="inline-flex items-center gap-3 mb-6 bg-white border border-line px-4 py-1.5 rounded-full shadow-sm">
            <div className="w-4 h-4 bg-blue-brand rounded-sm flex items-center justify-center text-white text-[8px] font-bold">wixerp</div>
            <span className="text-[11px] font-bold tracking-widest text-slate-text uppercase">Meet wixerp Technologies</span>
          </div>
          
          <h1 className="text-3xl md:text-6xl font-semibold text-ink leading-[1.1] mb-6 tracking-tight">
            Meet the team behind <br/> software <span className="text-blue-brand">you can trust</span>
          </h1>
          
          <p className="text-[16px] md:text-[18px] text-slate-text leading-relaxed max-w-2xl mx-auto mb-8">
            wixerp began in 2025 with a straightforward goal: create useful technology and stand by the people who use it. That same idea continues to shape our work today.
          </p>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            <Link to="/contact-us" className="bg-blue-brand text-white px-6 py-3 rounded-full font-semibold flex items-center gap-2 hover:bg-blue-hover transition-colors">
              Talk to our team <ArrowRight size={16} />
            </Link>
            <Link to="/portfolio" className="bg-white border border-line text-ink px-6 py-3 rounded-full font-semibold hover:bg-mist transition-colors">
              Explore our work
            </Link>
            <Link to="/company-profile" className="bg-white border border-line text-ink px-6 py-3 rounded-full font-semibold hover:bg-mist transition-colors">
              View our profile
            </Link>
          </div>

          
        </div>
      </section>

      {/* 2. STATS BAR */}
      <section className="relative z-20 -mt-10 mb-20">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <div className="bg-white border border-line rounded-2xl shadow-lg grid grid-cols-2 md:grid-cols-4 divide-x divide-line overflow-hidden">
            <div className="p-6 text-center"><p className="text-3xl font-bold text-ink mb-1">2+</p><p className="text-[11px] text-slate-text">Years creating software</p></div>
            <div className="p-6 text-center"><p className="text-3xl font-bold text-ink mb-1">100+</p><p className="text-[11px] text-slate-text">Businesses served</p></div>
            <div className="p-6 text-center"><p className="text-3xl font-bold text-ink mb-1">25+</p><p className="text-[11px] text-slate-text">Shopify apps published</p></div>
            <div className="p-6 text-center"><p className="text-3xl font-bold text-ink mb-1">486+</p><p className="text-[11px] text-slate-text">Merchant reviews · 4.9 rating</p></div>
          </div>
        </div>
      </section>

      {/* 3. OUR STORY (TIMELINE) */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Heading */}
          <div className="lg:col-span-4">
            <div className="sticky top-24">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-[2px] bg-blue-brand"></div>
                <span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">How we got here</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-semibold text-ink leading-tight mb-6">
                Growing from a small team <br/> to a worldwide team
              </h2>
              <p className="text-[15px] text-slate-text leading-relaxed">
                Our ambition was never to be the biggest agency. We focused on doing thoughtful work and earning long-term trust. Many new projects have come through returning clients and their recommendations.
              </p>
            </div>
          </div>

          {/* Right Timeline */}
          <div className="lg:col-span-8 relative">
            <div className="absolute left-6 top-0 bottom-0 w-[2px] bg-line"></div>
            
            <div className="space-y-8">
              {[
                { year: "2025", title: "Our first websites", desc: "Wixerp started with a small group creating websites and software for nearby businesses. We made a point of being there when clients needed help, and that commitment remains.", icon: User },
                { year: "THEN", title: "Expanding alongside our clients", desc: "As clients' needs changed, we grew into ecommerce, web and mobile apps, ERP tools, and cloud services. Their trust helped shape the skills we offer today.", icon: Layers },
                { year: "THEN", title: "Building lasting relationships", desc: "We earned recognition from Meta and Shopify, then began creating apps for Shopify merchants around the world.", icon: Globe },
                { year: "THEN", title: "Creating products of our own", desc: "Building our own software products gave us first-hand experience supporting software after release.", icon: Layers },
                { year: "TODAY", title: "A global team across four offices", desc: "With teams in Houston, Dubai, Karachi, and Lahore, we support thousands of businesses, including clients who bring our specialists into their teams.", icon: Globe },
              ].map((item, i) => (
                <div key={i} className="relative pl-16">
                  {/* Timeline Icon */}
                  <div className={`absolute left-0 top-2 w-12 h-12 rounded-full bg-white border-2 ${item.year === 'TODAY' ? 'border-blue-brand text-blue-brand' : 'border-line text-slate-text'} flex items-center justify-center z-10 shadow-sm`}>
                    <item.icon size={20} />
                  </div>
                  {/* Card */}
                  <div className={`border ${item.year === 'TODAY' ? 'border-blue-brand/30 shadow-md' : 'border-line shadow-sm'} rounded-2xl p-6 bg-white`}>
                    <p className={`text-[11px] font-bold uppercase mb-2 ${item.year === 'TODAY' ? 'text-blue-brand' : 'text-slate-text'}`}>{item.year}</p>
                    <h3 className="text-[18px] font-bold text-ink mb-2">{item.title}</h3>
                    <p className="text-[14px] text-slate-text leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. CEO MESSAGE */}
      <section className="py-16 bg-[#e6f0fa] border-y border-line">
        <div className="max-w-5xl mx-auto px-4 md:px-8">
          <div className="bg-white border border-line rounded-3xl p-8 md:p-12 shadow-sm flex flex-col md:flex-row gap-10 items-center">
            <div className="w-full md:w-[300px] shrink-0">
              <div className="aspect-[4/5] bg-mist rounded-2xl overflow-hidden relative">
                <img src={ceoImage} alt="wixerp Technologies CEO" className="absolute inset-0 w-full h-full object-cover" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-[2px] bg-blue-brand"></div>
                <span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">A message from our CEO</span>
              </div>
              <Quote size={32} className="text-blue-brand/30 mb-4" />
              <p className="text-[16px] text-slate-text leading-relaxed mb-4 italic">
                "When we started wixerp in 2025, the goal was simple: build software that actually helps the business using it, and be there when clients need us. That has not changed. What has changed is how far our work now travels, from websites and Shopify stores for brands abroad to our own products that thousands of businesses use every day."
              </p>
              <p className="text-[16px] text-slate-text leading-relaxed mb-8 italic">
                "I am proud of the team we have built in Karachi and Lahore. They learn fast, speak plainly and care about the result as much as the client does. Whether you are starting a project, joining our team or working with us, you will find people who keep their word and stay long after launch. Thank you for trusting us."
              </p>
              <div className="flex items-center justify-between border-t border-line pt-4">
                <div>
                  <p className="text-[15px] font-bold text-ink">Nehal Yasir</p>
                  <p className="text-[13px] text-slate-text">Chief Executive Officer, wixerp Technologies</p>
                </div>
                <div className="w-8 h-8 rounded bg-[#0a66c2] flex items-center justify-center text-white cursor-pointer hover:bg-blue-700"><span className="text-[12px] font-bold">in</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. VISION & MISSION */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#f8fafc] border border-line rounded-3xl p-8 relative overflow-hidden">
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-brand/5 rounded-full"></div>
            <div className="w-10 h-10 rounded-xl bg-blue-light flex items-center justify-center mb-6"><Eye size={20} className="text-blue-brand" /></div>
            <p className="text-[11px] font-bold text-blue-brand uppercase tracking-wider mb-2">Our Vision</p>
            <h3 className="text-xl font-bold text-ink mb-3">Useful technology within every business’s reach</h3>
            <p className="text-[14px] text-slate-text leading-relaxed">Help organizations of every size serve customers better with dependable software, without requiring a large in-house technology department.</p>
          </div>
          <div className="bg-[#f8fafc] border border-line rounded-3xl p-8 relative overflow-hidden">
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-brand/5 rounded-full"></div>
            <div className="w-10 h-10 rounded-xl bg-blue-light flex items-center justify-center mb-6"><Target size={20} className="text-blue-brand" /></div>
            <p className="text-[11px] font-bold text-blue-brand uppercase tracking-wider mb-2">Our Mission</p>
            <h3 className="text-xl font-bold text-ink mb-3">Make good software and stand behind it</h3>
            <p className="text-[14px] text-slate-text leading-relaxed">Create websites, stores, applications, and products that address real needs, communicate clearly, and continue to receive support after release.</p>
          </div>
        </div>
      </section>

      {/* 6. WHAT WE BELIEVE (VALUES) */}
      <section className="py-20 bg-[#e6f0fa] border-y border-line">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4"><div className="w-6 h-[2px] bg-blue-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">What we believe</span></div>
            <h2 className="text-3xl md:text-5xl font-semibold text-ink leading-tight mb-4">The principles <br/> that guide our work</h2>
            <p className="text-[15px] text-slate-text">These values show up in the way we work with clients, every day.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { num: "01", title: "Be straightforward", desc: "We speak clearly and raise issues early, including changes to timing or cost.", icon: MessageSquare },
              { num: "02", title: "Think long term", desc: "We create maintainable software and continue caring for it after release.", icon: Wrench },
              { num: "03", title: "Choose what makes sense", desc: "We look for the simplest effective solution, even when that means recommending less work.", icon: FileText },
              { num: "04", title: "Keep showing up", desc: "Launch is one milestone, not the end of the relationship. Many clients work with us for years.", icon: Heart },
            ].map((item, i) => (
              <div key={i} className="bg-white border border-line rounded-2xl p-6 shadow-sm">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-10 h-10 rounded-xl bg-blue-light flex items-center justify-center"><item.icon size={18} className="text-blue-brand" /></div>
                  <span className="text-[12px] font-bold text-slate-text">{item.num}</span>
                </div>
                <h4 className="text-[15px] font-bold text-ink mb-2">{item.title}</h4>
                <p className="text-[13px] text-slate-text leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. OUR PRODUCTS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-blue-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Our Products</span></div>
          <h2 className="text-3xl md:text-4xl font-semibold text-ink leading-tight mb-4">Products we develop <br/> and support ourselves</h2>
          <p className="text-[15px] text-slate-text mb-10 max-w-2xl">Businesses rely on these products every day. Our Shopify portfolio includes more than 25 apps, rated 4.9 on average.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: "Textify", desc: "Manage customer conversations from one inbox", icon: MessageSquare, color: "bg-orange-100 text-orange-600" },
              { name: "Cloud Call", desc: "Run your call center through a browser", icon: Globe, color: "bg-blue-100 text-blue-600" },
              { name: "Branded SMS Pakistan", desc: "Branded SMS campaigns and messaging automation", icon: MessageSquare, color: "bg-cyan-100 text-cyan-600" },
              { name: "Smart AI Lead System", desc: "Organize and manage sales leads with AI", icon: Target, color: "bg-indigo-100 text-indigo-600" },
            ].map((item, i) => (
              <Link key={i} to="#" className="border border-line rounded-2xl p-4 flex items-center gap-3 hover:border-blue-brand transition-colors bg-white group">
                <div className={`w-10 h-10 rounded-xl ${item.color} flex items-center justify-center shrink-0`}><item.icon size={18} /></div>
                <div className="min-w-0 flex-1"><h4 className="text-[14px] font-bold text-ink group-hover:text-blue-brand">{item.name}</h4><p className="text-[12px] text-slate-text truncate">{item.desc}</p></div>
                <ArrowUpRight size={16} className="text-slate-text group-hover:text-blue-brand shrink-0" />
              </Link>
            ))}
          </div>
          <div className="mt-6">
            <Link to="#" className="border border-line px-6 py-3 rounded-xl flex items-center gap-3 bg-[#e6f0fa] w-fit hover:border-blue-brand transition-colors">
              <div className="flex -space-x-2">
                {[1,2,3,4].map(n => <div key={n} className="w-6 h-6 rounded-full bg-blue-brand border-2 border-white"></div>)}
              </div>
              <span className="text-[13px] font-bold text-ink">25+ Shopify apps</span>
              <ArrowRight size={16} className="text-blue-brand" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. WHERE WE ARE (MAP) */}
      <section className="py-20 bg-[#f8fafc] border-y border-line">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-4"><div className="w-6 h-[2px] bg-blue-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Where we are</span></div>
          <h2 className="text-3xl md:text-5xl font-semibold text-ink leading-tight mb-4">One team across four locations</h2>
          <p className="text-[15px] text-slate-text max-w-2xl mx-auto mb-12">Our clients can work with us from anywhere. Teams across the US, Gulf, and Pakistan help us cover a range of working hours.</p>
          
          <div className="relative w-full max-w-4xl mx-auto h-[300px] rounded-2xl overflow-hidden border border-line">
            <img src={mapImage} alt="World map showing the regions where H3 Technologies works" className="absolute inset-0 w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* 9. BRANDS & REVIEWS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-4"><div className="w-6 h-[2px] bg-blue-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">People we work with</span></div>
          <h2 className="text-3xl md:text-5xl font-semibold text-ink leading-tight mb-12">Businesses that choose us <br/> for the long term</h2>


          {/* Reviews */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {[
              { text: '"Working with wixerp Technologies was a great experience from start to finish. They took the time to understand exactly what I needed, communicated clearly throughout, and delivered a polished, professional result that exceeded my expectations."', author: "EarthlySoul Elements", location: "United States" },
              { text: '"This has been a great experience. ...The communication has been excellent. I love every aspect of the work that has been done to my site. I will be using them again."', author: "Fusion Gourmet LLC", location: "United States" },
              { text: '"They have great services with KYC and Robocall confirmation on top of the list. It has greatly helped in our order confirmation which used to be a hassle before but with H3, it\'s been quite smooth."', author: "ALDO", location: "Pakistan" },
            ].map((review, i) => (
              <div key={i} className="bg-white border border-line rounded-2xl p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <Quote size={24} className="text-blue-brand/20 mb-3" />
                  <div className="flex gap-1 mb-3">{[1,2,3,4,5].map(s => <Star key={s} size={12} className="fill-yellow-400 text-yellow-400" />)}</div>
                  <p className="text-[13px] text-ink leading-relaxed mb-6">{review.text}</p>
                </div>
                <div className="border-t border-line pt-4"><p className="text-[13px] font-bold text-ink">{review.author} <span className="text-slate-text font-normal">· {review.location}</span></p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. CTA */}
      <section className="py-20 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto bg-[#0056b3] rounded-3xl p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to get started?</h2>
            <p className="text-white/90 text-lg leading-relaxed">
              Share what your business needs, and someone from our team will get back to you with practical next steps.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <Link
              to="/contact-us"
              className="bg-white text-blue-brand px-6 py-3 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors"
            >
              Get a free consultation <ArrowRight size={18} />
            </Link>
            <button className="bg-transparent border border-white/50 text-white px-6 py-3 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-white/10 transition-colors">
              info@wixerp.com
            </button>
          </div>
        </div>
      </section>
    </>
  );
}