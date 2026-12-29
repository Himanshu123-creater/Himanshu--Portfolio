import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_MONOGRAM, NAV_ITEMS } from '../../data/portfolioData';
import { Container } from '../ui/Container';

interface NavbarProps {
  onNavigate: (href: string) => void;
  prefersReducedMotion: boolean;
}

export function Navbar({ onNavigate, prefersReducedMotion }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileOpen(false);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleLinkClick = (href: string) => {
    setIsMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'border-b border-white/[0.08] bg-[#08090D]/80 py-3.5 backdrop-blur-xl'
          : 'bg-transparent py-6'
      }`}
    >
      <Container>
        <nav
          aria-label="Primary navigation"
          className="flex items-center justify-between"
        >
          {/* Brand */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#hero');
            }}
            className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC143C] rounded-md"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.03] font-display text-sm font-bold tracking-wider text-white transition-colors duration-300 group-hover:border-[#DC143C]/60">
              {BRAND_MONOGRAM}
              <span
                aria-hidden="true"
                className="absolute -right-0.5 -bottom-0.5 h-2 w-2 rounded-full bg-[#DC143C] shadow-[0_0_8px_#DC143C]"
              />
            </span>
            <span className="hidden font-mono-tech text-xs tracking-[0.22em] text-[#9CA3AF] uppercase transition-colors duration-300 group-hover:text-white sm:inline-block">
              Himanshu Verma
            </span>
          </a>

          {/* Desktop Links */}
          <ul className="hidden items-center gap-6 lg:flex xl:gap-8">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.href);
                  }}
                  className="group relative py-1 text-sm font-medium tracking-wide text-[#9CA3AF] transition-colors duration-300 hover:text-white focus-visible:outline-none focus-visible:text-white"
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#DC143C] transition-all duration-300 group-hover:w-full"
                  />
                </a>
              </li>
            ))}
          </ul>

          {/* Right Status Pill & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 backdrop-blur-md lg:flex">
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full bg-[#DC143C] shadow-[0_0_8px_#DC143C] ${
                  prefersReducedMotion ? '' : 'animate-pulse'
                }`}
              />
              <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[#9CA3AF] uppercase">
                AI // DEV
              </span>
            </div>

            <button
              type="button"
              onClick={() => setIsMobileOpen((prev) => !prev)}
              aria-expanded={isMobileOpen}
              aria-label={isMobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#F4F4F6] transition-colors hover:border-[#DC143C]/60 hover:text-white lg:hidden cursor-pointer"
            >
              {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {isMobileOpen && (
          <div className="mt-4 rounded-2xl border border-white/10 bg-[#0E1017]/95 p-5 backdrop-blur-2xl lg:hidden">
            <ul className="flex flex-col gap-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.href);
                    }}
                    className="flex items-center justify-between rounded-xl px-3 py-2.5 text-base font-medium text-[#9CA3AF] transition-colors hover:bg-white/[0.04] hover:text-white"
                  >
                    <span>{item.label}</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#DC143C]/70" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Container>
    </header>
  );
}
