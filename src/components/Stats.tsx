const stats = [
  { value: '50+',      label: 'Projects Delivered' },
  { value: '20+',      label: 'Expert Developers'  },
  { value: '6+',       label: 'Tech Stacks'        },
  { value: 'Global',   label: 'We Serve All'       },
]

const tech = ['Python','Java','Node.js','React','Flutter','ERPNext','MySQL','AWS','Docker','React Native']

export default function Stats() {
  return (
    <section className="py-16 border-y border-white/5 bg-surface-navy/30">
      <div className="max-w-site mx-auto px-gutter">
        {/* Numbers */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((s) => (
            <div key={s.label} className="text-center group">
              <div className="font-sora text-5xl font-bold text-electric-blue group-hover:scale-110 transition-transform">
                {s.value}
              </div>
              <div className="text-xs font-bold tracking-widest text-on-surface-variant uppercase mt-2 font-inter">
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Ticker */}
        <div className="overflow-hidden">
          <div className="flex animate-ticker whitespace-nowrap gap-12 items-center opacity-40 hover:opacity-80 transition-opacity">
            {[...tech, ...tech].map((t, i) => (
              <span key={i} className="font-inter font-bold text-lg shrink-0">
                {t}
                <span className="text-electric-blue mx-6">&#9679;</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
