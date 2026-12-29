import React, { useEffect, useState } from 'react';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Education from './pages/Education';
import Project from './pages/Project';
import Contact from './pages/Contact';
import { Menu, Moon, Sun, X } from 'lucide-react';
import joeyLogo from './assets/joey-logo.svg';

const navItems = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Services', 'services'],
  ['Education', 'education'],
  ['Projects', 'projects'],
  ['Contact', 'contact'],
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'light');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const sections = navItems.map(([, id]) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id));
      },
      { rootMargin: '-35% 0px -55%', threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <>
      <header className="site-header fixed inset-x-0 top-0 z-50 h-[76px] border-b border-line bg-[rgba(243,240,232,0.92)] backdrop-blur-[14px] max-[580px]:h-[66px]">
        <nav className="mx-auto flex h-full w-[min(1180px,calc(100%-64px))] items-center justify-between max-[900px]:w-[min(100%-40px,700px)] max-[580px]:w-[calc(100%-32px)]" aria-label="Main navigation">
          <button className="border-0 bg-transparent p-0" onClick={() => goTo('home')} aria-label="Go to home">
            <img className="h-[34px] w-[84px]" src={joeyLogo} alt="" />
          </button>
          <div className={`flex items-center gap-7 max-[900px]:fixed max-[900px]:inset-x-0 max-[900px]:top-[76px] max-[900px]:flex-col max-[900px]:items-stretch max-[900px]:gap-0 max-[900px]:border-b max-[900px]:border-line max-[900px]:bg-paper max-[900px]:px-5 max-[900px]:pb-5 max-[900px]:pt-3 max-[580px]:top-[66px] ${menuOpen ? 'max-[900px]:flex' : 'max-[900px]:hidden'}`}>
            {navItems.map(([label, id]) => (
              <button
                key={id}
                className={`relative border-0 bg-transparent py-7 text-[13px] text-[#77766f] max-[900px]:w-full max-[900px]:py-3 max-[900px]:text-left ${active === id ? 'text-ink after:absolute after:inset-x-0 after:bottom-[18px] after:h-0.5 after:bg-accent after:content-[\'\'] max-[900px]:after:hidden' : ''}`}
                onClick={() => goTo(id)}
              >
                {label}
              </button>
            ))}
          </div>
          <button
            className="grid size-10 shrink-0 place-items-center rounded-full border border-line bg-transparent text-ink transition-colors hover:bg-black/5 max-[900px]:ml-auto max-[900px]:mr-3"
            onClick={() => setTheme((current) => current === 'light' ? 'dark' : 'light')}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            aria-pressed={theme === 'dark'}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <button className="hidden border-0 bg-transparent text-ink max-[900px]:grid" onClick={() => setMenuOpen((value) => !value)} aria-label="Toggle menu">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>

      <main>
        <Home />
        <About />
        <Services />
        <Education />
        <Project />
        <Contact />
      </main>
    </>
  );
}
