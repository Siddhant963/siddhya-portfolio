export default function Hero() {
  return (
    <section id="home" className="relative pt-40 pb-24 overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 tech-grid -z-10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,102,255,.10)_0%,transparent_80%)] -z-10" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full h-full hero-glow -z-10" />

      <div className="max-w-site mx-auto px-gutter grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Copy */}
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-electric-blue/10 border border-electric-blue/20">
            <span className="flex h-2 w-2 rounded-full bg-electric-blue animate-pulse" />
            <span className="text-xs font-bold tracking-widest text-electric-blue uppercase font-inter">
              Enterprise IT Partner
            </span>
          </div>

          <h1 className="font-sora text-5xl md:text-[64px] font-bold text-white leading-[1.1] tracking-tight">
            Complete IT Solutions&nbsp;&mdash;<br />
            From <span className="text-electric-blue">Idea to Launch.</span>
          </h1>

          <p className="text-lg text-on-surface-variant max-w-xl leading-relaxed font-inter">
            We provide global IT staffing, business process automation, and custom software development
            for startups and enterprises across the USA, UK, Europe, the Middle East, and India.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="px-8 py-4 bg-electric-blue text-white rounded-xl font-bold hover:shadow-[0_0_30px_-5px_rgba(0,102,255,.5)] active:scale-95 transition-all"
            >
              Start a Project
            </a>
            <a
              href="#work"
              className="px-8 py-4 border border-electric-blue text-electric-blue rounded-xl font-bold hover:bg-electric-blue/5 active:scale-95 transition-all"
            >
              View Our Work
            </a>
          </div>
        </div>

        {/* Visual */}
        <div className="relative">
          <div className="glass-card rounded-2xl overflow-hidden shadow-2xl p-4 rotate-1 lg:rotate-2">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAuKuq0hueXQuVqzj2Is8Qf1yc5LXY5Xa1wxeMp-ZmRgEuNEuF0QG1wudpMnE2gmAtLpripKK_fcFBXNC4AJ6Q6pipzDUHxvwVeDwLgYvdj9sp8CI5dBfFhYQ3-pfBWd7W09LgqJ6UA3dgNMcshzA5ESKgJnmFYK14uAxsIprP-TbFCWXlDgDQwURx9o7CtEzWDO7NbcYu8i4fuVywAMXN3VA-fqsZHUI4ZL_jXik7PLG3qMdKb1rNx"
              alt="Enterprise dashboard"
              className="w-full rounded-lg"
            />
          </div>
          {/* Floating badge */}
          <div className="absolute -bottom-6 -left-6 glass-card p-5 rounded-2xl hidden md:flex items-center gap-4">
            <div className="p-3 bg-accent-teal/20 rounded-lg">
              <span className="material-symbols-outlined text-accent-teal">speed</span>
            </div>
            <div>
              <div className="font-sora text-2xl font-bold text-white">99.9%</div>
              <div className="text-sm text-on-surface-variant font-inter">Uptime Guaranteed</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
