import { ArrowRight, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CTA() {
  return (
    <section className="py-12 md:py-16 px-4 md:px-8 bg-white">
      <div className="max-w-7xl mx-auto rounded-3xl overflow-hidden shadow-xl grid grid-cols-1 md:grid-cols-2">
        
        {/* Left Side: Green */}
        <div className="bg-brand p-8 md:p-10 flex flex-col justify-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to build something that lasts?
          </h2>
          <p className="text-white/90 text-lg leading-relaxed mb-6">
            Tell us about your project, and we’ll come back with a clear plan, a timeline, and a free quote. No pressure.
          </p>
          <Link to="/contact-us" className="bg-white text-brand px-6 py-3 rounded-full font-semibold flex items-center gap-2 w-fit hover:bg-gray-50 transition-colors">
            Get a free consultation <ArrowRight size={18} />
          </Link>
        </div>

        {/* Right Side: Blue */}
        <div className="bg-blue-brand p-8 md:p-10 flex flex-col justify-center">
          <h3 className="text-2xl font-bold text-white mb-4">Prefer to talk first?</h3>
          <p className="text-white/90 text-[15px] leading-relaxed mb-6">
            Drop us an email or give us a call. We’re happy to answer your questions and see if we’re a good fit.
          </p>
          <div className="flex flex-col gap-3">
            <a href="mailto:info@wixerp.com" className="bg-white/20 backdrop-blur-sm border border-white/30 text-white px-6 py-3 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-white/30 transition-colors">
              <Mail size={16} /> info@wixerp.com
            </a>
            <a href="tel:+923160217033" className="bg-white/20 backdrop-blur-sm border border-white/30 text-white px-6 py-3 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-white/30 transition-colors">
              <Phone size={16} /> PK 923160217033
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}