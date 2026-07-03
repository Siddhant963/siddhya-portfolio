const team = [
  {
    name: 'Siddhant Dubey',
    role: 'Fullstack Developer',
    skills: 'MERN Stack · MEAN Stack · Flutter',
  },
  {
    name: 'Aman Singh',
    role: 'Fullstack Developer',
    skills: 'React · Next.js · Frontend Specialist',
  },
  {
    name: 'Aman Vishwakarma',
    role: 'Fullstack Developer',
    skills: 'Full-Stack Engineering',
  },
  {
    name: 'Ishant Patel',
    role: 'Fullstack Developer',
    skills: 'Full-Stack Engineering',
  },
  {
    name: 'Abhinav Dwivedi',
    role: 'Frontend Developer',
    skills: 'UI/UX · React · Web',
  },
  {
    name: 'Abhinay Dubey',
    role: 'Frontend Developer',
    skills: 'UI/UX · React · Web',
  },
]

function initials(name: string) {
  return name.split(' ').map((n) => n[0]).join('')
}

export default function About() {
  return (
    <section id="about" className="py-section reveal">
      <div className="max-w-site mx-auto px-gutter">

        {/* Story */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-electric-blue/10 border border-electric-blue/20">
              <span className="text-xs font-bold tracking-widest text-electric-blue uppercase font-inter">Our Story</span>
            </div>
            <h2 className="font-sora text-5xl font-bold text-white leading-tight">
              Building Technology That Moves India Forward.
            </h2>
            <div className="space-y-4 text-on-surface-variant font-inter leading-relaxed">
              <p>
                Founded in the heart of central India &mdash; Jabalpur &mdash; Siddhya Technology was born out
                of a vision to bridge the gap between complex engineering and practical business applications.
              </p>
              <p>
                We started with a small, passionate team and a single goal: to make world-class software
                development accessible to businesses traditionally underserved by massive tech conglomerates.
              </p>
              <p>
                Today, we represent a new era of Indian IT &mdash; focused on precision, local understanding,
                and global quality standards, ensuring every project drives tangible growth for our partners.
              </p>
            </div>
          </div>
          <div className="relative group">
            <div className="absolute -inset-4 bg-electric-blue/10 blur-2xl rounded-xl group-hover:bg-electric-blue/20 transition-all" />
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCaVDVtAWCSBCgC2Nuk-3fkA9FgSHmrgwrYHxSgnBugynRBcQoSLmqFGbJfM3uJpXQb_BAYuXobgDlkOSVrL1Bq3KMvCOTSLSUzHVMaZCh5dRPIX82egMIkn5_hIXIvHyVcOumxbbkcHYFB8cuVLWcWPQQ7slvLuXoqWOkgCMu2sImEDQgn_ScyIKaWFAQXW69u7_p6aosZbRWTWFkHuO_gFpc0sgvu5hN3tSy36_3b5mvybYOPUVLXDTEQ--pjxm9cEA"
              alt="Siddhya Technology team"
              className="relative z-10 w-full rounded-2xl shadow-2xl border border-white/5"
            />
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <div className="glass-card p-10 rounded-2xl group hover:-translate-y-2 transition-transform duration-500">
            <span className="material-symbols-outlined text-electric-blue text-4xl mb-6 block">rocket_launch</span>
            <h3 className="font-sora text-2xl font-bold text-white mb-4">Our Mission</h3>
            <p className="text-on-surface-variant font-inter leading-relaxed">
              To democratize high-end technology for Indian businesses of all scales &mdash; from startups in
              Jabalpur to enterprises across the subcontinent &mdash; by delivering world-class software at
              accessible price points.
            </p>
          </div>
          <div className="glass-card p-10 rounded-2xl group hover:-translate-y-2 transition-transform duration-500">
            <span className="material-symbols-outlined text-accent-teal text-4xl mb-6 block">visibility</span>
            <h3 className="font-sora text-2xl font-bold text-white mb-4">Our Vision</h3>
            <p className="text-on-surface-variant font-inter leading-relaxed">
              To become India&apos;s most trusted mid-market IT partner &mdash; a company where engineering
              excellence meets genuine partnership, empowering the next generation of Indian businesses to
              compete globally.
            </p>
          </div>
        </div>

        {/* Team */}
        <div>
          <h2 className="font-sora text-4xl font-bold text-white mb-10">Meet Our Dev Team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((member) => (
              <div key={member.name} className="glass-card p-6 rounded-2xl flex items-center gap-5 group hover:-translate-y-1 transition-transform duration-300">
                <div className="w-14 h-14 rounded-xl bg-electric-blue/20 flex items-center justify-center shrink-0 group-hover:bg-electric-blue/30 transition-colors">
                  <span className="font-sora font-bold text-electric-blue text-lg">{initials(member.name)}</span>
                </div>
                <div>
                  <div className="font-sora font-bold text-white">{member.name}</div>
                  <div className="text-accent-teal text-sm font-bold font-inter mb-1">{member.role}</div>
                  <div className="text-on-surface-variant text-xs font-inter">{member.skills}</div>
                </div>
              </div>
            ))}

            {/* Wider team */}
            <div className="glass-card p-6 rounded-2xl flex items-center gap-5 group hover:-translate-y-1 transition-transform duration-300 border-electric-blue/20">
              <div className="w-14 h-14 rounded-xl bg-electric-blue/20 flex items-center justify-center shrink-0 group-hover:bg-electric-blue/30 transition-colors">
                <span className="font-sora font-bold text-electric-blue text-lg">20+</span>
              </div>
              <div>
                <div className="font-sora font-bold text-white">20+ Devs</div>
                <div className="text-accent-teal text-sm font-bold font-inter mb-1">& Growing</div>
                <div className="text-on-surface-variant text-xs font-inter">Engineers across the full stack</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
