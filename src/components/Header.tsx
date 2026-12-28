'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { m as motion, AnimatePresence, LazyMotion, domAnimation } from 'framer-motion';
import { Menu, X, Github, Linkedin, Moon, Sun, FileText } from 'lucide-react';
import LogoMark from './LogoMark';

const resumeUrl = '/Gunasekaran_Selvarasu_FullStack_Resume.pdf';

const profileLinks = [
  { href: 'https://github.com/gunasekaran-selvarasu', label: "Gunasekaran's GitHub Profile (opens in new tab)", Icon: Github },
  { href: 'https://linkedin.com/in/gunasekaran-selvarasu', label: "Gunasekaran's LinkedIn Profile (opens in new tab)", Icon: Linkedin },
];

function ThemeToggle() {
  const toggleTheme = () => {
    const isDark = document.documentElement.classList.toggle('dark');
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch {
      // Storage can be blocked; the choice then lasts until the page is reloaded
    }
  };

  // Icons switch in CSS, so the right one shows before React loads
  return (
    <button type="button" onClick={toggleTheme} className="icon-btn group" aria-label="Switch between light and dark theme">
      <Moon className="h-5 w-5 transition-transform duration-300 group-hover:-rotate-12 dark:hidden" aria-hidden="true" />
      <Sun className="hidden h-5 w-5 transition-transform duration-300 group-hover:rotate-45 dark:block" aria-hidden="true" />
    </button>
  );
}

interface HeaderProps {
  activeSection: string;
}

export default function Header({ activeSection }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on Escape key or when screen is resized to desktop
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // While the drawer is open: lock page scroll and keep keyboard focus inside it
  useEffect(() => {
    if (!isOpen) return;

    const drawer = drawerRef.current;
    const menuButton = menuButtonRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    drawer?.querySelector<HTMLElement>('button')?.focus({ preventScroll: true });

    const trapFocus = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || !drawer) return;
      const focusable = drawer.querySelectorAll<HTMLElement>('a[href], button');
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', trapFocus);
    return () => {
      document.removeEventListener('keydown', trapFocus);
      document.body.style.overflow = previousOverflow;
      menuButton?.focus({ preventScroll: true });
    };
  }, [isOpen]);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Services', href: '#cloud' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);

    // If we're not on the home page, navigate to home with the hash
    if (pathname !== '/') {
      router.push('/' + href);
      return;
    }

    // On home page: smooth scroll to section
    const element = document.querySelector(href);
    if (element) {
      const offset = 80; // height of the header
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = Math.max(0, elementPosition - offset);

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (pathname !== '/') {
      router.push('/');
    }
  };

  return (
    <LazyMotion features={domAnimation} strict>
      <header
        className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-200 ${scrolled
          ? 'border-line bg-card/85 backdrop-blur-md'
          : 'border-transparent'
          }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-5 sm:gap-6 sm:px-6">
          <a
            href="/"
            onClick={handleLogoClick}
            className="group flex items-center gap-2 sm:gap-3"
            aria-label="Gunasekaran Selvarasu Portfolio Homepage"
          >
            <LogoMark className="h-11 w-auto shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6" />
            <span className="leading-tight whitespace-nowrap">
              <span className="block text-lg font-black max-sm:text-[clamp(0.6875rem,9vw_-_1.1rem,1.125rem)]">Gunasekaran Selvarasu</span>
              <span className="block text-sm text-ink-soft max-sm:text-[clamp(0.625rem,5vw_-_0.4rem,0.875rem)]">Fullstack developer</span>
            </span>
          </a>

          <nav className="hidden items-center gap-6 lg:flex xl:gap-8" aria-label="Desktop Main Navigation">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`nav-link font-medium ${isActive ? 'text-link' : 'hover:text-link'}`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />
            <a
              href={resumeUrl}
              download="Gunasekaran_Selvarasu_Resume_Fullstack.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary shine hidden! lg:inline-flex!"
              aria-label="Download Gunasekaran's Resume (PDF)"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              Resume
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsOpen(true)}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              className="icon-btn lg:hidden!"
              aria-label="Toggle navigation menu"
            >
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer: kept outside the header, whose backdrop-filter would otherwise contain fixed children */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="mobile-menu-backdrop"
            data-testid="mobile-menu-backdrop"
            onClick={() => setIsOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-black/60 lg:hidden"
            aria-hidden="true"
          />
        )}
        {isOpen && (
          <motion.div
            key="mobile-menu"
            id="mobile-menu"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed inset-y-0 left-0 z-[70] w-4/5 max-w-xs overflow-y-auto overscroll-contain bg-card lg:hidden"
          >
            <div className="flex h-20 items-center justify-between px-5">
              <span className="text-lg font-black">Menu</span>
              <button type="button" onClick={() => setIsOpen(false)} className="icon-btn" aria-label="Close navigation menu">
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            <nav className="flex flex-col px-5 pb-6" aria-label="Mobile Navigation">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.slice(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`-mx-2 rounded-xl px-3 py-3 text-lg font-medium ${isActive ? 'bg-link/10 text-link' : 'hover:bg-well'}`}
                  >
                    {link.name}
                  </a>
                );
              })}
              <a
                href={resumeUrl}
                download="Gunasekaran_Selvarasu_Resume_Fullstack.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary shine mt-6"
                aria-label="Download Gunasekaran's Resume (PDF)"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                Download resume
              </a>
              <div className="mt-4 flex gap-3">
                {profileLinks.map(({ href, label, Icon }) => (
                  <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label={label}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </LazyMotion>
  );
}
