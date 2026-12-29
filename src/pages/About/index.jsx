import React from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import joeyPortrait from '../../assets/joey-portrait.png';

export default function About() {
  return (
    <section className="scroll-mt-[76px] bg-[#f5f4ef] py-[100px] max-[900px]:py-[76px] max-[580px]:scroll-mt-[66px] max-[580px]:py-[64px]" id="about">
      <div className="mx-auto grid w-[min(1320px,calc(100%-64px))] grid-cols-[minmax(300px,425px)_1fr] items-center gap-9 max-[900px]:w-[min(100%-40px,700px)] max-[900px]:grid-cols-1 max-[900px]:gap-10 max-[580px]:w-[calc(100%-32px)]">
        <div className="relative h-[min(68vh,552px)] min-h-[420px] overflow-hidden rounded-[26px] bg-[#c4c8cb] shadow-[0_28px_70px_rgba(35,38,43,.12)] max-[900px]:mx-auto max-[900px]:h-[min(115vw,520px)] max-[900px]:min-h-0 max-[900px]:w-full max-[900px]:max-w-[425px] max-[580px]:h-[min(125vw,460px)]">
          <img
            className="h-full w-full object-cover object-[center_38%]"
            src={joeyPortrait}
            alt="Portrait of Joey"
          />
          <button
            className="absolute bottom-3 left-1/2 grid size-11 -translate-x-1/2 place-items-center rounded-full bg-[#171713] text-white transition-transform hover:-translate-y-1"
            onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            aria-label="Scroll to services"
          >
            <ArrowDown size={18} />
          </button>
        </div>
        <div className="py-6 max-[900px]:py-0">
          <h2 className="max-w-[680px] font-sans text-[clamp(52px,5.2vw,72px)] font-bold leading-[.98] tracking-[-.055em] max-[580px]:text-[48px]">
            ABOUT ME
          </h2>
          <p className="mt-7 max-w-[720px] text-[18px] leading-[1.8] text-[#73766f] max-[580px]:text-base">
            Hi, I am Joey Abundiente, a motivated and responsible Bachelor of Science in Information Technology student at La Consolacion College Bacolod. I have experience in designing UI/UX using Figma, developing websites, and creating mobile applications using Flutter. I am willing to learn new technologies, improve my technical skills, and adapt to different work environments. I am hardworking, responsible, and eager to gain experience while contributing positively to the team.
          </p>
          <div className="mt-7 flex flex-wrap gap-4">
            <a className="flex h-[50px] items-center gap-3 rounded-full bg-[#191a23] px-5 text-[13px] font-semibold text-white no-underline shadow-[0_12px_24px_rgba(32,33,43,.16)] transition-transform hover:-translate-y-0.5" href="#contact">
              Get in Touch <ArrowRight size={16} />
            </a>
            <a className="flex h-[50px] items-center rounded-full border border-[#d9d9d3] px-5 text-[13px] font-semibold text-[#30313a] no-underline transition-colors hover:bg-white" href="#projects">
              Explore My Work
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
