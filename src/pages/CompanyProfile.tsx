import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import mapImage from '../assets/Map.jpg';
import eventTeamImage from '../assets/EventTeam.png';
import peopleTeamImage from '../assets/PeopleTeam.png';
import team3Image from '../assets/Team3.jpg';
import team4Image from '../assets/Team4.png';
import team5Image from '../assets/Team5.png';
import team6Image from '../assets/Team6.png';
import ceoImage from '../assets/Ceo2.jpg';
import { 
  ArrowRight, Globe, Quote, Eye, Target, MessageSquare, 
  CheckCircle, Star, MapPin, Download, Code, 
  PenTool, TrendingUp, ShoppingCart, Users, Cloud, Headphones, 
  ChevronRight, Search, Mail, Phone,
  LayoutDashboard, PhoneCall, Settings
} from 'lucide-react';

export default function CompanyProfile() {
  return (
    <>
      <Helmet>
        <title>Company Profile | Wixerp</title>
      </Helmet>

      {/* 1. HERO SECTION */}
      <section className="relative bg-blue-brand py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none opacity-20" style={{ backgroundImage: `radial-gradient(circle, #ffffff 1px, transparent 1px)`, backgroundSize: '20px 20px' }} />
        
        <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center gap-2 mb-8">
              <div className="min-w-[78px] h-8 px-2 bg-white rounded flex items-center justify-center text-blue-brand font-bold text-base whitespace-nowrap">Wixerp</div>
              <div className="flex flex-col leading-none">
                <span className="text-white font-bold text-xl tracking-wide">Technologies</span>
                <span className="text-[9px] text-white/80 tracking-widest uppercase">Trusted. Reliable. Results.</span>
              </div>
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-[1.1] mb-6">
              Helping businesses <br/> grow with technology
            </h1>
            <p className="text-[16px] text-white/90 leading-relaxed mb-10 max-w-lg">
              We help businesses around the world with websites, online stores, apps, automation, and marketing—and create software that companies use every day.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <div className="bg-white rounded-lg px-4 py-2 flex items-center gap-3">
                <div className="w-8 h-8 bg-black rounded flex items-center justify-center text-white font-bold text-xs">S</div>
                <div className="flex flex-col leading-tight">
                  <span className="text-[10px] font-bold text-black uppercase tracking-wider">Shopify</span>
                </div>
              </div>
              <div className="bg-white rounded-lg px-4 py-2 flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xs">M</div>
                <div className="flex flex-col leading-tight">
                  <span className="text-[10px] font-bold text-black uppercase tracking-wider">Meta</span>
                </div>
              </div>
            </div>
          </div>

          <div className="hidden lg:flex justify-center items-center relative h-[400px]">
            <div className="absolute z-20 w-24 h-24 bg-white rounded-2xl shadow-xl flex flex-col items-center justify-center">
              <span className="text-blue-brand font-bold text-2xl">Wixerp</span>
              <span className="text-[6px] text-gray-500 uppercase tracking-widest">Technologies</span>
            </div>

            <div className="absolute left-0 top-1/2 -translate-y-1/2 flex flex-col gap-3">
              <p className="text-[9px] text-white uppercase tracking-widest text-center mb-2">How we help</p>
              {[
                { name: 'Development', icon: Code },
                { name: 'Design', icon: PenTool },
                { name: 'Marketing', icon: TrendingUp },
                { name: 'Shopify', icon: ShoppingCart },
                { name: 'Cloud and AI', icon: Cloud },
                { name: 'Teams', icon: Users },
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-full px-4 py-2 flex items-center gap-2 shadow-sm">
                  <item.icon size={14} className="text-blue-brand" />
                  <span className="text-[11px] text-slate-900 font-medium">{item.name}</span>
                </div>
              ))}
            </div>

            <div className="absolute right-0 top-1/2 -translate-y-1/2 flex flex-col gap-3">
              <p className="text-[9px] text-white uppercase tracking-widest text-center mb-2">Our products</p>
              {[
                { name: 'Wixerp Inbox', icon: MessageSquare, bg: 'bg-orange-500' },
                { name: 'Cloud Call', icon: Globe, bg: 'bg-blue-500' },
                { name: 'Whatomation', icon: MessageSquare, bg: 'bg-green-500' },
                { name: 'Robo Calls', icon: Headphones, bg: 'bg-purple-500' },
                { name: 'AI Lead System', icon: Target, bg: 'bg-indigo-500' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className={`w-9 h-9 rounded-xl ${item.bg} flex items-center justify-center text-white shadow-md`}><item.icon size={16} /></div>
                  <span className="text-[10px] text-white font-semibold">{item.name}</span>
                </div>
              ))}
            </div>
            
            <svg className="absolute inset-0 w-full h-full text-white/20" style={{ strokeWidth: 1 }}>
               <line x1="30%" y1="30%" x2="45%" y2="50%" stroke="currentColor" strokeDasharray="3 3" />
               <line x1="30%" y1="50%" x2="45%" y2="50%" stroke="currentColor" strokeDasharray="3 3" />
               <line x1="30%" y1="70%" x2="45%" y2="50%" stroke="currentColor" strokeDasharray="3 3" />
               <line x1="55%" y1="50%" x2="70%" y2="30%" stroke="currentColor" strokeDasharray="3 3" />
               <line x1="55%" y1="50%" x2="70%" y2="50%" stroke="currentColor" strokeDasharray="3 3" />
               <line x1="55%" y1="50%" x2="70%" y2="70%" stroke="currentColor" strokeDasharray="3 3" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-6 right-6 bg-white text-blue-brand rounded-full px-4 py-2 flex items-center gap-2 cursor-pointer hover:bg-blue-light transition-all shadow-sm">
          <Download size={14} /> <span className="text-[12px] font-medium">Download PDF</span>
        </div>
      </section>

      {/* 2. ABOUT / VISION / MISSION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-blue-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">About wixerp</span></div>
            <h2 className="text-4xl md:text-5xl font-semibold text-ink leading-[1.1] mb-6">One team for <br/>every part of your <span className="text-blue-brand">digital journey</span></h2>
            <p className="text-[16px] text-slate-text leading-relaxed">Since 2025, we’ve focused on technology that makes work easier—and on staying close to our clients beyond launch.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#e6f0fa] border border-line rounded-2xl p-6">
              <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center mb-4"><Eye size={20} className="text-blue-brand" /></div>
              <p className="text-[11px] font-bold text-blue-brand uppercase tracking-wider mb-2">Our Vision</p>
              <h3 className="text-[16px] font-bold text-ink mb-2">Make dependable technology accessible</h3>
              <p className="text-[13px] text-slate-text leading-relaxed">Help businesses everywhere serve their customers well without needing a large in-house technology team.</p>
            </div>
            <div className="bg-[#e6f0fa] border border-line rounded-2xl p-6">
              <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center mb-4"><Target size={20} className="text-blue-brand" /></div>
              <p className="text-[11px] font-bold text-blue-brand uppercase tracking-wider mb-2">Our Mission</p>
              <h3 className="text-[16px] font-bold text-ink mb-2">Build thoughtfully and stay involved</h3>
              <p className="text-[13px] text-slate-text leading-relaxed">Deliver useful solutions, communicate clearly, and continue supporting clients after release.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MAP */}
      <section className="py-16 bg-[#f8fafc] border-y border-line">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="relative w-full h-[400px] bg-[#e5e5e5] rounded-3xl overflow-hidden flex items-center justify-center border border-line">
            <img src={mapImage} alt="World map showing our global reach" className="h-full w-full object-cover" />
          </div>
          <div className="flex flex-wrap gap-6 mt-6 justify-center">
            <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-500"></div><span className="text-[12px] font-medium text-slate-text">Our offices:  Karachi (head office), </span></div>
            <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-cyan-500"></div><span className="text-[12px] font-medium text-slate-text">Where our clients are: US, Canada, UK, Europe, Pakistan</span></div>
          </div>
        </div>
      </section>

      {/* 4. WHAT WE DO (Services) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-blue-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">What we do</span></div>
              <h2 className="text-4xl md:text-5xl font-semibold text-ink leading-[1.1]">Digital products, design, <br/>marketing <span className="text-blue-brand">and people</span></h2>
            </div>
            <p className="text-[15px] text-slate-text max-w-sm">Bring us in for a specific need or let one connected team manage the full journey.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             <div className="bg-blue-brand text-white rounded-2xl p-6 flex flex-col justify-between h-full shadow-lg">
               <div>
                 <div className="flex justify-between items-center mb-4">
                   <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center"><Code size={20} /></div>
                   <span className="bg-white/20 text-white text-[10px] font-bold px-2 py-1 rounded-full">6 services</span>
                 </div>
                 <h3 className="text-xl font-bold mb-2">Development</h3>
                 <p className="text-[13px] text-white/80 mb-6">Websites, ecommerce, apps, and business systems with continued support after release.</p>
                 <ul className="space-y-3 text-[13px]">
                   {['Shopify development', 'Websites', 'Web apps', 'Mobile apps', 'Ecommerce', 'ERP solutions'].map((item, i) => (
                     <li key={i} className="flex items-center gap-2"><ChevronRight size={14} className="text-white/60" /> {item}</li>
                   ))}
                 </ul>
               </div>
               <div className="mt-8 border-t border-white/20 pt-4">
                 <p className="text-[10px] font-bold uppercase tracking-widest text-white/60 mb-2">Tools we work with</p>
                 <div className="flex flex-wrap gap-2">
                   {['Shopify', 'React', 'Laravel', 'Flutter', 'WordPress'].map(t => <span key={t} className="bg-white/10 px-2 py-1 rounded text-[10px]">{t}</span>)}
                 </div>
               </div>
             </div>

             <div className="bg-white border border-line rounded-2xl p-6 flex flex-col h-full shadow-sm">
               <div className="flex justify-between items-center mb-4">
                 <div className="w-10 h-10 rounded-xl bg-blue-light flex items-center justify-center"><PenTool size={20} className="text-blue-brand" /></div>
                 <span className="bg-[#e6f0fa] text-blue-brand text-[10px] font-bold px-2 py-1 rounded-full">6 services</span>
               </div>
               <h3 className="text-xl font-bold text-ink mb-2">Design</h3>
               <p className="text-[13px] text-slate-text mb-6">Clear brand identities and digital experiences that feel natural to use.</p>
               <ul className="space-y-3 text-[13px] text-slate-text">
                 {['UI/UX design', 'Brand identity', 'Website and store design', 'Store revamps', 'Shopify themes', 'Content and visuals'].map((item, i) => (
                   <li key={i} className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-brand/40" /> {item}</li>
                 ))}
               </ul>
             </div>

             <div className="bg-white border border-line rounded-2xl p-6 flex flex-col h-full shadow-sm">
               <div className="flex justify-between items-center mb-4">
                 <div className="w-10 h-10 rounded-xl bg-blue-light flex items-center justify-center"><TrendingUp size={20} className="text-blue-brand" /></div>
                 <span className="bg-[#e6f0fa] text-blue-brand text-[10px] font-bold px-2 py-1 rounded-full">6 services</span>
               </div>
               <h3 className="text-xl font-bold text-ink mb-2">Marketing</h3>
               <p className="text-[13px] text-slate-text mb-6">Reach the people who matter and help more of them become customers.</p>
               <ul className="space-y-3 text-[13px] text-slate-text">
                 {['SEO', 'Google Ads', 'Meta Ads', 'Social media', 'Website optimization', 'WhatsApp and SMS campaigns'].map((item, i) => (
                   <li key={i} className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-brand/40" /> {item}</li>
                 ))}
               </ul>
             </div>

             <div className="bg-white border border-line rounded-2xl p-6 md:col-span-2 shadow-sm">
               <div className="flex justify-between items-center mb-4">
                 <div className="w-10 h-10 rounded-xl bg-blue-light flex items-center justify-center"><Cloud size={20} className="text-blue-brand" /></div>
                 <span className="bg-[#e6f0fa] text-blue-brand text-[10px] font-bold px-2 py-1 rounded-full">6 services</span>
               </div>
               <h3 className="text-xl font-bold text-ink mb-2">Cloud, voice and AI</h3>
               <p className="text-[13px] text-slate-text mb-4">Cloud, voice, and AI tools that keep daily operations connected and moving.</p>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[13px] text-slate-text">
                 {['Cloud services', 'Voice services', 'WhatsApp Business API', 'AI automation', 'Systems integration', 'Support and maintenance'].map((item, i) => (
                   <div key={i} className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-brand/40" /> {item}</div>
                 ))}
               </div>
             </div>
             
             <div className="bg-white border border-line rounded-2xl p-6 md:col-span-3 shadow-sm">
               <div className="flex justify-between items-center mb-4">
                 <div className="w-10 h-10 rounded-xl bg-blue-light flex items-center justify-center"><Users size={20} className="text-blue-brand" /></div>
                 <span className="bg-[#e6f0fa] text-blue-brand text-[10px] font-bold px-2 py-1 rounded-full">8 services</span>
               </div>
               <h3 className="text-xl font-bold text-ink mb-2">Staff augmentation</h3>
               <p className="text-[13px] text-slate-text mb-6">Add dedicated specialists to your team while we coordinate hiring, payroll, and equipment.</p>
               <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-[13px] text-slate-text mb-8">
                 {['Developers', 'Shopify and ecommerce', 'Designers', 'Marketers', 'Sales', 'Customer and tech support', 'Cloud and DevOps', 'ERP specialists'].map((item, i) => (
                   <div key={i} className="flex items-center gap-2"><CheckCircle size={14} className="text-blue-brand" /> {item}</div>
                 ))}
               </div>
               <div className="flex flex-wrap gap-3">
                 {['You interview everyone first', 'We handle hiring, payroll and equipment', 'Free replacement if it is not a fit'].map((item, i) => (
                   <span key={i} className="bg-[#e6f0fa] text-blue-brand text-[11px] font-medium px-3 py-1.5 rounded-full border border-blue-brand/20 flex items-center gap-1.5"><CheckCircle size={12}/> {item}</span>
                 ))}
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* 5. SHOPIFY SECTION */}
      <section className="py-20 bg-blue-brand text-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div>
             <div className="bg-white rounded-xl p-3 w-fit mb-8 flex items-center gap-3">
                <div className="w-8 h-8 bg-black rounded flex items-center justify-center text-white font-bold text-xs">S</div>
                <div className="flex flex-col leading-tight"><span className="text-[10px] font-bold text-black uppercase">Shopify</span></div>
             </div>
             <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">Shopify experts <br/>and app makers</h2>
             <p className="text-[16px] text-white/80 leading-relaxed mb-10 max-w-lg">We work with brands from their first Shopify store through to Shopify Plus. Building and publishing our own apps gives us hands-on experience with the platform.</p>
             
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
               {[
                 { val: "25+", label: "Shopify apps published" },
                 { val: "4.9★", label: "Average app rating" },
                 { val: "486+", label: "Merchant reviews" },
                 { val: "4", label: "Built for Shopify apps" },
               ].map((stat, i) => (
                 <div key={i} className="bg-white/10 border border-white/20 rounded-xl p-3">
                   <p className="text-xl font-bold text-white mb-1">{stat.val}</p>
                   <p className="text-[10px] text-white/80 leading-tight">{stat.label}</p>
                 </div>
               ))}
             </div>
          </div>
        </div>
      </section>

      {/* 6. OUR PRODUCTS (Updated with Mockups) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-blue-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Our Products</span></div>
              <h2 className="text-4xl md:text-5xl font-semibold text-ink leading-[1.1] mb-4">Our own software, <br/><span className="text-blue-brand">built for everyday work</span></h2>
            </div>
            <p className="text-[15px] text-slate-text max-w-sm">Tools for customer conversations, calling, sales leads, internet billing, and delivery operations.</p>
          </div>

          {/* PRODUCT 1: WIXERP INBOX (Detailed Mockup) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
            {/* Left: Wixerp Inbox Dashboard Mockup */}
            <div className="lg:col-span-7 bg-[#f8fafc] border border-line rounded-2xl p-4 shadow-lg overflow-hidden">
               <div className="bg-white rounded-xl border border-line overflow-hidden">
                  <div className="bg-[#f8fafc] border-b border-line px-3 py-2 flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
                    <div className="ml-4 text-[10px] text-slate-text">app.textify.com/inbox</div>
                  </div>
                  <div className="flex h-[350px]">
                    <div className="w-1/4 bg-[#f8fafc] border-r border-line p-2 space-y-2 hidden sm:block">
                       <div className="flex items-center gap-2 px-2 py-1 bg-white rounded border border-line"><div className="w-4 h-4 bg-orange-500 rounded-sm"></div><span className="text-[10px] font-bold">Wixerp Inbox</span></div>
                       {['Dashboard', 'Inbox', 'Tickets', 'Email', 'Calls', 'Templates', 'Leads', 'Campaigns', 'Flows', 'Contacts', 'Settings'].map((item, i) => (
                         <div key={i} className={`text-[10px] px-2 py-1.5 rounded flex items-center gap-2 ${item === 'Inbox' ? 'bg-blue-light text-blue-brand font-semibold' : 'text-slate-text'}`}>
                           <div className="w-2 h-2 rounded-full bg-current opacity-50"></div> {item}
                         </div>
                       ))}
                    </div>
                    <div className="flex-1 flex">
                       <div className="w-1/3 border-r border-line p-2 space-y-2 overflow-y-auto hidden md:block">
                          <div className="text-[9px] font-bold text-slate-text uppercase mb-2">All Chats</div>
                          {[
                            { name: 'Zainab Malik', msg: 'Looking for the wedding coll...', time: '2h', active: false },
                            { name: 'Sara Ahmed', msg: 'Yes, please send me the inv...', time: '1m', active: true },
                            { name: 'Bilal Khan', msg: 'Thank! That worked perfe...', time: '14m', active: false },
                            { name: 'Aisha Malik', msg: 'Hi, do you ship to Lahore?', time: '3h', active: false },
                          ].map((chat, i) => (
                            <div key={i} className={`p-2 rounded-lg border ${chat.active ? 'bg-blue-light border-blue-brand/20' : 'bg-white border-transparent'}`}>
                               <div className="flex justify-between items-center mb-1"><span className="text-[10px] font-bold text-ink">{chat.name}</span><span className="text-[8px] text-slate-text">{chat.time}</span></div>
                               <p className="text-[9px] text-slate-text truncate">{chat.msg}</p>
                            </div>
                          ))}
                       </div>
                       <div className="flex-1 flex flex-col bg-white">
                          <div className="border-b border-line p-2 flex items-center justify-between">
                             <div className="flex items-center gap-2"><div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600 text-[8px] font-bold">SA</div><span className="text-[10px] font-bold text-ink">Sara Ahmed</span></div>
                             <span className="text-[8px] bg-green-50 text-green-600 px-1.5 py-0.5 rounded-full">Online</span>
                          </div>
                          <div className="flex-1 p-3 space-y-3 overflow-y-auto bg-[#f8fafc]">
                             <div className="flex justify-start"><div className="bg-white border border-line p-2 rounded-lg rounded-tl-none text-[9px] text-ink max-w-[80%]">Hi, I want to ask about the wedding collection.</div></div>
                             <div className="flex justify-end"><div className="bg-blue-brand text-white p-2 rounded-lg rounded-tr-none text-[9px] max-w-[80%]">Sure! Sending you the catalog now.</div></div>
                             <div className="flex justify-start"><div className="bg-white border border-line p-2 rounded-lg rounded-tl-none text-[9px] text-ink max-w-[80%]">Great, thanks!</div></div>
                          </div>
                          <div className="border-t border-line p-2 flex gap-1"><div className="flex-1 border border-line rounded h-6 bg-[#f8fafc]"></div><div className="w-6 h-6 bg-blue-brand rounded flex items-center justify-center text-white text-[8px]">Send</div></div>
                       </div>
                    </div>
                  </div>
               </div>
            </div>
            
            {/* Right: Wixerp Inbox Details */}
            <div className="lg:col-span-5">
               <div className="flex items-center gap-2 mb-4">
                 <div className="w-8 h-8 rounded bg-orange-100 flex items-center justify-center text-orange-500"><MessageSquare size={16} /></div>
                 <span className="text-[10px] font-bold text-orange-500 uppercase tracking-wider">WhatsApp Business API</span>
               </div>
               <h3 className="text-4xl font-bold text-ink mb-3">Wixerp Inbox</h3>
               <p className="text-[16px] text-slate-text mb-6">Bring customer messages together in a single shared inbox.</p>
               <ul className="space-y-3 text-[14px] text-slate-text">
                 {['WhatsApp, Instagram, chat and email', 'AI agents that answer 24/7', 'Campaigns, flows and templates', 'Shopify orders in sync'].map((item, i) => (
                   <li key={i} className="flex items-center gap-2"><CheckCircle size={16} className="text-blue-brand" /> {item}</li>
                 ))}
               </ul>
            </div>
          </div>

          {/* PRODUCT 2: CLOUD CALL (Detailed Mockup) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Cloud Call Details */}
            <div className="lg:col-span-5 order-2 lg:order-1">
               <div className="flex items-center gap-2 mb-4">
                 <div className="w-8 h-8 rounded bg-blue-100 flex items-center justify-center text-blue-500"><Globe size={16} /></div>
                 <span className="text-[10px] font-bold text-blue-500 uppercase tracking-wider">Cloud Phone System</span>
               </div>
               <h3 className="text-4xl font-bold text-ink mb-3">Cloud Call</h3>
               <p className="text-[16px] text-slate-text mb-6">Manage your call center online without dedicated on-site hardware.</p>
               <ul className="space-y-3 text-[14px] text-slate-text">
                 {['Business numbers, IVR and queues', 'Recording and live monitoring', 'Campaigns and reports', 'Caller details on every call'].map((item, i) => (
                   <li key={i} className="flex items-center gap-2"><CheckCircle size={16} className="text-blue-brand" /> {item}</li>
                 ))}
               </ul>
            </div>

            {/* Right: Cloud Call Mockup */}
            <div className="lg:col-span-7 bg-[#f8fafc] border border-line rounded-2xl p-4 shadow-lg overflow-hidden order-1 lg:order-2">
               <div className="bg-white rounded-xl border border-line overflow-hidden flex h-[300px]">
                  <div className="w-[60px] bg-[#0f172a] flex flex-col items-center py-4 gap-4">
                     <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white"><Phone size={14}/></div>
                     {[LayoutDashboard, PhoneCall, Users, Settings].map((Icon, i) => (
                        <div key={i} className={`p-2 rounded ${i===0 ? 'bg-blue-500/20 text-blue-400' : 'text-slate-400'}`}><Icon size={16} /></div>
                     ))}
                  </div>
                  <div className="flex-1 bg-[#f8fafc] p-4">
                     <div className="flex justify-between items-center mb-4">
                        <div><h4 className="text-[12px] font-bold text-ink">Good Evening, Kamran Yousuf!</h4><p className="text-[9px] text-slate-text">Here's what's happening across your calls.</p></div>
                        <span className="bg-green-100 text-green-700 text-[8px] px-2 py-0.5 rounded-full font-bold">Available</span>
                     </div>
                     <div className="grid grid-cols-4 gap-2 mb-4">
                        {[{ label: 'Outgoing', val: '722', color: 'bg-blue-50 text-blue-600' }, { label: 'Incoming', val: '655', color: 'bg-indigo-50 text-indigo-600' }, { label: 'Total', val: '1,513', color: 'bg-slate-50 text-slate-600' }, { label: 'Answered', val: '1,145', color: 'bg-green-50 text-green-600' }].map((stat, i) => (
                          <div key={i} className={`${stat.color} rounded-lg p-2 border border-line/50`}><p className="text-[8px] font-medium mb-1">{stat.label}</p><p className="text-[14px] font-bold">{stat.val}</p></div>
                        ))}
                     </div>
                     <div className="bg-white border border-line rounded-xl p-3 h-[120px] flex items-end gap-1">
                        {[30, 40, 35, 50, 45, 60, 55, 70, 65, 80, 75, 90, 85, 95].map((h, i) => (
                          <div key={i} className="flex-1 bg-blue-400/20 rounded-t-sm" style={{ height: `${h}%` }}></div>
                        ))}
                     </div>
                  </div>
               </div>
            </div>
          </div>

          {/* Other Products Grid */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
             {[
               { name: "Branded SMS Pakistan", desc: "Programmable SMS", icon: MessageSquare, bg: "bg-cyan-100", color: "text-cyan-600" },
               { name: "Smart AI Lead System", desc: "AI lead management", icon: Target, bg: "bg-indigo-100", color: "text-indigo-600" },
               { name: "Order Delivery Management", desc: "Ecommerce delivery", icon: ShoppingCart, bg: "bg-blue-100", color: "text-blue-600" },
             ].map((item, i) => (
               <div key={i} className="bg-white border border-line rounded-2xl p-5 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                 <div>
                   <div className={`w-10 h-10 rounded-xl ${item.bg} ${item.color} flex items-center justify-center mb-4`}><item.icon size={20} /></div>
                   <p className="text-[10px] font-bold text-slate-text uppercase tracking-wider mb-1">{item.desc}</p>
                   <h4 className="text-[15px] font-bold text-ink mb-2">{item.name}</h4>
                 </div>
                 <Link to="#" className="text-[12px] font-semibold text-blue-brand hover:underline mt-4 flex items-center gap-1">Read more <ArrowRight size={12} /></Link>
               </div>
             ))}
             <div className="bg-[#e6f0fa] border border-blue-brand/20 rounded-2xl p-5 flex flex-col justify-center items-start">
                <div className="w-10 h-10 rounded-xl bg-white text-blue-brand flex items-center justify-center mb-4"><Code size={20} /></div>
                <h4 className="text-[15px] font-bold text-ink mb-1">WordPress plugins</h4>
                <p className="text-[12px] text-slate-text">Branded SMS and Robo IVR for WooCommerce.</p>
             </div>
          </div>
        </div>
      </section>

      {/* 7. SHOPIFY APPS GRID */}
      <section className="py-20 bg-[#f8fafc] border-t border-line">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-blue-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Shopify Apps</span></div>
              <h2 className="text-4xl md:text-5xl font-semibold text-ink leading-[1.1] mb-4">25+ apps on the <br/><span className="text-blue-brand">Shopify App Store</span></h2>
            </div>
            <p className="text-[15px] text-slate-text max-w-sm">Tools for order verification, messaging, shipment updates, risk checks, and store operations.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-blue-brand rounded-xl p-4 text-white"><p className="text-2xl font-bold mb-1">4.9★</p><p className="text-[11px] opacity-80">Average rating</p></div>
            <div className="bg-[#e6f0fa] border border-blue-brand/20 rounded-xl p-4"><p className="text-2xl font-bold text-ink mb-1">486+</p><p className="text-[11px] text-slate-text">Merchant reviews</p></div>
            <div className="bg-[#e6f0fa] border border-blue-brand/20 rounded-xl p-4"><p className="text-2xl font-bold text-ink mb-1">25+</p><p className="text-[11px] text-slate-text">Apps published</p></div>
            <div className="bg-[#e6f0fa] border border-blue-brand/20 rounded-xl p-4"><p className="text-2xl font-bold text-ink mb-1">4</p><p className="text-[11px] text-slate-text">With the Built for Shopify badge</p></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: "Wixerp Inbox", desc: "Order updates on the official WhatsApp API", icon: MessageSquare },
              { name: "Cloud Call", desc: "Customer and orders on every call", icon: Globe },
              { name: "Wixerp Order Confirmation", desc: "Verify orders, cut fake COD", icon: CheckCircle },
              { name: "Wixerp Order Feedback", desc: "Feedback after every order", icon: MessageSquare },
            ].map((app, i) => (
              <div key={i} className="bg-white border border-line rounded-2xl p-4 flex flex-col justify-between hover:shadow-md transition-shadow">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-mist flex items-center justify-center mb-3 text-slate-text"><app.icon size={18} /></div>
                  <h4 className="text-[12px] font-bold text-ink mb-1 leading-tight">{app.name}</h4>
                  <p className="text-[10px] text-slate-text leading-snug">{app.desc}</p>
                </div>
                <div className="flex items-center gap-1 mt-3">
                  <Star size={10} className="text-yellow-500 fill-yellow-500" />
                  <span className="text-[10px] font-semibold text-ink">5.0</span>
                  <span className="bg-green-50 text-green-700 text-[8px] px-1 rounded ml-1">Built for Shopify</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CLIENTS (Brands that work with H3) */}
      <section className="py-20 bg-[#f8fafc] border-t border-line">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-blue-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Clients</span></div>
              <h2 className="text-4xl md:text-5xl font-semibold text-ink leading-[1.1] mb-4">Businesses working <br/><span className="text-blue-brand">with H3</span></h2>
            </div>
            <p className="text-[15px] text-slate-text max-w-sm">We work with teams in retail, fashion, beauty, home goods, and manufacturing—from growing shops to global brands.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {[
              "LAAM", "ALDO", "WALKEAZE", "SHAHZEB SAEED", "Shomi", "Zubaida's", "ZENVY",
              "SNAPLET", "RONIN", "K-Linen", "EarthlySoul", "Sana Safinaz", "NASARAT MISBAH", "LEDVANCE",
              "Liquido", "TOTAL", "ChaseUp", "habitt", "SHEFA", "CRAFTSMAN", "Infantino",
              "MOHSIN FEED", "Amber", "Nexton", "PAK FAN", "RANOVATIVE", "YoungLand", "Anwar & Sons"
            ].map((brand, i) => (
              <div key={i} className="bg-white border border-line rounded-xl p-4 flex items-center justify-center h-20 shadow-sm hover:shadow-md transition-shadow">
                <span className="text-[13px] font-bold text-ink text-center uppercase tracking-wider">{brand}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. EVENTS (Meet us at tech events worldwide) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-blue-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Events</span></div>
              <h2 className="text-4xl md:text-5xl font-semibold text-ink leading-[1.1] mb-4">Meet our team at <span className="text-blue-brand">global tech events</span></h2>
            </div>
            <p className="text-[15px] text-slate-text max-w-sm">We make time each year to connect face-to-face with businesses, founders, and industry leaders.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "GITEX Europe 2025", location: "Berlin, Germany", image: eventTeamImage },
              { title: "London Tech Week 2026", location: "London, United Kingdom", image: eventTeamImage },
              { title: "LEAP 2026", location: "Riyadh, Saudi Arabia", image: team3Image },
              { title: "Tech Week Singapore 2025", location: "Marina Bay Sands, Singapore", image: team4Image },
              { title: "ITCN Asia 2023", location: "Karachi, Pakistan", image: team5Image },
              { title: "Young Entrepreneur Fest 2026", location: "Expo Centre Lahore, Pakistan", image: team6Image },
            ].map((event, i) => (
              <div key={i} className="relative rounded-2xl overflow-hidden group cursor-pointer border border-line shadow-sm">
                <img src={event.image} alt={event.title} className="aspect-[4/3] w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                  <h3 className="text-xl font-bold text-white mb-1">{event.title}</h3>
                  <p className="text-[13px] text-gray-300 flex items-center gap-1"><MapPin size={12} /> {event.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. HOW WE WORK (Process) */}
      <section className="py-20 bg-[#f8fafc] border-y border-line">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-blue-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">How we work</span></div>
              <h2 className="text-4xl md:text-5xl font-semibold text-ink leading-[1.1] mb-4">From the first discussion <br/><span className="text-blue-brand">through ongoing support</span></h2>
            </div>
            <p className="text-[15px] text-slate-text max-w-sm">A defined plan, agreed pricing, and frequent demos keep progress visible at every stage.</p>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8">
             <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-[2px] bg-line z-0"></div>
             {[
               { num: "1", title: "Understand", desc: "Discuss your needs and agree on the plan and price.", icon: Search },
               { num: "2", title: "Design", desc: "Review and approve the experience before development.", icon: PenTool },
               { num: "3", title: "Develop", desc: "Make steady progress through short, reviewed stages.", icon: Code },
               { num: "4", title: "Launch and improve", desc: "Go live with onboarding and ongoing assistance.", icon: TrendingUp },
             ].map((step, i) => (
               <div key={i} className="relative z-10 flex flex-col items-center text-center bg-white md:bg-transparent p-4 rounded-xl md:p-0">
                 <div className="w-16 h-16 rounded-full bg-[#0056b3] border-4 border-white shadow-lg flex items-center justify-center mb-4 relative">
                   <step.icon size={24} className="text-white" />
                   <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-black text-white flex items-center justify-center text-[11px] font-bold border-2 border-white">{step.num}</div>
                 </div>
                 <h4 className="text-[16px] font-bold text-ink mb-2">{step.title}</h4>
                 <p className="text-[12px] text-slate-text max-w-[180px] mx-auto">{step.desc}</p>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* 12. OUR TEAM */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-blue-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Our Team</span></div>
            <h2 className="text-4xl md:text-5xl font-semibold text-ink leading-[1.1] mb-6">People who care <br/><span className="text-blue-brand">about the outcome</span></h2>
            <p className="text-[16px] text-slate-text leading-relaxed mb-8 max-w-lg">Our developers, designers, marketers, and support teams in Karachi and Lahore work with clients across regions and time zones.</p>
            
            <div className="bg-[#eaf6fc] rounded-2xl p-6 flex flex-col sm:flex-row gap-6 items-start border border-blue-brand/10">
               <div className="w-24 h-28 shrink-0 bg-white rounded-xl overflow-hidden border border-line">
                  <img src={ceoImage} alt="Nehal Yasir" className="w-full h-full object-cover object-top" />
               </div>
               <div>
                  <Quote size={20} className="text-blue-brand/40 mb-2" />
                  <p className="text-[14px] text-ink font-medium leading-relaxed mb-3">"Whether you are starting a project, joining our team or working with us, you will find people who keep their word and stay long after launch."</p>
                  <p className="text-[13px] font-bold text-ink">Nehal Yasir</p>
                  <p className="text-[11px] text-slate-text">Chief Executive Officer</p>
               </div>
            </div>
          </div>
          
          <div className="relative">
             <div className="rounded-2xl overflow-hidden border border-line shadow-lg">
               <img src={peopleTeamImage} alt="H3 team celebrating a certified team leader" className="w-full aspect-[4/3] object-cover" />
             </div>
             <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm border border-line rounded-full px-4 py-2 flex items-center gap-2 shadow-md">
                <Users size={14} className="text-blue-brand" />
                <span className="text-[11px] font-semibold text-ink">Team certificates at wixerp Connect 2025, Karachi</span>
             </div>
          </div>
        </div>
      </section>

      {/* 14. CONTACT SECTION */}
      <section className="py-20 bg-blue-brand text-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-white/50"></div><span className="text-[12px] font-bold tracking-widest text-white/80 uppercase">Contact</span></div>
            <h2 className="text-4xl md:text-6xl font-semibold leading-[1.1] mb-6">Let’s make your <br/>next idea happen</h2>
            <p className="text-[16px] text-white/80 leading-relaxed mb-8 max-w-md">Tell us what you’re working toward. We’ll respond with helpful next steps and an opportunity to talk it through.</p>
            <div className="flex flex-wrap gap-4">
               <Link to="/contact" className="bg-white text-blue-brand px-6 py-3 rounded-full font-bold hover:bg-gray-50 transition-colors">Talk with our team</Link>
               <Link to="#" className="bg-transparent border border-white/50 text-white px-6 py-3 rounded-full font-bold hover:bg-white/10 transition-colors">wixerp.com</Link>
            </div>
          </div>

          <div className="space-y-4">
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white rounded-2xl p-6 text-ink flex items-center gap-4 shadow-lg">
                <div className="w-12 h-12 rounded-xl bg-blue-light flex items-center justify-center"><Mail size={24} className="text-blue-brand" /></div>
                <div>
                  <p className="text-[11px] font-bold text-slate-text uppercase tracking-wider mb-1">Email</p>
                  <p className="text-xl font-bold">info@wixerp.com</p>
                </div>
                </div>
                <div className="bg-white rounded-2xl p-6 text-ink flex items-center gap-4 shadow-lg">
                 <div className="w-12 h-12 rounded-xl bg-blue-light flex items-center justify-center"><Phone size={24} className="text-blue-brand" /></div>
                 <div>
                   <p className="text-[11px] font-bold text-slate-text uppercase tracking-wider mb-1">Phone</p>
                   <a href="tel:+923160217033" className="text-xl font-bold whitespace-nowrap hover:text-blue-brand">+923160217033</a>
                 </div>
               </div>
             </div>

            
          </div>
        </div>
      </section>
    </>
  );
}