import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  isRegistered: boolean;
  onReserveClick: () => void;
}

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#curriculum', label: 'Curriculum' },
  { href: '#host', label: 'Host' },
  { href: '#questions', label: 'Questions' },
];

export function Header({ isRegistered, onReserveClick }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleAction = () => {
    setMobileOpen(false);
    onReserveClick();
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F7F6F3]/95 backdrop-blur-md border-b border-[#E2DED6]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-[1.5rem] font-semibold tracking-[-0.015em] text-[#171614] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A35212] rounded-sm"
        >
          Veddic Vibe
        </a>

        {/* Zone 2: Four concise single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-[14px] font-medium text-[#56524B]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#171614] hover:underline underline-offset-4 decoration-[#A35212]/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A35212] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={onReserveClick}
            className="whitespace-nowrap shrink-0 min-h-[40px] px-5 py-2 text-[14px] font-medium bg-[#171614] text-[#F7F6F3] rounded-sm hover:bg-[#A35212] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A35212] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F6F3]"
          >
            {isRegistered ? 'View Your Pass' : 'Reserve Seat'}
          </button>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] -mr-2 text-[#171614] rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A35212]"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E2DED6] bg-[#F7F6F3] px-5 py-4 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-3 text-[15px] font-medium text-[#171614] border-b border-[#E2DED6]/70 last:border-b-0"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3">
            <button
              type="button"
              onClick={handleAction}
              className="w-full min-h-[44px] px-5 py-2.5 text-[14px] font-medium bg-[#171614] text-[#F7F6F3] rounded-sm hover:bg-[#A35212] transition-colors cursor-pointer"
            >
              {isRegistered ? 'View Your Pass' : 'Reserve Free Seat'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
