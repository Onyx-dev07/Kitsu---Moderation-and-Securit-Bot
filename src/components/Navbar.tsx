import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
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
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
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
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] sm:px-6 lg:px-10">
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
            className="hidden md:inline-flex cursor-pointer items-center justify-center rounded-md bg-[#E9A16B] px-4 py-2 text-sm font-semibold text-[#171717] whitespace-nowrap shrink-0 transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#F0B487] active:scale-[0.97]"
          >
            Invite Kitsu
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden cursor-pointer h-11 w-11 items-center justify-center rounded-md border border-[#373532] bg-[#1E1E1E] text-[#F2F0ED] transition-[background-color,transform] duration-150 hover:bg-[#262626] active:scale-[0.95]"
          >
            {mobileOpen ? <X className="h-5 w-5" strokeWidth={1.6} /> : <Menu className="h-5 w-5" strokeWidth={1.6} />}
          </button>
        </div>
      </div>

      {/* Mobile navigation sheet + backdrop */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="mobile-nav-backdrop"
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-x-0 top-16 bottom-0 z-30 bg-[#0A0A0A]/78 md:hidden"
            />
            <motion.nav
              key="mobile-nav-drawer"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-40 max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-[#373532] bg-[#1E1E1E] pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] will-change-transform md:hidden"
            >
              <div className="flex flex-col gap-1 text-base text-[#F2F0ED]">
                <a
                  href="#home"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[46px] items-center border-b border-[#373532]/60 py-2.5 text-[#F2F0ED] transition-colors active:text-[#E9A16B] hover:text-[#E9A16B]"
                >
                  Home
                </a>
                <a
                  href="#features"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[46px] items-center border-b border-[#373532]/60 py-2.5 text-[#F2F0ED] transition-colors active:text-[#E9A16B] hover:text-[#E9A16B]"
                >
                  Features
                </a>
                <a
                  href="#commands"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[46px] items-center border-b border-[#373532]/60 py-2.5 text-[#F2F0ED] transition-colors active:text-[#E9A16B] hover:text-[#E9A16B]"
                >
                  Commands
                </a>
                <button
                  type="button"
                  onClick={() => handleModalNav('docs')}
                  className="flex min-h-[46px] cursor-pointer items-center border-b border-[#373532]/60 py-2.5 text-left text-[#F2F0ED] transition-colors active:text-[#E9A16B] hover:text-[#E9A16B]"
                >
                  Documentation
                </button>
                <button
                  type="button"
                  onClick={() => handleModalNav('support')}
                  className="flex min-h-[46px] cursor-pointer items-center py-2.5 text-left text-[#F2F0ED] transition-colors active:text-[#E9A16B] hover:text-[#E9A16B]"
                >
                  Support
                </button>
              </div>
              <div className="mt-4 pt-2">
                <button
                  type="button"
                  onClick={() => handleModalNav('invite')}
                  className="flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-md bg-[#E9A16B] px-5 py-3 text-sm font-semibold text-[#171717] transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#F0B487] active:scale-[0.98]"
                >
                  Invite Kitsu
                </button>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
