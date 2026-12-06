import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { KitsuMark } from './KitsuMark';

export type ModalType = 'invite' | 'docs' | 'support' | null;

interface NavbarProps {
  onOpenModal: (modal: Exclude<ModalType, null>) => void;
}

export function Navbar({ onOpenModal }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleModalNav = (modal: Exclude<ModalType, null>) => {
    setMobileOpen(false);
    onOpenModal(modal);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#171717]/95 backdrop-blur-md border-b border-[#373532]'
          : 'bg-[#171717] border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Brand lockup (single-line) */}
        <a
          href="#home"
          className="flex items-center gap-2.5 text-[#F2F0ED] whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-90"
        >
          <KitsuMark className="h-6 w-6 shrink-0" />
          <span className="font-display text-lg font-semibold tracking-tight">Kitsu</span>
        </a>

        {/* Zone 2: Primary navigation links (5 concise single-line links) */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A5A19B]"
        >
          <a
            href="#home"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#F2F0ED] underline-offset-8 hover:underline decoration-[#E9A16B]/70 transition-colors duration-150"
          >
            Home
          </a>
          <a
            href="#features"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#F2F0ED] underline-offset-8 hover:underline decoration-[#E9A16B]/70 transition-colors duration-150"
          >
            Features
          </a>
          <a
            href="#commands"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#F2F0ED] underline-offset-8 hover:underline decoration-[#E9A16B]/70 transition-colors duration-150"
          >
            Commands
          </a>
          <button
            type="button"
            onClick={() => handleModalNav('docs')}
            className="cursor-pointer whitespace-nowrap shrink-0 py-1 hover:text-[#F2F0ED] underline-offset-8 hover:underline decoration-[#E9A16B]/70 transition-colors duration-150"
          >
            Documentation
          </button>
          <button
            type="button"
            onClick={() => handleModalNav('support')}
            className="cursor-pointer whitespace-nowrap shrink-0 py-1 hover:text-[#F2F0ED] underline-offset-8 hover:underline decoration-[#E9A16B]/70 transition-colors duration-150"
          >
            Support
          </button>
        </nav>

        {/* Zone 3: Single primary action (plus mobile menu toggle on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleModalNav('invite')}
            className="hidden md:inline-flex cursor-pointer items-center justify-center rounded-md bg-[#E9A16B] px-4 py-2 text-sm font-semibold text-[#171717] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#F0B487]"
          >
            Invite Kitsu
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden cursor-pointer h-11 w-11 items-center justify-center rounded-md border border-[#373532] bg-[#1E1E1E] text-[#F2F0ED] transition-colors duration-150 hover:bg-[#262626]"
          >
            {mobileOpen ? <X className="h-5 w-5" strokeWidth={1.6} /> : <Menu className="h-5 w-5" strokeWidth={1.6} />}
          </button>
        </div>
      </div>

      {/* Mobile navigation sheet */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#373532] bg-[#1E1E1E] px-6 py-5"
        >
          <div className="flex flex-col gap-1 text-base text-[#F2F0ED]">
            <a
              href="#home"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center border-b border-[#373532]/60 py-2 text-[#F2F0ED] hover:text-[#E9A16B] transition-colors"
            >
              Home
            </a>
            <a
              href="#features"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center border-b border-[#373532]/60 py-2 text-[#F2F0ED] hover:text-[#E9A16B] transition-colors"
            >
              Features
            </a>
            <a
              href="#commands"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center border-b border-[#373532]/60 py-2 text-[#F2F0ED] hover:text-[#E9A16B] transition-colors"
            >
              Commands
            </a>
            <button
              type="button"
              onClick={() => handleModalNav('docs')}
              className="flex min-h-[44px] cursor-pointer items-center border-b border-[#373532]/60 py-2 text-left text-[#F2F0ED] hover:text-[#E9A16B] transition-colors"
            >
              Documentation
            </button>
            <button
              type="button"
              onClick={() => handleModalNav('support')}
              className="flex min-h-[44px] cursor-pointer items-center py-2 text-left text-[#F2F0ED] hover:text-[#E9A16B] transition-colors"
            >
              Support
            </button>
          </div>
          <div className="mt-4 pt-2">
            <button
              type="button"
              onClick={() => handleModalNav('invite')}
              className="flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-md bg-[#E9A16B] px-5 py-2.5 text-sm font-semibold text-[#171717] transition-colors duration-150 hover:bg-[#F0B487]"
            >
              Invite Kitsu
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
