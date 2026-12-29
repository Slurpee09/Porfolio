import React from 'react';

const timeline = [
  { year: '2026  — Present', title: 'La Consolacion College Bacolod', place: 'Bacolod City', detail: 'Current Study' },
  { year: '2016 — 2020', title: 'Rafael B. Lacson Memorial High School', place: 'Talisay City', detail: 'Senior High School & Junior High School' },
  { year: '2014 — 2016', title: 'Tayabas Elementary School', place: 'Talisay City', detail: 'Elementary' },
];

export default function Education() {
  return (
    <section className="scroll-mt-[76px] bg-[#e7e2d6] py-[110px] max-[580px]:scroll-mt-[66px] max-[580px]:pt-[76px]" id="education">
      <div className="mx-auto grid w-[min(1180px,calc(100%-64px))] grid-cols-[.65fr_1fr] gap-20 max-[900px]:w-[min(100%-40px,700px)] max-[900px]:grid-cols-1 max-[900px]:gap-10 max-[580px]:w-[calc(100%-32px)]">
        <div className="education-intro">
          <p className="mb-[34px] text-[10px] uppercase tracking-[2px] text-[#85857d]">03 — My journey</p>
          <h2 className="text-[clamp(50px,5vw,72px)] leading-[.98] max-[580px]:text-[48px] max-[580px]:tracking-[-2px]">My <em className="text-accent">Education.</em></h2>
        </div>
        <div className="border-t border-line">
          {timeline.map((item) => (
            <article className="grid grid-cols-[140px_1fr] border-b border-line py-7 max-[580px]:grid-cols-1 max-[580px]:gap-3" key={item.title}>
              <time className="pt-[5px] text-[11px] text-[#85857d]">{item.year}</time>
              <div>
                <h3 className="mb-1 font-serif text-2xl font-normal">{item.title}</h3>
                <span className="text-xs text-[#686860]">{item.place}</span>
                <p className="mt-3 text-xs text-[#85857d]">{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}