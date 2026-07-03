const pillars = [
  { icon: 'dynamic_feed',  color: 'blue', title: 'Agile Methodology',  desc: 'Bi-weekly sprints and continuous feedback loops ensure your product evolves with the market.' },
  { icon: 'verified_user', color: 'teal', title: 'IP Protection',      desc: 'Strict NDAs and secure infrastructure protect your intellectual property at every stage.' },
  { icon: 'support_agent', color: 'blue', title: '24/7 Support',       desc: 'Dedicated post-launch support teams to ensure your business never stops growing.' },
  { icon: 'stars',         color: 'teal', title: '9.2 NPS Score',      desc: 'Our client satisfaction scores are among the highest in the industry for Indian agencies.' },
  { icon: 'groups_3',      color: 'blue', title: 'Vetted Talent',      desc: 'Access senior developers expert in modern stacks like Java, Flutter, and React.' },
  { icon: 'bolt',          color: 'teal', title: 'Performance',        desc: 'Optimized codebases built for high-concurrency and sub-second load times under real traffic.' },
]

export default function WhyUs() {
  return (
    <section className="py-section bg-surface-navy/50 reveal">
      <div className="max-w-site mx-auto px-gutter">
        <h2 className="font-sora text-5xl font-bold text-white mb-16 text-center">
          Why Businesses Trust Siddhya
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((p) => {
            const isBlue = p.color === 'blue'
            return (
              <div
                key={p.title}
                className={`glass-card p-10 rounded-2xl border-l-4 ${isBlue ? 'border-l-electric-blue' : 'border-l-accent-teal'}`}
              >
                <span className={`material-symbols-outlined text-4xl mb-4 block ${isBlue ? 'text-electric-blue' : 'text-accent-teal'}`}>
                  {p.icon}
                </span>
                <h3 className="font-sora text-2xl font-bold text-white mb-3">{p.title}</h3>
                <p className="text-on-surface-variant font-inter text-sm leading-relaxed">{p.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
