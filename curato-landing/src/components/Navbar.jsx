import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Ecosystem', href: '#apps' },
  { label: 'Reseller Flow', href: '#workflow' },
  { label: 'Integrations', href: '#integrations' },
  { label: 'Architecture', href: '#architecture' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#dcdbd6] bg-[#fafaf9]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#"
          className="flex items-center gap-2.5 text-[#0c0806] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0c0806]"
        >
          <span className="flex h-8 w-8 items-center justify-center border border-[#0c0806] bg-[#0c0806] font-mono text-xs font-medium text-[#fafaf9]">
            C
          </span>
          <span className="flex items-baseline gap-2">
            <span className="text-lg font-semibold tracking-tight">Curato</span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#5c534d]">
              by ASAUViA
            </span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#5c534d] transition-colors hover:text-[#0c0806] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0c0806]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 border border-[#0c0806] bg-[#0c0806] px-4 py-2 text-sm font-medium text-[#fafaf9] transition-colors hover:bg-[#231b17] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0c0806]"
          >
            Request Access
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center border border-[#dcdbd6] bg-[#fafaf9] text-[#0c0806] md:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-[#dcdbd6] bg-[#fafaf9] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-[#dcdbd6]/60 py-2 text-sm font-medium text-[#0c0806]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 border border-[#0c0806] bg-[#0c0806] px-4 py-2.5 text-sm font-medium text-[#fafaf9]"
            >
              Request Access
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
