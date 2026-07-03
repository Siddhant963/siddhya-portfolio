export default function CTABanner() {
  return (
    <section className="py-section reveal">
      <div className="max-w-site mx-auto px-gutter">
        <div className="relative bg-gradient-to-r from-electric-blue to-accent-teal rounded-3xl p-12 lg:p-20 text-center overflow-hidden">
          <div className="absolute inset-0 tech-grid opacity-20" />
          <div className="relative z-10">
            <h2 className="font-sora text-4xl md:text-6xl font-bold text-white mb-6">
              Ready to build something great?
            </h2>
            <p className="text-white/90 text-lg max-w-2xl mx-auto mb-10 font-inter leading-relaxed">
              Join 50+ businesses that have scaled their operations with our technology solutions.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="#contact"
                className="px-10 py-4 bg-white text-electric-blue rounded-xl font-bold hover:shadow-xl active:scale-95 transition-all"
              >
                Send an Inquiry
              </a>
              <a
                href="https://wa.me/917746941877"
                target="_blank"
                rel="noopener"
                className="px-10 py-4 bg-[#25D366] text-white rounded-xl font-bold hover:brightness-110 active:scale-95 transition-all flex items-center gap-2"
              >
                <span className="material-symbols-outlined">chat</span>
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
