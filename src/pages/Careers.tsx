import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, CheckCircle, GraduationCap, Briefcase, Crown, BookOpen, 
  TrendingUp, Zap, User, Users, Target, MapPin, Phone,
  Code, PenTool, Headphones
} from 'lucide-react';
import { useState } from 'react';
import CaptchaForm from '../components/forms/CaptchaForm';
import teamCareer1 from '../assets/Teamcareer1.webp';
import teamCareer2 from '../assets/Teamcareer2.webp';
import teamCareer3 from '../assets/Teamcareer3.webp';
import teamCareer4 from '../assets/Teamcareer4.webp';
import teamCareer5 from '../assets/Teamcareer5.webp';

export default function Careers() {
  const [activeTeam, setActiveTeam] = useState('All');

  const teams = [
    { name: "Development team", desc: "Build with web, Shopify, Laravel, React, Flutter, and AI technologies.", icon: Code, location: "Karachi" },
    { name: "Design team", desc: "Shape user experiences, visual identities, and creative work.", icon: PenTool, location: "Karachi " },
    { name: "Support team", desc: "Assist our clients and product users with technical and customer care.", icon: Headphones, location: "Karachi" },
  ];

  const filters = ['All', 'Development', 'Design', 'Support'];

  const filteredTeams = activeTeam === 'All' 
    ? teams 
    : teams.filter(t => t.name.includes(activeTeam));

  return (
    <>
      <Helmet>
        <title>Careers at Wixerp</title>
      </Helmet>

      {/* 1. HERO SECTION */}
      <section className="relative bg-[#f8fafc] py-16 md:py-24 border-b border-line overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.3]" style={{ backgroundImage: `linear-gradient(to right, #e4eaf1 1px, transparent 1px), linear-gradient(to bottom, #e4eaf1 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white border border-line px-4 py-1.5 rounded-full mb-6 shadow-sm">
            <span className="text-[12px] font-semibold text-ink">Build your career with Wixerp</span>
          </div>
          <h1 className="text-3xl md:text-6xl font-semibold text-ink leading-[1.1] mb-6 tracking-tight">
            Find your next step <br/> <span className="text-blue-brand">with our team</span>
          </h1>
          <p className="text-[16px] md:text-[18px] text-slate-text leading-relaxed max-w-2xl mx-auto mb-8">
            Work with a team creating digital projects for clients around the world, along with our own products and Shopify apps.
          </p>
          <div className="flex justify-center gap-3 mb-12">
            <a href="#apply" className="bg-blue-brand text-white px-6 py-3 rounded-full font-semibold flex items-center gap-2 hover:bg-blue-hover transition-colors">
              Apply now <ArrowRight size={16} />
            </a>
            <Link to="/about-us" className="bg-white border border-line text-ink px-6 py-3 rounded-full font-semibold hover:bg-mist transition-colors">
              Meet the team
            </Link>
          </div>

          {/* Team Photo Gallery */}
          <div className="flex justify-center gap-4 overflow-hidden">
            {[teamCareer1, teamCareer2, teamCareer3, teamCareer4, teamCareer5].map((image, i) => (
              <div key={image} className={`w-32 h-40 md:w-48 md:h-56 rounded-2xl bg-slate-200 border border-line overflow-hidden ${i === 2 ? 'scale-110 shadow-lg z-10' : 'opacity-70 mt-4'}`}>
                <img src={image} alt={`Wixerp team ${i + 1}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. FIND YOUR PLACE */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4"><div className="w-6 h-[2px] bg-blue-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Start here</span></div>
            <h2 className="text-3xl md:text-4xl font-semibold text-ink">Find a role that fits you</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Students and new graduates", tag: "Early Career", desc: "Learn through real assignments with guidance from experienced teammates.", icon: GraduationCap, link: "#internships" },
              { title: "Experienced professionals", tag: "Experienced", desc: "Apply your expertise to client work and products used by businesses worldwide.", icon: Briefcase, link: "#open-roles" },
              { title: "Team leads and managers", tag: "Leadership", desc: "Guide people, deliver projects, and help shape how we build and grow our products.", icon: Crown, link: "#open-roles" },
            ].map((item, i) => (
              <div key={i} className="bg-white border border-line rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-blue-light flex items-center justify-center mb-4"><item.icon size={20} className="text-blue-brand" /></div>
                  <p className="text-[10px] font-bold text-blue-brand uppercase tracking-wider mb-2">{item.tag}</p>
                  <h3 className="text-[18px] font-bold text-ink mb-2">{item.title}</h3>
                  <p className="text-[13px] text-slate-text leading-relaxed mb-6">{item.desc}</p>
                </div>
                <a href={item.link} className="text-[13px] font-semibold text-blue-brand flex items-center gap-1 hover:underline">Explore opportunities <ArrowRight size={14} /></a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. H3 ACADEMY */}
      <section className="py-20 bg-[#f8fafc] border-y border-line">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="bg-white border border-line rounded-3xl p-8 md:p-12 shadow-sm grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-blue-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Wixerp Academy</span></div>
              <h2 className="text-3xl md:text-4xl font-bold text-ink leading-tight mb-4">Keep learning <br/> as you work</h2>
              <p className="text-[15px] text-slate-text leading-relaxed mb-6">Our learning portal is part of the Wixerp HR system and available from day one. It gives everyone a clear way to keep developing skills as part of their role.</p>
              <Link to="#" className="border border-line text-ink px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-mist transition-colors inline-flex items-center gap-2">Explore internships <ArrowRight size={14} /></Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: "Resources for every team", desc: "Access learning materials for roles across engineering, sales, and support.", icon: BookOpen },
                { title: "See your progress", desc: "Follow completed learning and upcoming goals from the HR portal.", icon: TrendingUp },
                { title: "A guided start", desc: "New team members and interns can follow a structured introduction.", icon: Zap },
                { title: "Build new strengths", desc: "Develop your skills with current tools and technologies, including AI.", icon: User },
              ].map((item, i) => (
                <div key={i} className="bg-[#f8fafc] border border-line rounded-xl p-5 shadow-sm">
                  <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center mb-3"><item.icon size={16} className="text-blue-brand" /></div>
                  <h4 className="text-[14px] font-bold text-ink mb-1">{item.title}</h4>
                  <p className="text-[12px] text-slate-text leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. INTERNSHIPS */}
      <section id="internships" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="bg-white border border-line rounded-3xl p-8 md:p-12 shadow-sm grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-blue-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Internships</span></div>
              <h2 className="text-3xl md:text-4xl font-bold text-ink leading-tight mb-4">Get started with a Wixerp internship</h2>
              <p className="text-[15px] text-slate-text leading-relaxed mb-6">Our internships give students and recent graduates hands-on experience. You’ll join a team, contribute to active projects with a mentor, and use Wixerp Academy to support your learning.</p>
              <div className="flex gap-3">
                <a href="#apply" className="bg-blue-brand text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-hover transition-colors flex items-center gap-2">Submit an internship application <ArrowRight size={14} /></a>
                <Link to="/about-us" className="border border-line text-ink px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-mist transition-colors">Life at Wixerp</Link>
              </div>
            </div>
            <div className="space-y-3">
              {[
                { title: "Who we welcome", desc: "Students nearing graduation and recent graduates.", icon: GraduationCap },
                { title: "Teams to learn with", desc: "Engineering, design, quality, support, marketing, and sales.", icon: Users },
                { title: "Support from a mentor", desc: "Learn from an experienced teammate who guides and reviews your work.", icon: User },
                { title: "Learning resources", desc: "Follow courses and a structured development path in our portal.", icon: BookOpen },
              ].map((item, i) => (
                <div key={i} className="bg-[#f8fafc] border border-line rounded-xl p-4 flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shrink-0"><item.icon size={16} className="text-blue-brand" /></div>
                  <div><h4 className="text-[14px] font-bold text-ink">{item.title}</h4><p className="text-[12px] text-slate-text">{item.desc}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. HIRING PROCESS */}
      <section className="py-20 bg-[#f8fafc] border-y border-line">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-4"><div className="w-6 h-[2px] bg-blue-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Hiring process</span></div>
          <h2 className="text-3xl md:text-4xl font-semibold text-ink mb-12">What to expect when you apply</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { num: "01", title: "Send your details", desc: "Use the form below to share your information and CV, or email hr@wixerp.com.", icon: Target },
              { num: "02", title: "Meet HR", desc: "Talk with our HR team about your background, the position, and what you’re looking for.", icon: Phone },
              { num: "03", title: "Show your skills", desc: "Meet the team lead and, for some positions, complete a short practical exercise.", icon: CheckCircle },
              { num: "04", title: "Join the team", desc: "If it’s a match, we’ll discuss your offer and help you get started.", icon: Zap },
            ].map((item, i) => (
              <div key={i} className="bg-white border border-line rounded-2xl p-6 shadow-sm text-left relative overflow-hidden">
                <div className="absolute top-2 right-4 text-5xl font-bold text-slate-100 z-0">{item.num}</div>
                <div className="relative z-10">
                  <div className="w-8 h-8 rounded-lg bg-blue-light flex items-center justify-center mb-4"><item.icon size={16} className="text-blue-brand" /></div>
                  <h4 className="text-[16px] font-bold text-ink mb-2">{item.title}</h4>
                  <p className="text-[13px] text-slate-text leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. OPEN ROLES */}
      <section id="open-roles" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-blue-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Open roles</span></div>
            <h2 className="text-3xl md:text-4xl font-semibold text-ink mb-2">Explore our teams</h2>
            <p className="text-[15px] text-slate-text">There may not be a listed opening right now. Choose an area that interests you and send us your details.</p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2 mb-8">
            {filters.map((filter, i) => (
              <button 
                key={i} 
                onClick={() => setActiveTeam(filter)}
                className={`px-4 py-1.5 rounded-full text-[12px] font-medium border transition-colors ${
                  activeTeam === filter 
                    ? 'bg-blue-brand text-white border-blue-brand' 
                    : 'bg-white text-slate-text border-line hover:bg-mist'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Team Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTeams.map((team, i) => (
              <div key={i} className="bg-white border border-line rounded-2xl p-5 flex items-center justify-between shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-light flex items-center justify-center shrink-0"><team.icon size={18} className="text-blue-brand" /></div>
                  <div>
                    <h4 className="text-[15px] font-bold text-ink mb-1">{team.name}</h4>
                    <p className="text-[12px] text-slate-text">{team.desc}</p>
                    <p className="text-[10px] text-slate-text mt-1 flex items-center gap-1"><MapPin size={10}/> {team.location} · On-site</p>
                  </div>
                </div>
                <a href="#apply" className="bg-white border border-line text-ink px-4 py-1.5 rounded-full text-[12px] font-semibold hover:bg-mist transition-colors whitespace-nowrap">Apply</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. APPLY NOW FORM */}
      <section id="apply" className="py-20 bg-[#f8fafc] border-t border-line">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <div className="flex items-center gap-3 mb-4"><div className="w-8 h-[2px] bg-blue-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Apply now</span></div>
            <h2 className="text-4xl md:text-5xl font-semibold text-ink leading-tight mb-6">No matching opening? <br/>We’d still like to hear from you</h2>
            <ul className="space-y-3">
              {[
                "Our HR team reviews each application personally.",
                "We’ll reach out if a suitable opportunity becomes available.",
                "Students and recent graduates are encouraged to apply.",
                "You can also email your CV to hr@wixerp.com."
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-[14px] text-slate-text"><CheckCircle size={16} className="text-blue-brand shrink-0" /> {item}</li>
              ))}
            </ul>
          </div>
          <div className="bg-white rounded-2xl border border-line p-6 md:p-8 shadow-sm">
            <CaptchaForm
              className="space-y-4"
              renderSubmit={(isVerifying) => (
                <div className="flex items-center justify-between pt-2">
                  <p className="text-[10px] text-slate-text">We use your information for recruitment. Read our <Link to="/privacy-policy" className="underline">privacy notice</Link>.</p>
                  <button type="submit" disabled={isVerifying} className="bg-blue-brand text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-hover transition-colors disabled:opacity-60">Submit application</button>
                </div>
              )}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><label className="text-[12px] font-semibold text-ink block mb-1">Full name</label><input type="text" placeholder="Your name" required minLength={2} maxLength={100} className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-brand" /></div>
                <div><label className="text-[12px] font-semibold text-ink block mb-1">Email</label><input type="email" placeholder="you@email.com" required className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-brand" /></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><label className="text-[12px] font-semibold text-ink block mb-1">Phone or WhatsApp</label><input type="tel" placeholder="+92 300 1234567" pattern="(?=.*[0-9])[+0-9() .-]{7,24}" title="Enter a valid phone number." required className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-brand" /></div>
                <div><label className="text-[12px] font-semibold text-ink block mb-1">City</label><input type="text" placeholder="Karachi" required minLength={2} maxLength={100} className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-brand" /></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><label className="text-[12px] font-semibold text-ink block mb-1">Role you are interested in</label><select required className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-brand bg-white text-slate-text"><option value="">Choose a role</option><option>Development</option><option>Design</option><option>Support</option><option>Internship</option><option>Other</option></select></div>
                <div><label className="text-[12px] font-semibold text-ink block mb-1">Experience</label><select required className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-brand bg-white text-slate-text"><option value="">Choose one</option><option>Internship / Entry-level</option><option>1-3 years</option><option>3-5 years</option><option>5+ years</option></select></div>
              </div>
              <div><label className="text-[12px] font-semibold text-ink block mb-1">LinkedIn, GitHub or portfolio link</label><input type="url" placeholder="https://" className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-brand" /></div>
              <div><label className="text-[12px] font-semibold text-ink block mb-1">CV (PDF or Word, up to 5 MB)</label><div className="border border-line rounded-lg px-3 py-2 flex items-center gap-3 bg-white"><button type="button" className="bg-blue-light text-blue-brand text-[12px] font-semibold px-3 py-1 rounded">Choose File</button><span className="text-[12px] text-slate-text">No file chosen</span></div></div>
              <div><label className="text-[12px] font-semibold text-ink block mb-1">Anything else?</label><textarea rows={3} placeholder="Share anything else you’d like us to know." className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-brand resize-none"></textarea></div>
            </CaptchaForm>
          </div>
        </div>
      </section>

      {/* 8. OUR OFFICES */}
      <section className="py-20 bg-white border-t border-line">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center gap-3 mb-8"><div className="w-8 h-[2px] bg-blue-brand"></div><span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Where we work</span></div>
          <h2 className="text-3xl md:text-4xl font-semibold text-ink mb-10">Where our teams are based</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { city: "Karachi (HQ)", address: "Karachi", flag: "🇵🇰" },
            ].map((office, i) => (
              <div key={i} className="bg-[#f8fafc] border border-line rounded-xl p-5 flex items-center gap-3">
                <span className="text-2xl">{office.flag}</span>
                <div><h4 className="text-[14px] font-bold text-ink">{office.city}</h4><p className="text-[12px] text-slate-text">{office.address}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}