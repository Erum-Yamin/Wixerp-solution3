import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import logo from '../../assets/logo.jpg'; // <-- Apna path check kar lena
import { 
  ChevronDown, ArrowRight, Menu, X, Phone, Mail, 
  ShoppingCart, Monitor, Layers, Smartphone, Settings, Users, FileText
} from 'lucide-react';

// --- DROPDOWN DATA ---
const servicesTabs = [
  {
    id: 'development',
    name: 'Development',
    items: [
      { title: "Shopify Development", desc: "Stores, Shopify Plus, apps and migrations", icon: ShoppingCart, link: "/shopify" },
      { title: "Website Solutions", desc: "Modern, fast and SEO-ready websites", icon: Monitor, link: "/custom-website-design" },
      { title: "Web App Development", desc: "SaaS products, portals and dashboards", icon: Layers, link: "/web-app-development" },
      { title: "Mobile App Development", desc: "iOS and Android apps from one codebase", icon: Smartphone, link: "/mobile-app-development" },
      { title: "E-Commerce", desc: "Online stores that sell and scale", icon: ShoppingCart, link: "/ecommerce-development" },
      { title: "ERP Solutions", desc: "Custom ERPs built around how you work", icon: Settings, link: "/erp-solutions" },
    ]
  }
];

const companyData = [
  { title: "About us", desc: "Our story, values and offices", icon: Users, link: "/about-us" },
  { title: "Company profile", desc: "Who we are, what we build and our results", icon: FileText, link: "/company-profile" },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeServiceTab, setActiveServiceTab] = useState('development');

  const currentServiceTab = servicesTabs.find(t => t.id === activeServiceTab) || servicesTabs[0];

  // NavLink style helper for active highlight
  const navLinkStyle = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium py-4 border-b-2 transition-colors ${
      isActive ? 'text-brand border-brand' : 'text-ink border-transparent hover:text-brand'
    }`;

  return (
    <div className="w-full flex flex-col sticky top-0 z-50">
      {/* TOP BAR */}
      <div className="bg-brand text-white text-[11px] md:text-xs py-2 px-4 flex justify-between items-center">
        <p className="hidden md:block">30% off all Shopify services until 31 December. <a href="#" className="underline font-semibold hover:text-white">Claim the offer.</a></p>
        <div className="flex items-center gap-4 ml-auto font-medium">
          <span className="flex items-center gap-1.5 whitespace-nowrap"><Phone size={12} /> +923160217033</span>
          <span className="flex items-center gap-1.5"><Mail size={12} /> info@wixerp.com</span>
        </div>
      </div>

      {/* MAIN NAVBAR */}
      <header className="bg-white border-b border-line py-3 px-4 shadow-sm relative">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          <NavLink to="/" className="flex items-center shrink-0">
            <img src={logo} alt="Wixerp Logo" className="h-10 md:h-12 w-auto object-contain" />
          </NavLink>

          <nav className="hidden lg:flex items-center gap-8">
            {/* HOME LINK */}
            <NavLink to="/" className={navLinkStyle} end>Home</NavLink>

            {/* SERVICES DROPDOWN (Click to open /services, Hover for dropdown) */}
            <div className="relative group" onMouseEnter={() => setActiveDropdown('services')} onMouseLeave={() => setActiveDropdown(null)}>
              <NavLink to="/services" className="flex items-center gap-1 text-sm font-medium text-ink hover:text-brand py-4 border-b-2 border-transparent">
                Services <ChevronDown size={14} className={`transition-transform ${activeDropdown === 'services' ? 'rotate-180' : ''}`} />
              </NavLink>
              {activeDropdown === 'services' && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-[800px] bg-white border border-line rounded-2xl shadow-2xl flex overflow-hidden z-50">
                  <div className="w-[220px] bg-[#f8fafc] border-r border-line py-4 flex flex-col shrink-0">
                    {servicesTabs.map((tab) => (
                      <button key={tab.id} onMouseEnter={() => setActiveServiceTab(tab.id)} className={`text-left px-5 py-3.5 text-[13px] font-medium flex items-center justify-between transition-colors ${activeServiceTab === tab.id ? 'bg-white text-brand border-r-2 border-brand' : 'text-slate-text hover:bg-white/60'}`}>
                        {tab.name}
                        {activeServiceTab === tab.id && <ArrowRight size={14} />}
                      </button>
                    ))}
                  </div>
                  <div className="flex-1 p-5 grid grid-cols-3 gap-x-4 gap-y-6">
                    {currentServiceTab.items.map((item, i) => (
                      <Link key={i} to={item.link} className="group/item flex flex-col justify-start p-2 hover:bg-mist rounded-lg transition-colors bg-white">
                        <div className="w-9 h-9 rounded-lg bg-brand-light flex items-center justify-center shrink-0 mb-3"><item.icon size={18} className="text-brand" /></div>
                        <div><h4 className="text-[13px] font-bold text-ink group-hover/item:text-brand mb-1">{item.title}</h4><p className="text-[12px] text-slate-text leading-snug">{item.desc}</p></div>
                      </Link>
                    ))}
                    <div className="col-span-3 border-t border-line pt-4 mt-1"><Link to="/services" className="text-[13px] font-bold text-brand flex items-center gap-2 hover:underline">All services <ArrowRight size={14} /></Link></div>
                  </div>
                </div>
              )}
            </div>

            {/* Company Dropdown */}
            <div className="relative group" onMouseEnter={() => setActiveDropdown('company')} onMouseLeave={() => setActiveDropdown(null)}>
              <button className="flex items-center gap-1 text-sm font-medium text-ink hover:text-brand py-4 border-b-2 border-transparent">Company <ChevronDown size={14} className={`transition-transform ${activeDropdown === 'company' ? 'rotate-180' : ''}`} /></button>
              {activeDropdown === 'company' && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-[380px] bg-white border border-line rounded-xl shadow-xl p-4 flex flex-col gap-1">
                  {companyData.map((item, i) => (
                    <Link key={i} to={item.link} className="group/item flex gap-3 p-3 hover:bg-mist rounded-lg transition-colors">
                      <div className="w-8 h-8 rounded-lg bg-brand-light flex items-center justify-center shrink-0"><item.icon size={16} className="text-brand" /></div>
                      <div><h4 className="text-sm font-semibold text-ink group-hover/item:text-brand">{item.title}</h4><p className="text-xs text-slate-text mt-0.5 leading-snug">{item.desc}</p></div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <NavLink to="/blogs" className={navLinkStyle}>Blogs</NavLink>
            <NavLink to="/portfolio" className={navLinkStyle}>Portfolio</NavLink>
            <NavLink to="/careers" className={navLinkStyle}>Careers</NavLink>

            {/* CONTACT LINK */}
            <NavLink to="/contact-us" className={navLinkStyle}>Contact</NavLink>
          </nav>

          <div className="hidden lg:block shrink-0">
            <Link to="/contact-us" className="bg-brand text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-brand-hover transition-colors flex items-center gap-2">
              Get a free consultation <ArrowRight size={16} />
            </Link>
          </div>

          <button
            type="button"
            className="lg:hidden text-ink p-2"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {isMobileMenuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="absolute left-0 right-0 top-full z-50 max-h-[calc(100vh-7rem)] overflow-y-auto border-t border-line bg-white shadow-xl lg:hidden"
          >
            <div className="mx-auto max-w-7xl px-4 py-3">
              <NavLink to="/" onClick={() => setIsMobileMenuOpen(false)} className={({ isActive }) => `block border-b border-line py-3 font-medium ${isActive ? 'text-brand' : 'text-ink'}`}>Home</NavLink>
              
              <button
                type="button"
                aria-expanded={activeDropdown === 'services'}
                aria-controls="mobile-services"
                onClick={() => setActiveDropdown(activeDropdown === 'services' ? null : 'services')}
                className="flex w-full items-center justify-between border-b border-line py-3 text-left font-medium text-ink"
              >
                Services <ChevronDown size={16} className={`transition-transform ${activeDropdown === 'services' ? 'rotate-180' : ''}`} />
              </button>
              {activeDropdown === 'services' && (
                <div id="mobile-services" className="space-y-4 py-3">
                  {servicesTabs.map((tab) => (
                    <div key={tab.id}>
                      <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-text">{tab.name}</p>
                      {tab.items.map((item) => (
                        <Link
                          key={item.title}
                          to={item.link}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm text-ink hover:bg-mist"
                        >
                          <item.icon size={16} className="shrink-0 text-brand" />
                          {item.title}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              )}

              <button
                type="button"
                aria-expanded={activeDropdown === 'company'}
                aria-controls="mobile-company"
                onClick={() => setActiveDropdown(activeDropdown === 'company' ? null : 'company')}
                className="flex w-full items-center justify-between border-b border-line py-3 text-left font-medium text-ink"
              >
                Company <ChevronDown size={16} className={`transition-transform ${activeDropdown === 'company' ? 'rotate-180' : ''}`} />
              </button>
              {activeDropdown === 'company' && (
                <div id="mobile-company" className="py-2">
                  {companyData.map((item) => (
                    <Link
                      key={item.title}
                      to={item.link}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm text-ink hover:bg-mist"
                    >
                      <item.icon size={16} className="shrink-0 text-brand" />
                      {item.title}
                    </Link>
                  ))}
                </div>
              )}

              <NavLink to="/blogs" onClick={() => setIsMobileMenuOpen(false)} className={({ isActive }) => `block border-b border-line py-3 font-medium ${isActive ? 'text-brand' : 'text-ink'}`}>
                Blogs
              </NavLink>
              <NavLink to="/portfolio" onClick={() => setIsMobileMenuOpen(false)} className={({ isActive }) => `block border-b border-line py-3 font-medium ${isActive ? 'text-brand' : 'text-ink'}`}>
                Portfolio
              </NavLink>
              <NavLink to="/contact-us" onClick={() => setIsMobileMenuOpen(false)} className={({ isActive }) => `block border-b border-line py-3 font-medium ${isActive ? 'text-brand' : 'text-ink'}`}>
                Contact
              </NavLink>
              <Link
                to="/contact-us"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-4 flex items-center justify-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-hover"
              >
                Get a free consultation <ArrowRight size={16} />
              </Link>
            </div>
          </nav>
        )}
      </header>
    </div>
  );
}