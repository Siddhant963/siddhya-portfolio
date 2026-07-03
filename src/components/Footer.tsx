const company = [
  { label: 'About Us',  href: '#about' },
  { label: 'Our Work',  href: '#work' },
  { label: 'Products',  href: '#products' },
  { label: 'Careers',   href: '#' },
]

const serviceLinks = [
  'App Development', 'Web Development', 'ERPNext', 'Digital Marketing', 'IT Staffing',
]

export default function Footer() {
  return (
    <footer className="bg-surface-navy border-t border-white/5 pt-20 pb-10">
      <div className="max-w-site mx-auto px-gutter">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-16">

          {/* Brand */}
          <div className="md:col-span-1">
            <div className="font-sora text-xl font-bold text-white mb-4">
              Siddhya<span className="text-electric-blue">.</span>
            </div>
            <p className="text-on-surface-variant mb-2 font-inter text-sm">Complete IT Solutions &mdash; From Idea to Launch</p>
            <p className="text-on-surface-variant mb-1 font-inter text-sm">Jabalpur, Madhya Pradesh, India</p>
            <a href="https://siddhyatechnology.in" target="_blank" rel="noopener" className="text-electric-blue font-inter text-sm hover:underline mb-6 block">
              siddhyatechnology.in
            </a>
            <div className="flex gap-3">
              {[
                {
                  icon: 'share',
                  href: 'https://www.linkedin.com/company/siddhya-technology-pvt-ltd/?viewAsMember=true',
                  hover: 'hover:bg-electric-blue',
                  label: 'LinkedIn',
                },
                {
                  icon: 'chat',
                  href: 'https://wa.me/917746941877',
                  hover: 'hover:bg-[#25D366]',
                  label: 'WhatsApp',
                },
                {
                  icon: 'mail',
                  href: 'mailto:siddhyatechnology@gmail.com',
                  hover: 'hover:bg-electric-blue',
                  label: 'Email',
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener"
                  aria-label={s.label}
                  className={`w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center ${s.hover} transition-colors`}
                >
                  <span className="material-symbols-outlined text-white text-base">{s.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-sora font-bold text-white mb-5">Company</h4>
            <ul className="space-y-3 font-inter text-sm text-on-surface-variant">
              {company.map((l) => (
                <li key={l.label}><a href={l.href} className="hover:text-accent-teal transition-colors">{l.label}</a></li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-sora font-bold text-white mb-5">Services</h4>
            <ul className="space-y-3 font-inter text-sm text-on-surface-variant">
              {serviceLinks.map((s) => (
                <li key={s}><a href="#services" className="hover:text-accent-teal transition-colors">{s}</a></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-sora font-bold text-white mb-5">Get in Touch</h4>
            <ul className="space-y-3 font-inter text-sm text-on-surface-variant">
              <li>
                <a href="mailto:siddhyatechnology@gmail.com" className="hover:text-accent-teal transition-colors">
                  siddhyatechnology@gmail.com
                </a>
              </li>
              <li>
                <a href="https://wa.me/917746941877" target="_blank" rel="noopener" className="hover:text-accent-teal transition-colors">
                  +91 77469 41877
                </a>
              </li>
              <li>
                <a href="https://sellwhatumade.com" target="_blank" rel="noopener" className="hover:text-accent-teal transition-colors">
                  sellwhatumade.com
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="mt-3 inline-block px-5 py-2.5 bg-electric-blue text-white rounded-full font-bold text-sm hover:brightness-110 active:scale-95 transition-all"
                >
                  Free Consultation
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-on-surface-variant font-inter">
            &copy; {new Date().getFullYear()} Siddhya Technology. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-on-surface-variant font-inter">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
