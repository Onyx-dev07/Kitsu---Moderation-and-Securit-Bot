import { KitsuMark } from './KitsuMark';
import type { ModalType } from './Navbar';

interface FooterProps {
  onOpenModal: (modal: Exclude<ModalType, null>) => void;
}

export function Footer({ onOpenModal }: FooterProps) {
  return (
    <footer className="border-t border-[#373532] bg-[#171717]">
      <div className="mx-auto max-w-[1200px] px-6 py-14 lg:px-10 lg:py-16">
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
            <ul className="mt-4 space-y-2.5 text-sm text-[#A5A19B]">
              <li>
                <a
                  href="#home"
                  className="transition-colors duration-150 hover:text-[#F2F0ED]"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#features"
                  className="transition-colors duration-150 hover:text-[#F2F0ED]"
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  href="#commands"
                  className="transition-colors duration-150 hover:text-[#F2F0ED]"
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
            <ul className="mt-4 space-y-2.5 text-sm text-[#A5A19B]">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('docs')}
                  className="cursor-pointer transition-colors duration-150 hover:text-[#F2F0ED]"
                >
                  Documentation
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('support')}
                  className="cursor-pointer transition-colors duration-150 hover:text-[#F2F0ED]"
                >
                  Support Server
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('invite')}
                  className="cursor-pointer text-[#E9A16B] transition-colors duration-150 hover:text-[#F0B487]"
                >
                  Invite Link
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom quiet legal line */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#373532] pt-6 text-xs text-[#A5A19B] sm:flex-row sm:items-center">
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
