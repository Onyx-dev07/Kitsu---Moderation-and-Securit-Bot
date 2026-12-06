import { ArrowUpRight } from 'lucide-react';
import { KitsuMark } from './KitsuMark';

interface FinalCtaProps {
  onInvite: () => void;
  onOpenDocs: () => void;
}

export function FinalCta({ onInvite, onOpenDocs }: FinalCtaProps) {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="bg-[#171717] py-16 sm:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-lg border border-[#373532] bg-[#1E1E1E] px-6 py-12 sm:px-14 sm:py-20">
          <div
            aria-hidden="true"
            className="kitsu-grid-bg pointer-events-none absolute inset-0 opacity-30"
          />

          <div className="relative mx-auto flex max-w-2xl flex-col items-center text-center">
            <KitsuMark className="h-11 w-11" />

            <h2
              id="final-cta-heading"
              className="mt-6 font-display text-[clamp(1.85rem,3.4vw,2.9rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-[#F2F0ED]"
            >
              Give Your Server the Protection It Deserves.
            </h2>

            <p className="mt-4 max-w-[52ch] text-base leading-[1.68] text-[#A5A19B]">
              Bring smarter moderation, automated protection, and better server management
              to your Discord community with Kitsu.
            </p>

            <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:mt-9 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-4">
              <button
                type="button"
                onClick={onInvite}
                className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#E9A16B] px-7 py-3 text-sm font-semibold text-[#171717] whitespace-nowrap shrink-0 transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#F0B487] active:scale-[0.98] sm:w-auto"
              >
                <span>Invite Kitsu</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
              </button>

              <button
                type="button"
                onClick={onOpenDocs}
                className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-md border border-[#373532] bg-[#262626] px-6 py-3 text-sm font-medium text-[#F2F0ED] whitespace-nowrap shrink-0 transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#2D2D2D] active:scale-[0.98] sm:w-auto"
              >
                Read Documentation
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
