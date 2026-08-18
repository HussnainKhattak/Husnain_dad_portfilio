import Image from 'next/image';

export default function Hero() {
  return (
    <section
      id="home"
      className="bg-grid relative min-h-screen flex items-center pt-24 pb-16 md:py-24 overflow-hidden"
    >
      {/* Background Radial Glow Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 right-1/4 w-72 h-72 sm:w-96 sm:h-96 lg:w-[500px] lg:h-[500px] rounded-full bg-blue-500/5 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 left-10 w-48 h-48 sm:w-72 sm:h-72 rounded-full bg-blue-500/3 blur-3xl"
      />

      <div className="section-container w-full">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 lg:gap-12 xl:gap-16 items-center">
          
          {/* Left Column — Text, Bio & CTAs */}
          <div className="md:col-span-7 lg:col-span-7 flex flex-col items-start text-left gap-5 md:gap-6">
            
            {/* Status Badge */}
            <div>
              <span className="status-badge">
                <span className="status-dot" aria-hidden="true" />
                Available for opportunities
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-2">
              <p className="text-sm sm:text-base text-slate-400 font-medium">
                Hi, I&apos;m
              </p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-100 tracking-tight leading-tight">
                Husnain Dad
              </h1>
              <div className="text-lg sm:text-xl md:text-2xl font-semibold text-blue-500 tracking-tight pt-0.5">
                Full Stack Web Developer
              </div>
            </div>

            {/* Bio Description */}
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-md md:max-w-lg">
              I build modern, responsive, and scalable web applications with clean code
              and user-focused design — from frontend interfaces to backend APIs and databases.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                id="hero-view-projects"
                className="btn-primary"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
                  <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
                </svg>
                View My Projects
              </a>
              <a
                href="#contact"
                id="hero-contact"
                className="btn-secondary"
              >
                Contact Me
              </a>
            </div>

            {/* Social / Contact Links */}
            <div className="flex items-center gap-4 pt-1 text-xs sm:text-sm text-slate-400">
              <a
                href="https://github.com/HussnainKhattak"
                target="_blank"
                rel="noopener noreferrer"
                id="hero-github"
                className="inline-flex items-center gap-1.5 text-slate-400 hover:text-slate-100 transition-colors font-medium"
                aria-label="GitHub profile"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                </svg>
                GitHub
              </a>
              <span className="text-slate-700 select-none">|</span>
              <a
                href="mailto:khattakhusnains@gmail.com"
                id="hero-email"
                className="inline-flex items-center gap-1.5 text-slate-400 hover:text-slate-100 transition-colors font-medium"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="2" y="4" width="20" height="16" rx="2"/>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
                khattakhusnains@gmail.com
              </a>
            </div>
          </div>

          {/* Right Column — Modernized Profile Card & Tech Badges */}
          <div className="md:col-span-5 lg:col-span-5 flex flex-col items-center md:items-end gap-3.5 sm:gap-4 w-full">
            
            {/* Image Container with precise responsive sizing and premium card styling */}
            <div className="relative w-full max-w-[190px] sm:max-w-[220px] md:max-w-[240px] lg:max-w-[270px] xl:max-w-[290px]">
              
              {/* Tasteful subtle blue background ambient glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2.5 rounded-[32px] bg-gradient-to-tr from-blue-500/20 via-blue-500/5 to-transparent blur-md"
              />

              {/* Gradient border wrapper for subtle glassmorphism effect */}
              <div className="relative p-[1.5px] rounded-[24px] sm:rounded-[26px] md:rounded-[28px] bg-gradient-to-b from-blue-500/35 via-white/10 to-blue-500/10 shadow-[0_16px_40px_-10px_rgba(0,0,0,0.8),0_0_20px_-4px_rgba(59,130,246,0.18)]">
                
                {/* Inner Card Frame */}
                <div className="relative rounded-[22.5px] sm:rounded-[24.5px] md:rounded-[26.5px] overflow-hidden bg-[#0f0f18] aspect-[4/5]">
                  <Image
                    src="/Hussnain.jpeg"
                    alt="Husnain Dad — Full Stack Web Developer"
                    fill
                    priority
                    sizes="(max-width: 640px) 190px, (max-width: 768px) 220px, (max-width: 1024px) 240px, 290px"
                    className="object-cover object-top"
                  />
                  
                  {/* Subtle inner top/bottom vignette to enhance depth */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/10"
                  />
                </div>

              </div>
            </div>

            {/* Subtle Tech Badges matching card width */}
            <div className="flex flex-wrap justify-center md:justify-end gap-1.5 sm:gap-2 max-w-[190px] sm:max-w-[220px] md:max-w-[240px] lg:max-w-[270px] xl:max-w-[290px]">
              {['React', 'Next.js', 'TypeScript', 'Node.js'].map((tech) => (
                <span key={tech} className="tag text-[0.68rem] sm:text-[0.72rem] py-0.5 px-2">
                  {tech}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
