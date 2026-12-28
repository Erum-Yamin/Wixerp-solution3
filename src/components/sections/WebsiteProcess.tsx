import { FileText, Plug, GraduationCap, Settings } from 'lucide-react';

const inclusions = [
  { title: "Clear plan and quote", desc: "Written scope and timeline before work starts.", icon: FileText },
  { title: "Integrations included", desc: "Connected to the systems you already use.", icon: Plug },
  { title: "Handover and training", desc: "Your team learns how to run and update it.", icon: GraduationCap },
  { title: "Support after launch", desc: "Fixes, improvements, and growth, month after month.", icon: Settings },
];

const steps = [
  { num: "01", title: "Discover", desc: "A short call to understand your goals, users, and deadline. You get a written scope and a fixed quote." },
  { num: "02", title: "Design", desc: "Wireframes and visual designs you review and approve before any code is written." },
  { num: "03", title: "Build", desc: "Development in short sprints with regular demos, so you always see progress and there are no surprises." },
  { num: "04", title: "Launch & grow", desc: "Testing, launch, training for your team, then support and improvements every month." },
];

const tools = ["WordPress", "Next.js", "React", "React.js", ".NET", "MySQL", "Laravel", "Node.js", "Tailwind CSS", "PHP", "JavaScript", "TypeScript", "Vue.js", "MongoDB"];

export default function WebsiteProcess() {
  return (
    <div className="bg-[#f8fafc]">
      {/* Inclusions */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="bg-[#eaf6fc] rounded-3xl p-8 md:p-12 border border-blue-brand/20">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-[2px] bg-brand"></div>
              <span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">Every project includes</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold text-ink mb-8">More than code: a working solution</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {inclusions.map((item, i) => (
                <div key={i} className="bg-white rounded-2xl p-5 border border-line shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-blue-light flex items-center justify-center mb-3">
                    <item.icon size={20} className="text-blue-brand" />
                  </div>
                  <h4 className="text-[14px] font-bold text-ink mb-1.5">{item.title}</h4>
                  <p className="text-[12px] text-slate-text leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-[2px] bg-brand"></div>
            <span className="text-[12px] font-bold tracking-widest text-slate-text uppercase">How we work</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-semibold text-ink mb-10">From first call to launch</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {steps.map((step, i) => (
              <div key={i} className="bg-white border border-line rounded-2xl p-6 shadow-sm">
                <span className="text-blue-brand text-[13px] font-bold block mb-3">{step.num}</span>
                <h3 className="text-[16px] font-bold text-ink mb-2">{step.title}</h3>
                <p className="text-[13px] text-slate-text leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
          <div>
            <h4 className="text-[13px] font-bold text-ink mb-3">Tools and technology</h4>
            <div className="flex flex-wrap gap-2">
              {tools.map((tool, i) => (
                <span key={i} className="bg-white border border-line px-4 py-1.5 rounded-full text-[12px] font-medium text-ink shadow-sm">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}