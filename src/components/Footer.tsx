import { KitsuMark } from './KitsuMark';
import type { ModalType } from './Navbar';

interface FooterProps {
  onOpenModal: (modal: Exclude<ModalType, null>) => void;
}

export function Footer({ onOpenModal }: FooterProps) {
  return (
    <footer className="border-t border-[#373532] bg-[#171717]">
      <div className="mx-auto max-w-[1200px] pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] pt-12 pb-[max(3.5rem,env(safe-area-inset-bottom))] sm:px-6 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand summary */}
          <div className="md:col-span-6">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 text-[#F2F0ED] whitespace-nowrap"
            >
              <KitsuMark className="h-6 w-6 shrink-0" />
              <span className="font-display text-lg font-semibold tracking-tight">
                Kitsu
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A5A19B]">
              A multipurpose discord.js v14 bot focused on moderation, Anti-Nuke,
              AutoMod, community tools, analytics, and music—built with Components V2.
            </p>
          </div>

          {/* Navigation column */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-[#F2F0ED]">
              Navigation
            </h3>
            <ul className="mt-3 space-y-1 text-sm text-[#A5A19B] md:mt-4 md:space-y-2.5">
              <li>
                <a
                  href="#home"
                  className="inline-flex min-h-[40px] items-center transition-colors duration-150 hover:text-[#F2F0ED] md:min-h-0"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#features"
                  className="inline-flex min-h-[40px] items-center transition-colors duration-150 hover:text-[#F2F0ED] md:min-h-0"
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  href="#commands"
                  className="inline-flex min-h-[40px] items-center transition-colors duration-150 hover:text-[#F2F0ED] md:min-h-0"
                >
                  Commands
                </a>
              </li>
            </ul>
          </div>

          {/* Resources column */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-[#F2F0ED]">
              Resources
            </h3>
            <ul className="mt-3 space-y-1 text-sm text-[#A5A19B] md:mt-4 md:space-y-2.5">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('docs')}
                  className="inline-flex min-h-[40px] cursor-pointer items-center transition-colors duration-150 hover:text-[#F2F0ED] md:min-h-0"
                >
                  Documentation
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('support')}
                  className="inline-flex min-h-[40px] cursor-pointer items-center transition-colors duration-150 hover:text-[#F2F0ED] md:min-h-0"
                >
                  Support Server
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('invite')}
                  className="inline-flex min-h-[40px] cursor-pointer items-center text-[#E9A16B] transition-colors duration-150 hover:text-[#F0B487] md:min-h-0"
                >
                  Invite Link
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom quiet legal line */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#373532] pt-6 text-xs text-[#A5A19B] sm:mt-12 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Kitsu · Developed by{' '}
            <span className="text-[#F2F0ED]">Kitsu Development™</span> · ISC License
          </p>
          <p>Not affiliated with or endorsed by Discord Inc.</p>
        </div>
      </div>
    </footer>
  );
}
