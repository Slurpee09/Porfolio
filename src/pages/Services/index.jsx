import React from 'react';
import { ArrowUpRight, Code2, PenTool, Smartphone } from 'lucide-react';

const services = [
  {
    icon: PenTool,
    category: 'Design',
    title: 'UI/UX Design',
    description: 'User-centered flows, wireframes, and Figma prototypes that make digital products clear and easy to navigate.',
    tags: ['Figma', 'Wireframes', 'Prototypes'],
  },
  {
    icon: Code2,
    category: 'Web',
    title: 'Website Development',
    description: 'Responsive websites with clear interfaces, thoughtful layouts, and reliable front-end implementation.',
    tags: ['Responsive', 'Frontend', 'Web'],
  },
  {
    icon: Smartphone,
    category: 'Mobile',
    title: 'Mobile App Development',
    description: 'Cross-platform mobile applications built with Flutter and designed around intuitive, easy-to-use screens.',
    tags: ['Flutter', 'Mobile UI', 'Cross-platform'],
  },
];

const techStack = [
  { name: 'React', category: 'Frontend library' },
  { name: 'JavaScript', category: 'Programming language' },
  { name: 'HTML', category: 'Web structure' },
  { name: 'CSS', category: 'Visual styling' },
  { name: 'XAMPP', category: 'Local development' },
  { name: 'Figma', category: 'UI/UX design' },
  { name: 'Vercel', category: 'Deployment platform' },
];

function TechLogo({ name, size = 20 }) {
  const props = { width: size, height: size, viewBox: '0 0 24 24', 'aria-hidden': true };

  switch (name) {
    case 'React':
      return <svg {...props}><g fill="none" stroke="#149eca" strokeWidth="1.5"><ellipse cx="12" cy="12" rx="10" ry="3.8" /><ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(120 12 12)" /></g><circle cx="12" cy="12" r="1.7" fill="#149eca" /></svg>;
    case 'JavaScript':
      return <svg {...props}><rect x="1" y="1" width="22" height="22" rx="2" fill="#f7df1e" /><text x="4" y="17" fill="#111" fontSize="9" fontWeight="700">JS</text></svg>;
    case 'HTML':
      return <svg {...props}><path fill="#e34f26" d="M3 2h18l-1.6 18L12 22l-7.4-2z" /><text x="7" y="16" fill="white" fontSize="11" fontWeight="700">5</text></svg>;
    case 'CSS':
      return <svg {...props}><path fill="#1572b6" d="M3 2h18l-1.6 18L12 22l-7.4-2z" /><text x="7" y="16" fill="white" fontSize="11" fontWeight="700">3</text></svg>;
    case 'XAMPP':
      return <svg {...props}><path fill="#FB7A24" d="M16.792 11.923c.113.043.226.079.334.128.45.203.715.553.748 1.044.041.634.044 1.271.002 1.905-.049.732-.725 1.292-1.483 1.271-.735-.021-1.369-.62-1.397-1.341-.017-.441-.003-.884-.006-1.326-.001-.239-.003-.242-.245-.243-1.363-.001-2.726.008-4.089-.003-.888-.007-1.421.482-1.471 1.46-.019.38-.1.727-.357 1.018-.397.451-.898.601-1.472.466-.554-.131-.867-.522-1.035-1.048-.117-.367-.056-.737.012-1.094.341-1.797 1.366-3.006 3.125-3.555.357-.112.731-.166 1.105-.166.94.001 1.881.001 2.821-.001.128 0 .257-.012.385-.021.702-.051 1.166-.511 1.22-1.352.004-.064 0-.129.001-.193.011-.788.605-1.396 1.393-1.425.787-.029 1.438.527 1.493 1.318.076 1.083-.265 2.046-.913 2.907-.062.082-.146.147-.173.27ZM8.249 10.436c-.258-.008-.571.018-.882-.035-.536-.09-.876-.39-1.02-.916-.157-.573-.097-1.097.351-1.525.456-.434.996-.56 1.587-.315.52.216.859.731.89 1.293.025.444.003.89.007 1.334.001.116-.043.167-.161.165-.24-.003-.479-.001-.772-.001ZM21.682 0H2.318C1.102 0 .116.986.116 2.202v19.317C.116 22.889 1.227 24 2.597 24h18.807c1.37 0 2.481-1.111 2.481-2.481V2.202C23.884.986 22.898 0 21.682 0Zm-1.557 12.473c.519.804.733 1.69.677 2.657-.108 1.886-1.413 3.474-3.25 3.916-2.585.623-4.566-.923-5.233-2.794-.109-.304-.16-.622-.224-.985-.068.414-.115.789-.264 1.134-.697 1.617-1.884 2.603-3.665 2.799-2.104.232-4.048-1.067-4.632-3.084-.25-.863-.175-1.747-.068-2.625.08-.653.321-1.268.632-1.848.057-.106.057-.184-.01-.285-.561-.845-.779-1.777-.7-2.784.042-.539.172-1.054.417-1.536.715-1.412 2.285-2.611 4.388-2.412 1.849.175 3.562 1.77 3.83 3.564.013.09.039.178.068.311.044-.241.076-.439.118-.636.344-1.63 1.94-3.335 4.201-3.357 2.292-.021 3.99 1.776 4.31 3.446.17.888.089 1.776-.103 2.663-.112.517-.31 1.008-.524 1.492-.051.136-.042.236.04.364Z" /></svg>;
    case 'Figma':
      return <svg {...props}><path fill="#f24e1e" d="M7 2h5v6H7a3 3 0 1 1 0-6Z" /><path fill="#ff7262" d="M12 2h5a3 3 0 1 1 0 6h-5z" /><path fill="#a259ff" d="M7 8h5v6H7a3 3 0 1 1 0-6Z" /><circle cx="15" cy="11" r="3" fill="#1abcfe" /><path fill="#0acf83" d="M7 14h5v3a3 3 0 1 1-5 0z" /></svg>;
    case 'Vercel':
      return <svg {...props}><path fill="#111" d="M12 2 23 21H1z" /></svg>;
    default:
      return null;
  }
}

function TechCard({ name, category }) {
  return (
    <article className="relative flex h-[120px] w-[260px] shrink-0 items-start rounded-[22px] border border-white/80 bg-white/75 p-5 shadow-[0_8px_24px_rgba(23,23,19,.045)] max-[580px]:w-[240px] max-[580px]:p-4">
      <div className="flex items-center gap-4">
        <span className="grid size-[56px] shrink-0 place-items-center rounded-[20px] bg-white shadow-[0_8px_24px_rgba(23,23,19,.08)]">
          <TechLogo name={name} size={28} />
        </span>
        <div>
          <h4 className="text-base font-semibold tracking-[-.04em] text-ink">{name}</h4>
          <p className="mt-2 text-xs text-[#777a74]">{category}</p>
        </div>
      </div>
      <span className="absolute bottom-4 left-5 right-5 h-px bg-line max-[580px]:left-4 max-[580px]:right-4" aria-hidden="true" />
    </article>
  );
}

export default function Services() {
  return (
    <section className="scroll-mt-[76px] bg-[#f5f4ef] py-[48px] max-[900px]:py-[44px] max-[580px]:scroll-mt-[66px] max-[580px]:py-[40px]" id="services">
      <div className="mx-auto w-[min(1180px,calc(100%-64px))] max-[900px]:w-[min(100%-40px,700px)] max-[580px]:w-[calc(100%-32px)]">
        <div className="mx-auto flex max-w-[760px] flex-col items-center text-center">
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[.22em] text-[#737b4c]">What I offer</p>
          <h2 className="text-[clamp(48px,5.2vw,68px)] leading-[1.02] max-[580px]:text-[42px]">
            Services for <em className="text-[#737b4c]">your ideas.</em>
          </h2>
          <p className="mt-5 max-w-[560px] leading-[1.8] text-[#73766f]">
            From an early design concept to a responsive website or mobile app, I can help bring your digital project to life.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-3 gap-6 max-[900px]:grid-cols-1">
          {services.map(({ icon: Icon, category, title, description, tags }) => (
            <article className="group flex min-h-[370px] flex-col items-center rounded-[20px] border border-line bg-white p-6 text-center shadow-[0_8px_24px_rgba(23,23,19,.035)] transition-[border-color,box-shadow] hover:border-[#737b4c]/50 hover:shadow-[0_14px_32px_rgba(23,23,19,.07)] max-[900px]:min-h-0 max-[580px]:p-5" key={title}>
              <div className="flex flex-col items-center">
                <span className="grid size-12 place-items-center rounded-2xl bg-[#737b4c]/10 text-[#737b4c]">
                  <Icon size={23} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span className="mt-4 text-[10px] font-semibold uppercase tracking-[.16em] text-[#85857d]">{category}</span>
              </div>
              <h3 className="mt-6 min-h-[50px] w-full font-serif text-[25px] font-normal leading-tight text-ink">{title}</h3>
              <p className="mt-3 max-w-[330px] text-sm leading-[1.75] text-[#686860]">{description}</p>
              <div className="mt-auto w-full pt-6">
                <ul className="flex flex-wrap justify-center gap-3 p-0">
                  {tags.map((tag) => (
                    <li className="list-none px-1 py-2 font-mono text-[9px] font-normal uppercase tracking-[.12em] text-[#686860]" key={tag}>{tag}</li>
                  ))}
                </ul>
                <div className="mt-4 w-full border-t border-line pt-5">
                  <a className="inline-flex text-ink no-underline group-hover:text-[#737b4c]" href="#contact" aria-label={`Discuss ${title}`}>
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-20 max-[580px]:mt-14">
          <div className="mb-6 flex items-center gap-4">
            <span className="h-7 w-[2px] bg-[#737b4c]" aria-hidden="true" />
            <h3 className="text-[11px] font-semibold uppercase tracking-[.2em] text-ink">Tech Stack</h3>
          </div>
          <div className="tech-carousel-viewport" role="region" aria-label="Technology stack carousel">
            <div className="tech-carousel-track">
              <div className="tech-carousel-group">
                {techStack.map(({ name, category }) => (
                  <TechCard key={name} name={name} category={category} />
                ))}
              </div>
              <div className="tech-carousel-group" aria-hidden="true">
                {techStack.map(({ name, category }) => (
                  <TechCard key={name} name={name} category={category} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
