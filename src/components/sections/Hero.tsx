export default function Hero() {
  return (
    <section className="relative bg-white py-12 md:py-16 overflow-hidden border-b border-line">
      <div 
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.3]"
        style={{
          backgroundImage: `linear-gradient(to right, #e4eaf1 1px, transparent 1px), linear-gradient(to bottom, #e4eaf1 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        <div className="max-w-[800px]">
          
          <div className="flex items-center gap-4 mb-6">
            <div className="w-10 h-[2px] bg-brand"></div>
            <span className="text-[13px] font-bold tracking-[0.1em] text-slate-text uppercase">
              Services
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-semibold text-ink leading-[1.1] tracking-tight mb-6">
            We build digital solutions <br className="hidden md:block" />
            that <span className="text-blue-brand">actually move your business forward.</span>
          </h1>

          <p className="text-[17px] md:text-[19px] text-slate-text leading-[1.6] max-w-[650px]">
            From planning and building to connecting your tools and training your team — we handle the whole journey. Not just code, but a complete solution that works long after launch.
          </p>
          
        </div>
      </div>
    </section>
  )
}