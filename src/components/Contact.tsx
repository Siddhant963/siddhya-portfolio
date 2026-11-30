'use client'
import { useState, FormEvent } from 'react'

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('sending')
    const form = e.target as HTMLFormElement
    const data = {
      name:    (form.elements.namedItem('name')    as HTMLInputElement).value,
      email:   (form.elements.namedItem('email')   as HTMLInputElement).value,
      service: (form.elements.namedItem('service') as HTMLSelectElement).value,
      message: (form.elements.namedItem('message') as HTMLTextAreaElement).value,
    }
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error()
      setStatus('sent')
      form.reset()
      setTimeout(() => setStatus('idle'), 6000)
    } catch {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 5000)
    }
  }

  const inputCls =
    'w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-3 text-white placeholder:text-outline focus:outline-none focus:border-electric-blue transition-colors text-sm font-inter'

  return (
    <section id="contact" className="py-section reveal">
      <div className="max-w-site mx-auto px-gutter">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* Info */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-electric-blue/10 border border-electric-blue/20 mb-6">
              <span className="text-xs font-bold tracking-widest text-electric-blue uppercase font-inter">Contact Us</span>
            </div>
            <h2 className="font-sora text-5xl font-bold text-white mb-6 leading-tight">
              Let&apos;s Build Something Great Together
            </h2>
            <p className="text-lg text-on-surface-variant mb-10 font-inter leading-relaxed">
              Ready to start your project? Reach out and get a free consultation from our team.
            </p>

            <div className="space-y-6">
              {[
                { icon: 'location_on', label: 'Headquarters', value: 'Jabalpur, Madhya Pradesh, India — 483001', href: null },
                { icon: 'mail', label: 'Email', value: 'support@siddhyatechnology.in', href: 'mailto:support@siddhyatechnology.in' },
                { icon: 'language', label: 'Website', value: 'siddhyatechnology.in', href: 'https://siddhyatechnology.in' },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="p-3 bg-electric-blue/10 rounded-xl shrink-0">
                    <span className="material-symbols-outlined text-electric-blue">{item.icon}</span>
                  </div>
                  <div>
                    <div className="font-bold text-white mb-1 font-sora">{item.label}</div>
                    {item.href ? (
                      <a href={item.href} className="text-on-surface-variant hover:text-electric-blue transition-colors font-inter text-sm">
                        {item.value}
                      </a>
                    ) : (
                      <div className="text-on-surface-variant font-inter text-sm">{item.value}</div>
                    )}
                  </div>
                </div>
              ))}

              <div className="flex items-start gap-4">
                <div className="p-3 bg-electric-blue/10 rounded-xl shrink-0">
                  <span className="material-symbols-outlined text-electric-blue">chat</span>
                </div>
                <div>
                  <div className="font-bold text-white mb-2 font-sora">WhatsApp</div>
                  <a
                    href="https://wa.me/917746941877"
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#25D366] text-white rounded-lg font-bold text-sm hover:brightness-110 active:scale-95 transition-all"
                  >
                    <span className="material-symbols-outlined text-base">chat</span>
                    Chat on WhatsApp
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-electric-blue/10 rounded-xl shrink-0">
                  <span className="material-symbols-outlined text-electric-blue">share</span>
                </div>
                <div>
                  <div className="font-bold text-white mb-1 font-sora">LinkedIn</div>
                  <a
                    href="https://www.linkedin.com/company/siddhya-technology-pvt-ltd/?viewAsMember=true"
                    target="_blank"
                    rel="noopener"
                    className="text-on-surface-variant hover:text-electric-blue transition-colors font-inter text-sm"
                  >
                    Siddhya Technology Pvt Ltd
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="glass-card p-8 rounded-2xl">
            <h3 className="font-sora text-2xl font-bold text-white mb-6">Send an Inquiry</h3>
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm text-on-surface-variant mb-2 font-inter" htmlFor="name">Full Name</label>
                  <input id="name" name="name" type="text" required placeholder="Rajesh Mehta" className={inputCls} />
                </div>
                <div>
                  <label className="block text-sm text-on-surface-variant mb-2 font-inter" htmlFor="email">Email Address</label>
                  <input id="email" name="email" type="email" required placeholder="you@company.com" className={inputCls} />
                </div>
              </div>
              <div>
                <label className="block text-sm text-on-surface-variant mb-2 font-inter" htmlFor="service">Service Interested In</label>
                <select id="service" name="service" className={inputCls}>
                  <option value="">Select a service…</option>
                  {['App Development','Web Development','Custom Software','ERPNext','CRM / CMS','SaaS Product','Digital Marketing','IT Staffing','Other'].map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm text-on-surface-variant mb-2 font-inter" htmlFor="message">Message</label>
                <textarea
                  id="message" name="message" rows={4} required
                  placeholder="Tell us about your project…"
                  className={`${inputCls} resize-none`}
                />
              </div>
              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full py-4 bg-electric-blue text-white rounded-xl font-bold hover:shadow-[0_0_30px_-5px_rgba(0,102,255,.5)] active:scale-95 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'sending' ? 'Sending…' : 'Send Inquiry'}
              </button>
              {status === 'sent' && (
                <p className="text-center text-accent-teal font-inter text-sm">
                  Thanks! We&apos;ll get back to you within 24 hours.
                </p>
              )}
              {status === 'error' && (
                <p className="text-center text-red-400 font-inter text-sm">
                  Something went wrong. Please email us directly at support@siddhyatechnology.in
                </p>
              )}
            </form>
          </div>

        </div>
      </div>
    </section>
  )
}
