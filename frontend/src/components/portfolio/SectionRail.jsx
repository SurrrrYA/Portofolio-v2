import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const sections = [
  { id: 'hero-section', label: 'Home' },
  { id: 'about-section', label: 'Tentang' },
  { id: 'projects-section', label: 'Proyek' },
  { id: 'skills-section', label: 'Keahlian' },
  { id: 'certificates-section', label: 'Sertifikat' },
  { id: 'experience-section', label: 'Pengalaman' },
  { id: 'contact-section', label: 'Kontak' },
];

const SectionRail = () => {
  const [active, setActive] = useState('hero-section');

  useEffect(() => {
    const elements = sections
      .map((section) => document.getElementById(section.id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const handleClick = (event, id) => {
    event.preventDefault();
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      aria-label="Navigasi section"
      className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 xl:flex"
    >
      {sections.map((section) => {
        const isActive = active === section.id;
        return (
          <a
            key={section.id}
            href={`#${section.id}`}
            onClick={(event) => handleClick(event, section.id)}
            className="group flex items-center justify-end gap-3"
          >
            <span
              className={`text-[10px] font-semibold uppercase tracking-[0.18em] transition-all duration-300 ${
                isActive
                  ? 'text-slate-900 opacity-100 dark:text-white'
                  : 'text-slate-400 opacity-0 group-hover:opacity-100 dark:text-slate-500'
              }`}
            >
              {section.label}
            </span>

            <span className="relative flex h-3 w-3 items-center justify-center">
              {isActive && (
                <motion.span
                  layoutId="section-rail-active"
                  className="absolute inset-0 rounded-full bg-blue-600 dark:bg-blue-500"
                  transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                />
              )}
              <span
                className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                  isActive
                    ? 'bg-white'
                    : 'bg-slate-300 group-hover:bg-blue-500 dark:bg-slate-700 dark:group-hover:bg-blue-400'
                }`}
              />
            </span>
          </a>
        );
      })}
    </nav>
  );
};

export default SectionRail;
