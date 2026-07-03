const testimonials = [
  {
    text: '"Siddhya transformed our supply chain management. Their ERPNext expertise saved us months of manual work."',
    name: 'Rajesh Mehta',
    role: 'CEO, Logistic India Corp',
  },
  {
    text: '"The mobile app they built is world-class. User retention doubled within the first three months of launch."',
    name: 'Ananya Sharma',
    role: 'Founder, WellnessFirst',
  },
  {
    text: '"From kickoff to delivery in 8 weeks. The team was responsive, professional, and delivered exactly as scoped."',
    name: 'Vikram Patel',
    role: 'CTO, RetailEdge Solutions',
  },
]

const Stars = () => (
  <div className="flex gap-1 text-accent-teal mb-4">
    {[...Array(5)].map((_, i) => (
      <span key={i} className="material-symbols-outlined text-base" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
    ))}
  </div>
)

export default function Testimonials() {
  return (
    <section className="py-section bg-surface-navy/30 reveal">
      <div className="max-w-site mx-auto px-gutter">
        <h2 className="font-sora text-5xl font-bold text-white text-center mb-16">Client Feedback</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div key={t.name} className="glass-card p-8 rounded-2xl flex flex-col">
              <Stars />
              <p className="text-on-surface-variant font-inter leading-relaxed mb-6 flex-1">{t.text}</p>
              <div>
                <div className="font-bold text-white font-sora">{t.name}</div>
                <div className="text-sm text-on-surface-variant font-inter">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
