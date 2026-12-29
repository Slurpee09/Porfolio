import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import lccbEteapPreview from '../../assets/lccb-eteap-preview.png';
import northlinePreview from '../../assets/northline-preview.png';
import sereinPreview from '../../assets/serein-preview.jpg';

const projects = [
  { title: 'LCCB ETEEAP', category: 'Education Website', image: 'lccb-eteap', year: '2026' },
  { title: 'AgriStack', category: 'Digital Product', image: 'northline-preview', year: '2025' },
  { title: 'BinThere', category: 'Web & Mobile', image: 'serein-preview', year: '2024' },
];

export default function Project() {
  const [filter, setFilter] = useState('All');
  const filters = ['All', 'Branding', 'Product', 'Web'];
  return (
    <section className="scroll-mt-[76px] py-[110px] max-[580px]:scroll-mt-[66px] max-[580px]:pt-[76px]" id="projects">
      <div className="mx-auto w-[min(1180px,calc(100%-64px))] max-[900px]:w-[min(100%-40px,700px)] max-[580px]:w-[calc(100%-32px)]">
        <p className="mb-[34px] text-[10px] uppercase tracking-[2px] text-[#85857d]">04 — Selected work</p>
        <div className="flex items-end justify-between max-[580px]:flex-col max-[580px]:items-start max-[580px]:gap-[22px]">
          <h2 className="text-[clamp(50px,5vw,72px)] leading-[.98] max-[580px]:text-[48px] max-[580px]:tracking-[-2px]">Featured <em className="text-accent">projects.</em></h2>
          <div className="flex gap-[18px] pb-2 max-[580px]:flex-wrap">
            {filters.map((item) => (
              <button key={item} className={`border-0 bg-transparent py-1 text-xs ${filter === item ? 'border-b border-ink text-ink' : 'text-[#98988f]'}`} onClick={() => setFilter(item)}>{item}</button>
            ))}
          </div>
        </div>
        <div className="mt-[58px] grid grid-cols-2 gap-7 max-[900px]:grid-cols-1">
          {projects.map((project, index) => (
            <article className={`min-w-0 ${index === 0 ? 'col-span-2 max-[900px]:col-span-1' : ''}`} key={project.title}>
              <div className={`relative grid h-[420px] place-items-center overflow-hidden bg-[#c7bdac] max-[900px]:h-[400px] max-[580px]:h-[310px] ${index === 0 ? 'h-[520px] max-[900px]:h-[400px] max-[580px]:h-[310px]' : ''} ${project.image === 'forma' ? 'forma bg-[linear-gradient(135deg,#d4cbbb_0_55%,#aaa58e_55%)]' : project.image === 'northline' ? 'northline bg-[#9da5a0]' : project.image === 'northline-preview' ? 'bg-[#111827]' : project.image === 'serein-preview' ? 'bg-[#f1f8e9]' : project.image === 'serein' ? 'serein bg-[#c4a18f]' : 'bg-[#e7e7e7]'}`}>
                {project.image === 'lccb-eteap' || project.image === 'northline-preview' || project.image === 'serein-preview' ? (
                  <img className={`h-full w-full ${project.image === 'northline-preview' || project.image === 'serein-preview' ? 'object-contain' : 'object-cover'}`} src={project.image === 'lccb-eteap' ? lccbEteapPreview : project.image === 'northline-preview' ? northlinePreview : sereinPreview} alt={`${project.title} website preview`} loading="lazy" />
                ) : (
                  <>
                    <div className={`art-orbit relative h-[280px] w-[280px] rounded-full border border-white/70 ${project.image === 'northline' ? 'northline' : ''} ${project.image === 'serein' ? 'serein' : ''}`} />
                    <div className={`art-label absolute z-[3] font-serif text-[54px] text-white ${project.image === 'forma' ? 'text-[84px] text-[#f4efe2] max-[580px]:text-[58px]' : ''}`}>{project.title}</div>
                  </>
                )}
              </div>
              <div className="grid grid-cols-[1fr_auto_42px] items-center py-[18px] pb-2 max-[580px]:grid-cols-[1fr_auto_38px]">
                <div><h3 className="mb-[3px] font-serif text-[25px] font-normal">{project.title}</h3><p className="m-0 text-[11px] text-[#8b8b82]">{project.category}</p></div>
                <span className="text-[11px] text-[#8b8b82]">{project.year}</span>
                <button className="grid size-[38px] place-items-center rounded-full border border-line bg-transparent" aria-label={`View ${project.title}`}><ArrowUpRight size={19} /></button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}