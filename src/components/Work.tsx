const projects = [
  {
    tag: 'Fintech',
    title: 'NeoBank Platform',
    desc: 'Real-time transaction dashboard with ML-driven fraud detection.',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD0lPZa73EvI4Vgl6t5B1XoTxBPbOFP63KK4KXKa1EggWVGG4p9C1Ea5YmLAIgccNtzpR151Tr8yXC8oEApWMxIIzhrHWYmDDiM9KwRHej0pfWEj1w2Hh5RwBb4FuWi6KTpxn6uHkH774FYoikLdJh9Aa9besQvbcQ644omVQNp897_zgRjRJdJc6M7H29BJbB3Wde0cqaWykngj6Pc5raQDD8kpp35OBE1THqZd-fRvsPWHYrvfskF',
  },
  {
    tag: 'Healthcare',
    title: 'HealthSync App',
    desc: 'Patient booking and telemedicine platform with EHR integration.',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCiJi0uBoKGRlzLeFB7QGMuqxW9cjTG1vHwFm1EFCSIaxWNv1HEUQOWrPX4JZ62hB6whgOw1f1Wy9C6IRdbf01ASvTkJlw38l-0h8Z09U8f6MwgD_vd4QkaAZt6BHTQJxrNnl6N1GtLmRK6q31y_eiX63pCYCAi69esyskDwiLlHFcQGs19FFb0pb1289ZIsGvEm99rFl9Jt2AyUrfJTTJjZsLDfxF1xSpa5NKu7YdYE3Qnn1uAkm8x',
  },
  {
    tag: 'Enterprise',
    title: 'SteelLink ERP',
    desc: 'Full ERPNext implementation for a mid-sized steel manufacturing plant.',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDfyGzqz59Sm6WrCEr6fvzrLzaH42vZZ4d4lpfldrV-fztF7FdpwEEK9PdgH6S09yGZTp2bxpmKz_JBAcKL7JGI6cE4fjH4EUqBUkISHD8W60Yx5SEQ3tyhvknQMeN2GqtI7V_7RTa0KgFa9u9vEp5U1vWnmUNTQbZCQ62KSIzLkVra332sw-rYo-w-KZohR2_Iw5JV2WvBAy-qBPr3qxwTDY9QeS83LXTVH29lJSkIF0JiTKaOT3UT',
  },
  {
    tag: 'E-Commerce',
    title: 'SellWhatUMade',
    desc: 'Artisan marketplace connecting rural entrepreneurs with global markets.',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBan-UppmTDmOqIySrPj8nFD2cpZtJokKS7sB5g6DbkjL9J6prfheUmR8bEGgrnOteyC62YS1CiQksA9CjW2h57muf2DifVBUmLD_gbr0mMlTuDUAXaxj1DUwUzPUAMIeyxyIgtV_ZoaiJ3yExUuW0R8SFtt0k9d5xnNAPcw7CL6riXD6mveMIiCpqCmdPyaXhrweV6fZM1bbIogL6Ez2tPfAc94s6kOMIRmcf2SB3sMgTWZ24-Ks5B',
  },
  {
    tag: 'CRM',
    title: 'LeadFlow CRM',
    desc: 'Custom sales pipeline and client management portal for a logistics company.',
    icon: 'groups',
  },
  {
    tag: 'EdTech',
    title: 'EduBridge LMS',
    desc: 'Multi-tenant learning management system for coaching institutes.',
    icon: 'school',
  },
]

export default function Work() {
  return (
    <section id="work" className="py-section bg-surface-navy/30 reveal">
      <div className="max-w-site mx-auto px-gutter">
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent-teal/10 border border-accent-teal/20 mb-4">
            <span className="text-xs font-bold tracking-widest text-accent-teal uppercase font-inter">Portfolio</span>
          </div>
          <h2 className="font-sora text-5xl font-bold text-white">Our Recent Work</h2>
          <p className="text-on-surface-variant max-w-xl mt-2 font-inter">
            Proven track record across diverse industries, from healthcare to fintech.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((p) => (
            <div key={p.title} className="group cursor-pointer">
              <div className="relative rounded-2xl overflow-hidden aspect-video mb-5 bg-surface-container">
                {p.img ? (
                  <img
                    src={p.img}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="flex items-center justify-center w-full h-full">
                    <span className="material-symbols-outlined text-electric-blue text-6xl">{p.icon}</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-deep-navy to-transparent opacity-60" />
              </div>
              <div className="text-xs font-bold tracking-widest text-accent-teal mb-1 font-inter uppercase">
                {p.tag}
              </div>
              <h4 className="font-sora text-xl font-bold text-white group-hover:text-electric-blue transition-colors">
                {p.title}
              </h4>
              <p className="text-sm text-on-surface-variant mt-1 font-inter">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
