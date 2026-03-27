import Image from "next/image";
import ContactForm from "./components/ContactForm";

export default function Home() {
  return (
    <div className="min-h-[max(884px,100dvh)] bg-[#10141a] text-[#dfe2eb] selection:bg-[#a0d800] selection:text-[#253600]">
      <nav className="fixed top-0 z-50 w-full bg-[#10141a]/80 backdrop-blur-xl shadow-[0_40px_40px_rgba(16,20,26,0.04)]">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-8">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#091100] text-[#a0d800]"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M9 21h6M10 17h4M8.5 9.5a3.5 3.5 0 1 1 6.3 2.1c-.8.7-1.3 1.2-1.3 2.4V15h-3v-1c0-1.5-.6-2.1-1.5-2.9A3.4 3.4 0 0 1 8.5 9.5Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="text-2xl font-bold tracking-[-0.04em] text-[#dfe2eb] font-['Space_Grotesk',ui-sans-serif,system-ui]">
              Hyo-su Park
            </span>
          </div>

          <div className="hidden items-center gap-8 text-xs uppercase tracking-[0.1em] md:flex font-['Plus_Jakarta_Sans',ui-sans-serif,system-ui]">
            <a className="border-b-2 border-[#a0d800] pb-1 text-[#a0d800] transition-colors duration-200" href="#">
              Home
            </a>
            <a className="text-[#dfe2eb]/60 transition-colors duration-200 hover:text-[#dfe2eb]" href="#work">
              Work
            </a>
            <a className="text-[#dfe2eb]/60 transition-colors duration-200 hover:text-[#dfe2eb]" href="#insights">
              Insights
            </a>
            <a className="text-[#dfe2eb]/60 transition-colors duration-200 hover:text-[#dfe2eb]" href="#about">
              About
            </a>
          </div>

          <a
            href="#contact"
            className="rounded-full bg-[#262a31] px-6 py-2 text-xs uppercase tracking-wider transition-all active:scale-90 hover:text-[#e6feff] font-['Plus_Jakarta_Sans',ui-sans-serif,system-ui]"
          >
            Contact
          </a>
        </div>
      </nav>

      <main>
        <section className="relative flex min-h-[100dvh] items-center overflow-hidden pt-20">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-1/4 -right-1/4 h-[800px] w-[800px] rounded-full bg-[#a0d800]/10 blur-[120px]" />
            <div className="absolute -bottom-1/4 -left-1/4 h-[600px] w-[600px] rounded-full bg-[#e6feff]/5 blur-[100px]" />
            <div className="absolute inset-0 opacity-30 mix-blend-luminosity">
              <Image src="/screen.png" alt="" fill priority className="object-cover object-top" />
            </div>
          </div>

          <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 px-6 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="mb-6 flex items-center gap-3">
                <span className="relative inline-flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#a0d800]/40" />
                  <span className="inline-flex h-2 w-2 rounded-full bg-[#a0d800] shadow-[0_0_12px_#a0d800]" />
                </span>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#a0d800] font-['Plus_Jakarta_Sans',ui-sans-serif,system-ui]">
                  Available for 2026 Partnerships
                </span>
              </div>

              <h1 className="mb-8 font-bold leading-[0.9] tracking-[-0.04em] text-[#dfe2eb] text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-['Space_Grotesk',ui-sans-serif,system-ui]">
                Hyo-su Park:
                <br />
                <span className="bg-gradient-to-r from-[#c3c6d7] via-[#dfe2eb] to-[#00dce5] bg-clip-text text-transparent">
                  Designing the
                </span>
                <br />
                Digital Future
              </h1>
            </div>

            <div className="pb-8 lg:col-span-4 lg:flex lg:items-end lg:justify-end">
              <div className="text-left lg:text-right">
                <p className="mb-2 text-sm uppercase tracking-widest text-[#c7c6cc] font-['Plus_Jakarta_Sans',ui-sans-serif,system-ui]">
                  Based in Seoul / Global
                </p>
                <p className="text-2xl font-light text-[#c3c6d7]/60 font-['Space_Grotesk',ui-sans-serif,system-ui]">
                  Creative Technologist
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="bg-[#0a0e14] py-24">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 sm:px-8 lg:grid-cols-12">
            <div className="relative lg:col-span-5">
              <div className="aspect-square overflow-hidden rounded-2xl shadow-2xl bg-[#1c2026]">
                <Image
                  src="/screen.png"
                  alt="Preview of the Digital Luminary layout"
                  width={1200}
                  height={1200}
                  className="h-full w-full object-cover grayscale transition-all duration-700 hover:grayscale-0"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 rounded-2xl border border-[#46464c]/10 bg-[#31353c]/40 p-8 shadow-2xl backdrop-blur-[20px]">
                <span className="text-5xl font-bold text-[#a0d800] font-['Space_Grotesk',ui-sans-serif,system-ui]">12+</span>
                <p className="mt-2 text-[10px] uppercase tracking-widest text-[#c7c6cc] font-['Plus_Jakarta_Sans',ui-sans-serif,system-ui]">
                  Years of Innovation
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <h2 className="mb-8 text-4xl font-bold tracking-tight font-['Space_Grotesk',ui-sans-serif,system-ui]">
                Designing the <span className="italic text-[#e6feff]">Spatial Web</span>.
              </h2>
              <p className="mb-10 text-xl font-light leading-relaxed text-[#c7c6cc] font-['Manrope',ui-sans-serif,system-ui]">
                The digital landscape of 2026 is no longer confined to flat screens. I build immersive experiences and
                intelligent interfaces where technology coexists with human senses—beyond templates, beyond rigid grids.
              </p>

              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div>
                  <span className="mb-4 block text-xs uppercase tracking-widest text-[#a0d800] font-['Plus_Jakarta_Sans',ui-sans-serif,system-ui]">
                    Core Focus
                  </span>
                  <ul className="space-y-3 text-sm text-[#dfe2eb]/80 font-['Manrope',ui-sans-serif,system-ui]">
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#46464c]" />
                      Neural UI/UX
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#46464c]" />
                      Immersive Architecture
                    </li>
                  </ul>
                </div>
                <div>
                  <span className="mb-4 block text-xs uppercase tracking-widest text-[#a0d800] font-['Plus_Jakarta_Sans',ui-sans-serif,system-ui]">
                    Trend Mastery
                  </span>
                  <ul className="space-y-3 text-sm text-[#dfe2eb]/80 font-['Manrope',ui-sans-serif,system-ui]">
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#46464c]" />
                      Ambient Computing
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#46464c]" />
                      Generative Systems
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="insights" className="mx-auto max-w-7xl px-6 py-24 sm:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <article className="group flex flex-col justify-between rounded-[2.5rem] bg-[#1c2026] p-10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#262a31] md:col-span-2 md:p-12">
              <div className="flex items-start justify-between">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#006c71]/20 text-[#e6feff]">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M5 12c3-6 11-6 14 0-3 6-11 6-14 0Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M9.5 12a2.5 2.5 0 1 0 5 0 2.5 2.5 0 0 0-5 0Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>
                <span className="text-[10px] uppercase tracking-[0.3em] opacity-40 font-['Plus_Jakarta_Sans',ui-sans-serif,system-ui]">
                  Insight 01
                </span>
              </div>
              <div>
                <h3 className="mb-4 text-3xl font-bold transition-colors group-hover:text-[#e6feff] font-['Space_Grotesk',ui-sans-serif,system-ui]">
                  Minimalism in the Hyper-Connected Era
                </h3>
                <p className="font-light text-[#c7c6cc] font-['Manrope',ui-sans-serif,system-ui]">
                  In an age of information overload, space becomes power—delivering only the insights users actually need.
                </p>
              </div>
            </article>

            <article className="rounded-[2.5rem] bg-[#181c22] p-10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#262a31]">
              <div className="mb-6 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#091100] text-[#a0d800]">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M12 3l1.2 3.9a2 2 0 0 0 1.3 1.3L18.4 9.4l-3.9 1.2a2 2 0 0 0-1.3 1.3L12 16l-1.2-3.9a2 2 0 0 0-1.3-1.3L5.6 9.4l3.9-1.2a2 2 0 0 0 1.3-1.3L12 3Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h4 className="mb-3 text-xl font-bold font-['Space_Grotesk',ui-sans-serif,system-ui]">AI Curated Flow</h4>
              <p className="text-sm text-[#c7c6cc] font-['Manrope',ui-sans-serif,system-ui]">
                Designing fluid interfaces that understand and react to user context.
              </p>
            </article>

            <article className="rounded-[2.5rem] bg-[#181c22] p-10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#262a31]">
              <div className="mb-6 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#002021] text-[#e6feff]">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M3.6 9h16.8M3.6 15h16.8"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <h4 className="mb-3 text-xl font-bold font-['Space_Grotesk',ui-sans-serif,system-ui]">Global Standard</h4>
              <p className="text-sm text-[#c7c6cc] font-['Manrope',ui-sans-serif,system-ui]">
                Establishing a universal digital language that transcends boundaries.
              </p>
            </article>

            <article className="flex items-center gap-8 rounded-[2.5rem] border border-[#46464c]/10 bg-[#0a0e14] p-10 md:col-span-2 md:p-12">
              <div className="h-24 w-24 overflow-hidden rounded-full bg-[#1c2026]">
                <Image src="/screen.png" alt="Work preview" width={256} height={256} className="h-full w-full object-cover" />
              </div>
              <div>
                <blockquote className="mb-2 italic text-[#c7c6cc] font-['Manrope',ui-sans-serif,system-ui]">
                  “The future is not something to predict, but something to imagine.”
                </blockquote>
                <cite className="not-italic text-xs uppercase tracking-widest text-[#a0d800] font-['Plus_Jakarta_Sans',ui-sans-serif,system-ui]">
                  — Vision 2026
                </cite>
              </div>
            </article>
          </div>
        </section>

        <section id="contact" className="relative py-32">
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0a0e14] to-transparent opacity-50" />

          <div className="relative mx-auto max-w-4xl px-6 sm:px-8">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-4xl font-bold tracking-[-0.04em] sm:text-5xl font-['Space_Grotesk',ui-sans-serif,system-ui]">
                Let&apos;s Shape the Future Together
              </h2>
              <p className="font-light text-[#c7c6cc] font-['Manrope',ui-sans-serif,system-ui]">
                I&apos;m always open to new projects, collaborations, or even just a simple hello.
              </p>
            </div>

            <div className="rounded-[2.5rem] border border-[#46464c]/20 bg-[#31353c]/40 p-8 shadow-2xl backdrop-blur-[20px] sm:p-10 md:p-16">
              <ContactForm />
            </div>
          </div>
        </section>

        <footer className="w-full bg-[#0a0e14] py-16">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-6 sm:px-8 md:flex-row">
            <div className="text-left">
              <p className="text-xs uppercase tracking-[0.1em] text-[#46464c] font-['Plus_Jakarta_Sans',ui-sans-serif,system-ui]">
                © 2026 Hyo-su Park. Digital Luminary.
              </p>
            </div>

            <div className="flex gap-10 sm:gap-12">
              <a
                className="text-xs uppercase tracking-[0.1em] text-[#46464c] transition-all hover:text-[#e6feff] hover:underline underline-offset-4 font-['Plus_Jakarta_Sans',ui-sans-serif,system-ui]"
                href="#"
              >
                LinkedIn
              </a>
              <a
                className="text-xs uppercase tracking-[0.1em] text-[#46464c] transition-all hover:text-[#e6feff] hover:underline underline-offset-4 font-['Plus_Jakarta_Sans',ui-sans-serif,system-ui]"
                href="#"
              >
                GitHub
              </a>
              <a
                className="text-xs uppercase tracking-[0.1em] text-[#46464c] transition-all hover:text-[#e6feff] hover:underline underline-offset-4 font-['Plus_Jakarta_Sans',ui-sans-serif,system-ui]"
                href="#"
              >
                Read.cv
              </a>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-[0.1em] text-[#a0d800] font-['Plus_Jakarta_Sans',ui-sans-serif,system-ui]">
                Stay Radiant
              </span>
              <span aria-hidden="true" className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#091100] text-[#a0d800]">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M13 2L3 14h7l-1 8 12-14h-7l-1-6Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
