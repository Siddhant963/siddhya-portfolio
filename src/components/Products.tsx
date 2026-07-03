const otherProducts = [
  {
    icon: 'account_balance', color: 'blue', tag: 'Fintech',
    title: 'FinEdge',
    desc: 'A micro-lending platform for rural self-help groups with Aadhaar-linked KYC and UPI integration.',
  },
  {
    icon: 'local_shipping', color: 'teal', tag: 'Logistics',
    title: 'TrackMate',
    desc: 'Real-time fleet and logistics tracking with driver management and route optimization.',
  },
  {
    icon: 'school', color: 'blue', tag: 'EdTech',
    title: 'EduBridge',
    desc: 'Multi-tenant LMS with live classes, assessments, and progress analytics for coaching institutes.',
  },
]

export default function Products() {
  return (
    <section id="products" className="py-section reveal">
      <div className="max-w-site mx-auto px-gutter">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-electric-blue/10 border border-electric-blue/20 mb-6">
            <span className="text-xs font-bold tracking-widest text-electric-blue uppercase font-inter">Our Products</span>
          </div>
          <h2 className="font-sora text-5xl font-bold text-white">Built In-House, Trusted by Many</h2>
        </div>

        {/* Spotlight */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <div className="flex items-center gap-2 text-accent-teal font-bold mb-4 font-inter">
              <span className="material-symbols-outlined">auto_awesome</span>
              <span className="text-xs tracking-widest uppercase">Product Spotlight</span>
            </div>
            <h3 className="font-sora text-5xl font-bold text-white mb-6">SellWhatUMade</h3>
            <p className="text-lg text-on-surface-variant mb-8 font-inter leading-relaxed">
              Empowering artisans and rural women entrepreneurs across India. A specialized
              e-commerce ecosystem connecting traditional craftsmanship with modern global markets.
            </p>
            <ul className="space-y-4 mb-10">
              {['Hyper-local Logistics Integration', 'Intuitive Mobile-First Marketplace', 'Rural Business Onboarding Tools'].map((f) => (
                <li key={f} className="flex items-center gap-3 font-inter">
                  <span className="material-symbols-outlined text-accent-teal" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  {f}
                </li>
              ))}
            </ul>
            <a
              href="https://sellwhatumade.com"
              target="_blank"
              rel="noopener"
              className="inline-block px-8 py-4 bg-accent-teal text-deep-navy rounded-xl font-bold hover:brightness-110 active:scale-95 transition-all"
            >
              Explore the Platform
            </a>
          </div>
          <div className="glass-card p-4 rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBan-UppmTDmOqIySrPj8nFD2cpZtJokKS7sB5g6DbkjL9J6prfheUmR8bEGgrnOteyC62YS1CiQksA9CjW2h57muf2DifVBUmLD_gbr0mMlTuDUAXaxj1DUwUzPUAMIeyxyIgtV_ZoaiJ3yExUuW0R8SFtt0k9d5xnNAPcw7CL6riXD6mveMIiCpqCmdPyaXhrweV6fZM1bbIogL6Ez2tPfAc94s6kOMIRmcf2SB3sMgTWZ24-Ks5B"
              alt="SellWhatUMade artisan app"
              className="w-full rounded-xl"
            />
          </div>
        </div>

        {/* Other products */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {otherProducts.map((p) => {
            const isBlue = p.color === 'blue'
            return (
              <div key={p.title} className="glass-card p-8 rounded-2xl group">
                <div className={`w-12 h-12 ${isBlue ? 'bg-electric-blue/10 group-hover:bg-electric-blue' : 'bg-accent-teal/10 group-hover:bg-accent-teal'} rounded-xl flex items-center justify-center mb-5 transition-all`}>
                  <span className={`material-symbols-outlined ${isBlue ? 'text-electric-blue' : 'text-accent-teal'} group-hover:text-white`}>{p.icon}</span>
                </div>
                <h4 className="font-sora text-xl font-bold text-white mb-2">{p.title}</h4>
                <p className="text-on-surface-variant font-inter text-sm leading-relaxed mb-4">{p.desc}</p>
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${isBlue ? 'bg-electric-blue/10 text-electric-blue' : 'bg-accent-teal/10 text-accent-teal'}`}>
                  {p.tag}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
