import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';

const NAV_ITEMS = [
  {
    id: 'work',
    label: 'Work',
    count: String(PROJECTS.length).padStart(2, '0'),
    href: '#work',
  },
  { id: 'capabilities', label: 'Capabilities', href: '#capabilities' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [supportsNativeScrollspy] = useState(
    () => typeof CSS !== 'undefined' && CSS.supports('scroll-target-group: auto')
  );
  const [activeId, setActiveId] = useState(() => (supportsNativeScrollspy ? '' : 'work'));
  const [menuOpen, setMenuOpen] = useState(false);
  const popoverRef = useRef(null);

  // Scrollspy: mirror native :target-current into aria-current, or run IntersectionObserver fallback
  useEffect(() => {
    if (supportsNativeScrollspy) {
      const syncAriaCurrent = () => {
        const currentLink = document.querySelector('.scrollspy-nav a:target-current');
        const href = currentLink?.getAttribute('href') || '';
        setActiveId(href.startsWith('#') ? href.slice(1) : '');
      };
      syncAriaCurrent();
      document.addEventListener('scrollend', syncAriaCurrent, { passive: true });
      return () => document.removeEventListener('scrollend', syncAriaCurrent);
    }

    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (sections.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [supportsNativeScrollspy]);

  // Sync popover open/close state with native popover toggle events
  useEffect(() => {
    const el = popoverRef.current;
    if (!el) return undefined;

    const handleToggle = (e) => {
      setMenuOpen(e.newState === 'open');
    };

    el.addEventListener('toggle', handleToggle);
    return () => el.removeEventListener('toggle', handleToggle);
  }, []);

  const handleMobileNavClick = () => {
    const el = popoverRef.current;
    if (el && typeof el.hidePopover === 'function') {
      try {
        el.hidePopover();
      } catch {
        setMenuOpen(false);
      }
    } else {
      setMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-nav)] backdrop-blur-md transition-colors">
      <a
        href="#main-content"
        className="visually-hidden fixed left-4 top-3 z-50 rounded-full bg-[var(--btn-solid-bg)] px-4 py-2 font-mono text-xs font-medium text-[var(--btn-solid-text)] shadow-lg"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Left: Status Pill Indicator */}
        <div className="flex min-w-0 items-center">
          <div className="inline-flex min-h-[34px] items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1 font-mono text-[11px] font-medium tracking-tight text-[var(--text-primary)] sm:px-3.5 sm:text-xs">
            <span className="relative flex h-2 w-2 shrink-0 items-center justify-center" aria-hidden="true">
              <span className="status-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-500" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
            </span>
            <span className="truncate">{PROFILE.status}</span>
          </div>
        </div>

        {/* Center Links (Desktop) */}
        <nav className="scrollspy-nav hidden items-center gap-7 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isCurrent = activeId === item.id;
            const fallbackClass = !supportsNativeScrollspy && isCurrent ? 'target-current' : '';
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isCurrent ? 'true' : undefined}
                className={`scrollspy-link inline-flex items-baseline gap-1 py-1 text-sm font-medium transition-colors ${fallbackClass} ${
                  isCurrent ? 'text-[var(--text-primary)]' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span>{item.label}</span>
                {item.count && (
                  <span className="font-mono text-[11px] opacity-70">[{item.count}]</span>
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2.5">
          <a
            href="#contact"
            className="hidden min-h-[40px] items-center gap-1.5 rounded-full bg-[var(--btn-solid-bg)] px-4 py-2 text-xs font-semibold tracking-tight text-[var(--btn-solid-text)] transition-colors hover:bg-[var(--btn-solid-hover)] sm:inline-flex sm:text-sm"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          {/* Mobile Popover Trigger */}
          <button
            type="button"
            popoverTarget="mobile-nav-menu"
            popoverTargetAction="toggle"
            aria-controls="mobile-nav-menu"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] md:hidden cursor-pointer"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          {/* Native Popover Mobile Navigation */}
          <nav
            id="mobile-nav-menu"
            ref={popoverRef}
            popover="auto"
            aria-label="Mobile"
            className="mobile-nav-popover fixed inset-x-4 top-16 m-0 w-auto rounded-2xl border border-[#262626] bg-[#0a0a0a] p-4 text-white shadow-2xl md:hidden"
          >
            <ul className="flex flex-col divide-y divide-[#262626]">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={handleMobileNavClick}
                    className="flex min-h-[44px] items-center justify-between py-2.5 text-sm font-medium text-neutral-200 hover:text-white"
                  >
                    <span>{item.label}</span>
                    {item.count && (
                      <span className="font-mono text-xs text-neutral-400">[{item.count}]</span>
                    )}
                  </a>
                </li>
              ))}
              <li className="pt-3">
                <a
                  href="#contact"
                  onClick={handleMobileNavClick}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-[#0a0a0a]"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
