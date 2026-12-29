import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import joeyLogoLight from '../../assets/joey-logo-light.svg';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const email = 'hello@joeyabundiente10@gmail.com';

  const copyEmail = async () => {
    await navigator.clipboard?.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section className="scroll-mt-[76px] bg-ink pt-[110px] text-white max-[580px]:scroll-mt-[66px] max-[580px]:pt-[76px]" id="contact">
      <div className="mx-auto grid w-[min(1180px,calc(100%-64px))] grid-cols-[1fr_.75fr] items-end gap-[100px] max-[900px]:w-[min(100%-40px,700px)] max-[900px]:grid-cols-1 max-[900px]:gap-10 max-[580px]:w-[calc(100%-32px)] max-[580px]:gap-7">
        <div className="contact-copy">
          <p className="mb-[34px] text-[10px] uppercase tracking-[2px] text-[#aaa99f]">05 — Get in touch</p>
          <h2 className="text-[clamp(50px,5vw,72px)] leading-[.98] max-[580px]:text-[48px] max-[580px]:tracking-[-2px]">Have a project?<br /><em className="text-[#c97863]">Let’s make it real.</em></h2>
          <p className="max-w-[430px] leading-[1.7] text-[#aaa99f]">I’m currently available for select freelance projects and collaborations.</p>
        </div>
        <div className="border border-white/10 bg-[#24241f] p-7">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex flex-col gap-[5px]"><span className="text-[11px] text-[#999990]">Email me at</span><strong className="font-serif text-xl font-normal">{email}</strong></div>
            <button className="grid size-10 place-items-center rounded-full border border-white/10 bg-transparent text-white" onClick={copyEmail} aria-label="Copy email">
              {copied ? <Check size={19} /> : <Copy size={19} />}
            </button>
          </div>
          <a className="flex h-[52px] items-center justify-between bg-warm-white px-[18px] text-[13px] text-ink no-underline" href={`mailto:${email}`}>
            Start a conversation <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
      <footer className="mx-auto mt-[90px] grid h-[110px] w-[min(1180px,calc(100%-64px))] grid-cols-3 items-center border-t border-white/10 max-[900px]:w-[min(100%-40px,700px)] max-[580px]:w-[calc(100%-32px)] max-[580px]:grid-cols-[1fr_auto]">
        <button className="border-0 bg-transparent p-0 text-left" onClick={() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })} aria-label="Go to home"><img className="h-[34px] w-[84px]" src={joeyLogoLight} alt="" /></button>
        <p className="text-center text-[11px] text-[#85857d] max-[580px]:hidden">© 2026 Joey Abundiente. All rights reserved.</p>
        <div className="flex justify-end gap-5"><a className="text-[11px] text-[#aaa99f] no-underline" href="https://web.facebook.com/ghipy09" target="_blank" rel="noreferrer">Facebook</a><a className="text-[11px] text-[#aaa99f] no-underline" href="https://instagram.com/" target="_blank" rel="noreferrer">Instagram</a><a className="text-[11px] text-[#aaa99f] no-underline" href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a></div>
      </footer>
    </section>
  );
}