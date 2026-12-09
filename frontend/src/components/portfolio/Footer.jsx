import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Mail } from 'lucide-react';
import { Reveal } from '../common/Reveal';

const quickLinks = [
  { label: 'Tentang', href: '#about-section' },
  { label: 'Proyek', href: '#projects-section' },
  { label: 'Keahlian', href: '#skills-section' },
  { label: 'Pengalaman', href: '#experience-section' },
  { label: 'Kontak', href: '#contact-section' },
];

const Footer = ({ siteTitle = 'Ardiansyah Surya Pratama', socialLinks = [] }) => {
  const displayName = siteTitle.split('|')[0].trim();
  const year = new Date().getFullYear();
  const visibleSocials = socialLinks.filter(
    (item) =>
      !item.platform.toLowerCase().includes('whatsapp') && !item.url.includes('wa.me')
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800">
      <Reveal className="mx-auto max-w-7xl px-4 pt-14 pb-28 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#hero-section"
              className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white"
            >
              {displayName}
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Software Engineer & Full-Stack Developer. Membangun aplikasi web dan mobile
              yang rapi, cepat, dan mudah dirawat.
            </p>

            {visibleSocials.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {visibleSocials.map((item) => (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-white"
                  >
                    {item.platform}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
              Navigasi
            </p>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm font-medium text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
              Kolaborasi
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Terbuka untuk peluang karir, proyek freelance, dan kerja sama pengembangan
              produk digital.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href="#contact-section"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-blue-700"
              >
                <Mail className="h-3.5 w-3.5" />
                Kirim Pesan
              </a>
              <motion.button
                type="button"
                onClick={scrollToTop}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 transition-colors hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-700"
              >
                Ke Atas
                <ArrowUp className="h-3.5 w-3.5" />
              </motion.button>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {displayName}. Semua hak dilindungi.
          </p>
          <p>Dibangun dengan React, Tailwind CSS & Laravel.</p>
        </div>
      </Reveal>
    </footer>
  );
};

export default Footer;
