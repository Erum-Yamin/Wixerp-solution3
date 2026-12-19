import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import shopifyStore1 from '../assets/Shopifystore1.webp';
import shopifyStore2 from '../assets/Shopifystore2.webp';
import shopifyStore3 from '../assets/Shopifystore3.webp';
import website1 from '../assets/website1.webp';
import website2 from '../assets/website2.webp';
import website3 from '../assets/website3.webp';
import webApp1 from '../assets/webapp1.webp';
import webApp2 from '../assets/webappp2.webp';
import webApp3 from '../assets/webapp3.webp';
import mobileApp1 from '../assets/Mobileapp1.webp';
import mobileApp2 from '../assets/Mobileapp2.webp';
import mobileApp3 from '../assets/Mobileapp3.webp';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'Shopify', 'Websites', 'Web Apps', 'Mobile Apps'];

  const projects = [
    {
      title: "Fashion Accessories Shopify Store",
      category: "Shopify",
      desc: "An online shopping experience for accessories with clear product discovery and ecommerce presentation.",
      image: shopifyStore1,
      tags: ["Shopify", "Fashion", "Storefront"]
    },
    {
      title: "Shopify Storefront Experience",
      category: "Shopify",
      desc: "A commerce storefront showcasing product discovery, catalog browsing, and order workflows.",
      image: shopifyStore2,
      tags: ["Shopify", "Catalog", "Online Store"]
    },
    {
      title: "Shopify Commerce Management",
      category: "Shopify",
      desc: "A Shopify store interface showing product browsing, order management, and checkout.",
      image: shopifyStore3,
      tags: ["Shopify", "Orders", "Ecommerce"]
    },
    {
      title: "Restaurant Website",
      category: "Websites",
      desc: "A food and dining website showcasing a restaurant's menu, services, and ordering options.",
      image: website1,
      tags: ["Restaurant", "Menu", "Food"]
    },
    {
      title: "Financial Services Website",
      category: "Websites",
      desc: "A financial services website presenting payment solutions, business information, and customer resources.",
      image: website2,
      tags: ["Finance", "Payments", "Services"]
    },
    {
      title: "Business Book Website",
      category: "Websites",
      desc: "A book-focused website with product details, reviews, and reader resources.",
      image: website3,
      tags: ["Books", "Publishing", "Responsive"]
    },
    {
      title: "Electronics Ecommerce App",
      category: "Web Apps",
      desc: "An electronics ecommerce web app with product offers, categories, and shopping tools.",
      image: webApp1,
      tags: ["Ecommerce", "Electronics", "Web App"]
    },
    {
      title: "Finance Management Dashboard",
      category: "Web Apps",
      desc: "A web-based financial dashboard for viewing payments, transactions, and business insights.",
      image: webApp2,
      tags: ["Finance", "Dashboard", "Web App"]
    },
    {
      title: "Gaming Web Platform",
      category: "Web Apps",
      desc: "A gaming platform experience featuring game discovery, community activity, and products.",
      image: webApp3,
      tags: ["Gaming", "Community", "Web App"]
    },
    {
      title: "Mobile Fitness App",
      category: "Mobile Apps",
      desc: "A fitness app interface for tracking workouts and health activity on mobile.",
      image: mobileApp1,
      tags: ["iOS", "Android", "Fitness"]
    },
    {
      title: "Mobile Fashion Shopping App",
      category: "Mobile Apps",
      desc: "A mobile shopping app showcasing fashion collections, products, and a streamlined buying experience.",
      image: mobileApp2,
      tags: ["iOS", "Android", "Shopping"]
    },
    {
      title: "Mobile Sports Store",
      category: "Mobile Apps",
      desc: "A mobile ecommerce experience for browsing and purchasing sports footwear.",
      image: mobileApp3,
      tags: ["Mobile App", "Ecommerce", "Sports"]
    },
  ];

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <>
      <Helmet>
        <title>Portfolio | Wixerp</title>
      </Helmet>

      {/* 1. HERO SECTION */}
      <section className="relative bg-[#f8fafc] py-16 md:py-24 border-b border-line overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.3]" style={{ backgroundImage: `linear-gradient(to right, #e4eaf1 1px, transparent 1px), linear-gradient(to bottom, #e4eaf1 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-[2px] bg-blue-brand"></div>
            <span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Project highlights</span>
          </div>
          <h1 className="text-3xl md:text-6xl font-semibold text-ink leading-[1.1] mb-6 tracking-tight">
            Digital work <br/><span className="text-blue-brand">made for real businesses</span>
          </h1>
          <p className="text-[16px] md:text-[18px] text-slate-text leading-relaxed max-w-2xl mx-auto">
            Explore a selection of websites, Shopify stores, web applications, and mobile products we’ve created for businesses around the world.
          </p>
        </div>
      </section>

      {/* 2. FILTERS & GRID */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {filters.map((filter, i) => (
              <button 
                key={i} 
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2 rounded-full text-[13px] font-semibold border transition-colors ${
                  activeFilter === filter 
                    ? 'bg-blue-brand text-white border-blue-brand' 
                    : 'bg-white text-slate-text border-line hover:bg-mist'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredProjects.map((project, i) => (
              <div key={i} className="bg-white border border-line rounded-2xl overflow-hidden flex flex-col hover:shadow-lg transition-shadow group">
                <div className="h-52 overflow-hidden relative">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-blue-brand text-[10px] font-bold px-2 py-1 rounded-full">
                    {project.category}
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-[18px] font-bold text-ink mb-2 group-hover:text-blue-brand transition-colors">{project.title}</h3>
                    <p className="text-[13px] text-slate-text leading-relaxed mb-4">{project.desc}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag, j) => (
                        <span key={j} className="bg-[#e6f0fa] text-blue-brand text-[10px] font-medium px-2 py-1 rounded-md">{tag}</span>
                      ))}
                    </div>
                  </div>
                  <Link to="#" className="text-[13px] font-semibold text-blue-brand flex items-center gap-1 hover:underline mt-2">
                    Explore project <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. CTA SECTION */}
      <section className="py-20 px-4 md:px-8 bg-[#f8fafc] border-t border-line">
        <div className="max-w-7xl mx-auto bg-blue-brand rounded-3xl p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">What would you like to create?</h2>
            <p className="text-white/90 text-lg leading-relaxed">Share your goals with us. We’ll respond with a suggested approach, an estimated schedule, and a free quote.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <Link to="/contact-us" className="bg-white text-blue-brand px-6 py-3 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors">
              Tell us about your idea <ArrowRight size={18} />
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