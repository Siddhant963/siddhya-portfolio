const services = [
  {
    icon: 'smartphone', color: 'blue',
    title: 'App Development',
    desc: 'High-performance iOS & Android apps with Flutter and React Native — native feel, cross-platform efficiency.',
    points: ['Cross-platform efficiency', 'Native-like performance', 'App Store / Play Store ready'],
  },
  {
    icon: 'language', color: 'teal',
    title: 'Web Development',
    desc: 'Modern, responsive web apps using React, Node.js, and high-speed backends. Fast, beautiful, SEO-optimized.',
    points: ['Responsive design', 'SEO-friendly architecture', 'Lightning fast performance'],
  },
  {
    icon: 'terminal', color: 'blue',
    title: 'Custom Software Development',
    desc: 'Tailored software solutions for global businesses, including web platforms, enterprise applications, SaaS products, and system integrations.',
    points: ['Custom business applications', 'Scalable cloud architecture', 'API and third-party integrations'],
  },
  {
    icon: 'sync_alt', color: 'teal',
    title: 'Business Automation',
    desc: 'Workflow, document, CRM, ERP, and operational automation that reduces manual work and improves efficiency.',
    points: ['Workflow automation', 'System and data integration', 'Process optimization'],
  },
  {
    icon: 'hub', color: 'teal',
    title: 'ERPNext',
    desc: 'Complete business automation with open-source ERP implementation, customization, and ongoing support.',
    points: ['Full implementation', 'Custom module development', 'Data migration support'],
  },
  {
    icon: 'groups', color: 'blue',
    title: 'CRM & CMS',
    desc: 'Robust customer and content management platforms built for scalability and ease of use.',
    points: ['Lead & pipeline management', 'Headless CMS options', 'Analytics dashboards'],
  },
  {
    icon: 'cloud', color: 'teal',
    title: 'SaaS Products',
    desc: 'Multi-tenant cloud applications with secure architecture, subscription billing, and global scale.',
    points: ['Multi-tenancy', 'Subscription management', '99.9% uptime SLA'],
  },
  {
    icon: 'headset_mic', color: 'blue',
    title: 'BPO Support',
    desc: 'Operational excellence through specialized technical support and managed services.',
    points: ['24/7 support desk', 'Managed IT services', 'SLA-backed response'],
  },
  {
    icon: 'person_add', color: 'teal',
    title: 'IT Staffing',
    desc: 'Bridge the talent gap with vetted developers and IT professionals available for contract, project, or full-time roles worldwide.',
    points: ['Pre-vetted global talent', 'Contract and dedicated teams', 'Quick onboarding'],
  },
  {
    icon: 'ads_click', color: 'blue',
    title: 'Digital Marketing',
    desc: 'Strategic growth through SEO, SEM, and data-driven campaigns that deliver measurable ROI.',
    points: ['SEO & SEM', 'Social media growth', 'Data-driven campaigns'],
  },
]

export default function Services() {
  return (
    <section id="services" className="py-section reveal">
      <div className="max-w-site mx-auto px-gutter">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-electric-blue/10 border border-electric-blue/20 mb-6">
            <span className="text-xs font-bold tracking-widest text-electric-blue uppercase font-inter">
              What We Do
            </span>
          </div>
          <h2 className="font-sora text-5xl font-bold text-white mb-4">Comprehensive Tech Capabilities</h2>
          <div className="w-20 h-1.5 bg-electric-blue mx-auto rounded-full" />
          <p className="text-lg text-on-surface-variant max-w-2xl mx-auto mt-6 font-inter">
            End-to-end IT services — from custom software and mobile apps to ERP, digital marketing, and BPO.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s) => {
            const isBlue = s.color === 'blue'
            const iconColor = isBlue ? 'text-electric-blue' : 'text-accent-teal'
            const iconBg    = isBlue ? 'bg-electric-blue/10 group-hover:bg-electric-blue' : 'bg-accent-teal/10 group-hover:bg-accent-teal'
            return (
              <div key={s.title} className="glass-card p-8 rounded-2xl group">
                <div className={`w-14 h-14 ${iconBg} rounded-xl flex items-center justify-center mb-6 transition-all`}>
                  <span className={`material-symbols-outlined ${iconColor} group-hover:text-white`}>{s.icon}</span>
                </div>
                <h3 className="font-sora text-2xl font-bold text-white mb-3">{s.title}</h3>
                <p className="text-on-surface-variant mb-4 font-inter text-sm leading-relaxed">{s.desc}</p>
                <ul className="space-y-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-on-surface-variant text-sm font-inter">
                      <span className="material-symbols-outlined text-accent-teal text-base" style={{ fontVariationSettings: "'FILL' 1" }}>
                        check_circle
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
