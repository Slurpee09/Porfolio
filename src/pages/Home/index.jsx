import React from 'react';
import { ArrowRight, Code2 } from 'lucide-react';
import joeyPortrait from '../../assets/joey-portrait.png';

export default function Home() {
  return (
    <section className="relative flex min-h-[calc(100svh-76px)] scroll-mt-[76px] items-center overflow-hidden bg-[#f5f4ef] pt-[76px] pb-12 max-[900px]:min-h-0 max-[900px]:py-16 max-[580px]:scroll-mt-[66px]" id="home">
      <div className="pointer-events-none absolute left-[26%] top-[8%] size-5 rounded-full bg-[#6d7950]/30 blur-[9px]" />
      <div className="mx-auto grid w-[min(1426px,calc(100%-110px))] grid-cols-[minmax(0,1fr)_406px] items-center gap-20 max-[1200px]:w-[min(100%-64px,1100px)] max-[1200px]:grid-cols-[minmax(0,1fr)_340px] max-[1200px]:gap-10 max-[760px]:grid-cols-1 max-[760px]:gap-12 max-[580px]:w-[calc(100%-40px)]">
        <div className="relative z-10 pl-[75px] text-left max-[760px]:pl-0">
          <p className="mb-9 flex items-center gap-3 text-xs font-semibold uppercase tracking-[.22em] text-[#646960] max-[580px]:mb-7">
            <span className="h-px w-10 bg-[#20212b]" /> Creative Portfolio
          </p>
          <p className="mb-4 text-[22px] font-medium text-[#686d65] max-[580px]:text-lg">Hello, I’m Joey</p>
          <h1 className="font-sans text-[clamp(64px,7vw,92px)] font-bold leading-[.98] tracking-[-.055em] text-[#20212b] max-[1200px]:text-[clamp(52px,6vw,72px)] max-[580px]:text-[56px]">
            I’m a<br />
            <span className="text-accent">Web Developer.</span>
          </h1>
          <p className="mt-7 max-w-[560px] text-[18px] leading-[1.8] text-[#72766f] max-[580px]:mt-5 max-[580px]:text-base">
            I design and build polished digital experiences that are fast, responsive, and easy to use.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button className="flex h-12 items-center gap-3 rounded-full bg-[#20212b] px-5 text-[13px] font-semibold text-white shadow-[0_12px_24px_rgba(32,33,43,.16)] transition-transform hover:-translate-y-0.5" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
              View My Work <ArrowRight size={16} />
            </button>
            <a className="flex h-12 items-center rounded-full border border-[#d9d9d3] px-5 text-[13px] font-semibold text-[#30313a] no-underline transition-colors hover:bg-white" href="#contact">
              Contact Me
            </a>
          </div>
          <div className="mt-10 flex gap-3">
            <a className="grid size-11 place-items-center rounded-full border border-[#e4e4df] bg-[var(--home-social-bg)] text-[var(--home-social-fg)] text-[15px] font-bold shadow-sm transition-transform hover:-translate-y-1" href="https://linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>
            <a className="grid size-11 place-items-center rounded-full border border-[#e4e4df] bg-[var(--home-social-bg)] text-[var(--home-social-fg)] text-lg font-bold shadow-sm transition-transform hover:-translate-y-1" href="https://facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">f</a>
            <a className="grid size-11 place-items-center rounded-full border border-[#e4e4df] bg-[var(--home-social-bg)] text-[var(--home-social-fg)] text-lg font-bold shadow-sm transition-transform hover:-translate-y-1" href="https://tiktok.com/" target="_blank" rel="noreferrer" aria-label="TikTok">♪</a>
            <a className="grid size-11 place-items-center rounded-full border border-[#e4e4df] bg-[var(--home-social-bg)] text-[var(--home-social-fg)] text-lg shadow-sm transition-transform hover:-translate-y-1" href="https://instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">◎</a>
            <a className="grid size-11 place-items-center rounded-full border border-[#e4e4df] bg-[var(--home-social-bg)] text-[var(--home-social-fg)] shadow-sm transition-transform hover:-translate-y-1" href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub"><Code2 size={18} /></a>
          </div>
        </div>

        <div className="relative mx-auto h-[528px] w-full max-w-[406px] -translate-x-[60px] overflow-hidden rounded-[26px] bg-[#c4c8cb] shadow-[0_28px_70px_rgba(35,38,43,.16)] max-[1000px]:h-[460px] max-[760px]:h-[min(120vw,500px)] max-[760px]:max-w-[400px] max-[760px]:translate-x-0">
          <img
            className="h-full w-full object-cover object-[center_38%]"
            src={joeyPortrait}
            alt="Portrait of a web developer"
          />
        </div>
      </div>
    </section>
  );
}