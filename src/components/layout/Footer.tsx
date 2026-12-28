
import { Link } from 'react-router-dom';
import logo from '../../assets/logo.jpg';
import linkedinIcon from '../../assets/Linkind.png';
import whatsappIcon from '../../assets/whatsappicon.jpg';
import instagramIcon from '../../assets/instagram.jpg';
import facebookIcon from '../../assets/facebook.jpg';

export default function Footer() {
  const socialIcons = [
    { name: 'LinkedIn', image: linkedinIcon },
    { name: 'WhatsApp', image: whatsappIcon },
    { name: 'Instagram', image: instagramIcon },
    { name: 'Facebook', image: facebookIcon },
  ];

  return (
    <footer className="bg-[#f8fafc] border-t border-line px-4 pt-16 pb-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          
          {/* Brand Col */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center mb-6">
              <img src={logo} alt="Wixerp Logo" className="h-12 w-auto object-contain" />
            </Link>
            <p className="text-sm text-slate-text leading-relaxed mb-6">
              We build and support websites, Shopify stores, mobile apps, and business software—helping teams simplify daily work, reach more customers, and grow with confidence.
            </p>
            <div className="text-sm text-slate-text space-y-1">
              <p><a href="tel:+923160217033" className="hover:text-brand">+923160217033</a></p>
            </div>
            <div className="flex items-center gap-4 my-4" role="group" aria-label="Social media">
              {socialIcons.map((icon) => (
                <img
                  key={icon.name}
                  src={icon.image}
                  alt={icon.name}
                  width="32"
                  height="32"
                  className="w-[32px] h-[32px] object-contain transition-transform hover:scale-110"
                />
              ))}
            </div>
            <p className="text-sm font-semibold text-ink mb-6">info@wixerp.com</p>
          </div>

          {/* Links Col 1 */}
          <div>
            <h4 className="font-bold text-ink mb-4 text-sm">Services</h4>
            <ul className="space-y-2 text-sm text-slate-text">
              {[
                { label: 'Custom Website Design', to: '/custom-website-design' },
                { label: 'Ecommerce Development', to: '/ecommerce-development' },
                { label: 'Shopify.app', to: '/shopify' },
                { label: 'Web App Development', to: '/web-app-development' },
                { label: 'Mobile App Development', to: '/mobile-app-development' },
                { label: 'UI/UX & Branding', to: '/custom-website-design' },
                { label: 'ERP Solutions', to: '/erp-solutions' },
                { label: 'Website Optimization', to: '/services' },
                { label: 'Digital Marketing', to: '/contact-us' },
              ].map((link) => (
                <li key={link.label}><Link to={link.to} className="hover:text-brand">{link.label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Links Col 2
          <div>
            <h4 className="font-bold text-ink mb-4 text-sm">Shopify</h4>
            <ul className="space-y-2 text-sm text-slate-text">
              {['Store Setup (30% off)', 'Store Development', 'Store Maintenance', 'Store Migration', 'Store Revamp', 'Theme Development', 'Custom App Development', 'App Development', 'Our Shopify apps', 'Become an affiliate'].map((link, i) => (
                <li key={i}><Link to="#" className="hover:text-brand">{link}</Link></li>
              ))}
            </ul>
          </div> */}

          {/* Links Col 3 */}
          <div>
            <h4 className="font-bold text-ink mb-4 text-sm">Company</h4>
            <ul className="space-y-2 text-sm text-slate-text">
              {[
                { label: 'About us', to: '/about-us' },
                { label: 'Company profile', to: '/company-profile' },
                { label: 'Careers', to: '/careers' },
                { label: 'Blog', to: '/blogs' },
                { label: 'Contact', to: '/contact-us' },
                { label: 'Privacy policy', to: '/privacy-policy' },
              ].map((link) => (
                <li key={link.label}><Link to={link.to} className="hover:text-brand">{link.label}</Link></li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-line pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-text">
          <p>© 2026 Wixerp. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 md:justify-end">
            <Link to="/privacy-policy" className="hover:text-brand">Privacy policy</Link>
            <Link to="#" className="hover:text-brand">Cookies</Link>
            <Link to="/terms-and-conditions" className="hover:text-brand">Terms &amp; Conditions</Link>
            
          </div>
        </div>
      </div>
    </footer>
  );
}