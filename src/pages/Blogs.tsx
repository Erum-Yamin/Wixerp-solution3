import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, XCircle, Calendar, Clock } from 'lucide-react';
import { useState } from 'react';

export default function Blogs() {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = [
    "All", "Shopify guides", "Fraud & returns", "WhatsApp, SMS & calls", 
    "Orders & delivery", "Customer support", "Websites & teams", "ISP software", "Company news"
  ];

  const blogs = [
    { 
      title: "How much does it cost to build a mobile app in 2026? (US and UK prices)", 
      desc: "Compare typical US and UK price ranges for simple, mid-sized, and complex mobile apps, and learn what affects the final cost.", 
      date: "Nov 27, 2026", read: "8 min read", category: "Websites & teams",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop"
    },
    { 
      title: "WhatsApp AI agent for business: how it answers customers 24/7 (and when it hands over to your team)", 
      desc: "Learn how a WhatsApp AI agent can respond around the clock using your business information and pass conversations to your team.", 
      date: "Nov 21, 2026", read: "7 min read", category: "WhatsApp, SMS & calls",
      image: "https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=600&h=400&fit=crop"
    },
    { 
      title: "WhatsApp Business API pricing in 2026: what you actually pay (and how to pay less)", 
      desc: "Understand how WhatsApp API charges vary by message type and recipient country, including the latest pricing updates.", 
      date: "Nov 21, 2026", read: "8 min read", category: "WhatsApp, SMS & calls",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop"
    },
    { 
      title: "H3 Technologies at Web Summit Lisbon 2026: showing Textify at stand A6-12", 
      desc: "A look back at our November 2026 Web Summit Lisbon appearance, where we demonstrated Textify at stand A6-12.", 
      date: "Nov 13, 2026", read: "4 min read", category: "Company news",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop"
    },
    { 
      title: "How Much Does a Custom Shopify App Cost?", 
      desc: "Explore what shapes Shopify app pricing, the expenses to plan for after launch, and how to request a clear fixed quote.", 
      date: "Nov 12, 2026", read: "7 min read", category: "Shopify guides",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop"
    },
    { 
      title: "WooCommerce to Shopify Migration: The Complete Checklist", 
      desc: "Use this practical migration checklist for backups, store data, redirects, testing, and your Shopify launch.", 
      date: "Nov 11, 2026", read: "8 min read", category: "Shopify guides",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop"
    },
    { 
      title: "H3 Technologies at Tech Show Madrid 2026: Shopify, ecommerce and AI at IFEMA", 
      desc: "Highlights from our November 2026 visit to Tech Show Madrid, including time in the Shopify exhibition area.", 
      date: "Nov 5, 2026", read: "4 min read", category: "Company news",
      image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&h=400&fit=crop"
    },
    { 
      title: "Shopify vs Shopify Plus: 9 reasons growing brands choose Plus", 
      desc: "Compare Shopify with Shopify Plus, explore features popular with growing brands, and see when an upgrade may make sense.", 
      date: "Nov 2, 2026", read: "7 min read", category: "Shopify guides",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop"
    },
    { 
      title: "Shopify website cost in 2026: how much does a Shopify store cost in the US and UK?", 
      desc: "Review monthly Shopify fees and store-building costs in US dollars and UK pounds, with tips for managing your budget.", 
      date: "Oct 28, 2026", read: "8 min read", category: "Shopify guides",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop"
    },
    { 
      title: "WhatsApp Business API for Clinics, Schools and Service Businesses", 
      desc: "Discover ways clinics, schools, property teams, and appointment-based businesses can use WhatsApp beyond online retail.", 
      date: "Oct 15, 2026", read: "6 min read", category: "WhatsApp, SMS & calls",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop"
    },
    { 
      title: "How to Hire a Shopify Expert: What They Do and 10 Questions to Ask First", 
      desc: "Use practical criteria and questions to find a Shopify specialist with experience that fits your project.", 
      date: "Oct 12, 2026", read: "7 min read", category: "Shopify guides",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&h=400&fit=crop"
    },
    { 
      title: "How to Choose a Cloud Business Phone System in Pakistan", 
      desc: "Learn how cloud phone systems let teams handle business calls through a browser or mobile app without traditional PBX hardware.", 
      date: "Oct 9, 2026", read: "4 min read", category: "WhatsApp, SMS & calls",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop"
    },
  ];

  const comparisonRows = [
    { label: "Communication", usual: "Hard to reach, unclear progress", wixerp: "A dedicated project manager with consistent updates" },
    { label: "Scope & budget", usual: "Unexpected costs and shifting dates", wixerp: "Agreed deliverables and a clear quote before work begins" },
    { label: "Experience", usual: "General developers learning as they go", wixerp: "2+ years in software, Shopify expertise, and 25+ of our own apps" },
    { label: "Team", usual: "Changing freelancers throughout the project", wixerp: "An in-house team of designers, developers, and QA specialists" },
    { label: "After launch", usual: "A handover with no ongoing help", wixerp: "Continued support and room to improve" },
  ];

  return (
    <>
      <Helmet>
        <title>Blogs | Wixerp</title>
      </Helmet>

      {/* 1. HERO SECTION */}
      <section className="relative bg-[#f8fafc] py-16 md:py-24 border-b border-line overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.3]" style={{ backgroundImage: `linear-gradient(to right, #e4eaf1 1px, transparent 1px), linear-gradient(to bottom, #e4eaf1 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-blue-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Ideas from wixerp</span></div>
          <h1 className="text-3xl md:text-5xl lg:text-[3.5rem] font-semibold text-ink leading-[1.1] mb-5">
            Insights to help <br/><span className="text-blue-brand">your business grow</span>
          </h1>
          <p className="text-[16px] text-slate-text leading-relaxed mb-8 max-w-2xl">Helpful advice on websites, Shopify, apps, messaging, business calls, and growing a team—shared by the people who work on these challenges every day.</p>
          
          <div className="flex flex-wrap gap-2">
            {categories.map((cat, i) => (
              <button key={i} onClick={() => setActiveCategory(cat)} className={`px-4 py-1.5 rounded-full text-[12px] font-medium border transition-colors ${activeCategory === cat ? 'bg-blue-brand text-white border-blue-brand' : 'bg-white text-slate-text border-line hover:bg-mist'}`}>
                {cat}
              </button>
            ))}
          </div>
          <p className="text-[13px] text-slate-text mt-6">67 articles</p>
        </div>
      </section>

      {/* 2. BLOG GRID */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.map((blog, i) => (
              <div key={i} className="bg-white border border-line rounded-2xl overflow-hidden flex flex-col hover:shadow-md transition-shadow group">
                <div className="h-48 overflow-hidden">
                  <img src={blog.image} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="inline-block bg-[#e6f0fa] text-blue-brand text-[10px] font-bold px-2 py-0.5 rounded-full mb-2">{blog.category}</span>
                    <p className="text-[11px] text-slate-text mb-2 flex items-center gap-2">
                      <span className="flex items-center gap-1"><Calendar size={10}/> {blog.date}</span> 
                      <span className="flex items-center gap-1"><Clock size={10}/> {blog.read}</span>
                    </p>
                    <h3 className="text-[16px] font-bold text-ink mb-2 leading-tight group-hover:text-blue-brand transition-colors">{blog.title}</h3>
                    <p className="text-[13px] text-slate-text leading-relaxed mb-4">{blog.desc}</p>
                  </div>
                  <Link to="#" className="text-[13px] font-semibold text-blue-brand flex items-center gap-1 hover:underline">Read article <ArrowRight size={14} /></Link>
                </div>
              </div>
            ))}
          </div>

          
        </div>
      </section>

      {/* 3. wixerp VS THE USUAL EXPERIENCE */}
      <section className="py-20 bg-[#f8fafc] border-y border-line">
        <div className="max-w-5xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold text-ink leading-tight mb-4">A more thoughtful way to build</h2>
            <p className="text-[15px] text-slate-text">Projects work better when expectations are clear. Here’s what you can expect from our team.</p>
          </div>

          <div className="bg-white border border-line rounded-2xl overflow-hidden shadow-sm">
            <div className="grid grid-cols-3 bg-[#f8fafc] border-b border-line p-4 text-[11px] font-bold text-slate-text uppercase tracking-wider">
              <div>Project area</div>
              <div>Common challenges</div>
              <div className="text-blue-brand">Working with Wixerp</div>
            </div>
            {comparisonRows.map((row, i) => (
              <div key={i} className="grid grid-cols-3 border-b border-line last:border-0 p-4 items-center">
                <div className="text-[13px] font-semibold text-ink">{row.label}</div>
                <div className="flex items-start gap-2 text-[13px] text-slate-text">
                  <XCircle size={16} className="text-red-500 shrink-0 mt-0.5" />
                  {row.usual}
                </div>
                <div className="flex items-start gap-2 text-[13px] text-slate-text">
                  <CheckCircle size={16} className="text-green-500 shrink-0 mt-0.5" />
                  {row.wixerp}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/contact-us" className="bg-blue-brand text-white px-6 py-3 rounded-full font-semibold flex items-center gap-2 mx-auto w-fit hover:bg-blue-hover transition-colors">
              Work with our team <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. CTA SECTION */}
      <section className="py-20 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto bg-[#0056b3] rounded-3xl p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Looking to grow your online store?</h2>
            <p className="text-white/90 text-lg leading-relaxed">We help brands launch online shops, create custom apps, and improve ecommerce operations. Tell us what you’re planning.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <Link to="/contact-us" className="bg-white text-blue-brand px-6 py-3 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors">Talk with our team <ArrowRight size={18} /></Link>
            <button className="bg-transparent border border-white/50 text-white px-6 py-3 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-white/10 transition-colors">info@wixerp.com</button>
          </div>
        </div>
      </section>
    </>
  );
}