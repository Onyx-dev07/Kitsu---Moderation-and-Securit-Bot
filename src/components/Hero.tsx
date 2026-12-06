import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onInvite: () => void;
}

export function Hero({ onInvite }: HeroProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#373532] bg-[#171717]"
    >
      {/* Subtle architectural dot texture */}
      <div
        aria-hidden="true"
        className="kitsu-grid-bg pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black_35%,transparent_100%)]"
      />

      {/* Full-bleed Naruto & Kitsu fox crest background layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Desktop & tablet right-anchored Naruto backdrop + centered orange glow */}
        <motion.div
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="hidden md:flex absolute inset-y-0 right-0 w-[54%] lg:w-[46%] items-center justify-center pr-4 lg:pr-8 pb-6"
        >
          <div className="relative flex h-full max-h-[450px] items-center justify-center">
            {/* Warm soft-orange ambient glow locked dead-center behind Naruto */}
            <div
              className="pointer-events-none absolute -inset-24"
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, rgba(233, 161, 107, 0.36) 0%, rgba(56, 43, 34, 0.36) 40%, rgba(23, 23, 23, 0) 70%)',
              }}
            />

            <SafeImage
              src="/assets/kitsu-naruto-clean.png"
              alt=""
              fallbackLabel="Kitsu"
              eager
              className="relative h-full max-h-[450px] w-auto object-contain opacity-95 [mask-image:linear-gradient(to_bottom,black_76%,transparent_100%)]"
            />
          </div>
        </motion.div>

        {/* Measured horizontal scrim guaranteeing crisp text readability on the left */}
        <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#171717] via-[#171717]/86 via-44% to-transparent" />
        {/* Bottom edge settle */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#171717] to-transparent" />
      </div>

      <div className="relative mx-auto max-w-[1200px] pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] py-12 sm:px-6 sm:py-24 lg:px-10 lg:py-28">
        <div className="max-w-2xl">
          {/* Clean unboxed metadata lead-in */}
          <p className="flex flex-wrap items-center gap-2.5 text-sm font-medium text-[#E9A16B]">
            <span>Moderation</span>
            <span aria-hidden="true" className="text-[#77736E]">·</span>
            <span>Anti-Nuke</span>
            <span aria-hidden="true" className="text-[#77736E]">·</span>
            <span>AutoMod</span>
          </p>

          <h1 className="mt-4 font-display text-[clamp(2.15rem,4.4vw,3.8rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#F2F0ED] sm:mt-5">
            Your Discord. Your Rules. Your Protection.
          </h1>

          <p className="mt-5 max-w-[54ch] text-base leading-[1.68] text-[#A5A19B] sm:mt-6 sm:text-[1.0625rem]">
            Meet Kitsu — your all-in-one Discord companion for smarter moderation,
            advanced server protection, and automated security. Keep your community
            organized, protected, and under control.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <button
              type="button"
              onClick={onInvite}
              className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#E9A16B] px-6 py-3 text-sm font-semibold text-[#171717] whitespace-nowrap shrink-0 transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#F0B487] active:scale-[0.98] sm:min-h-[46px] sm:w-auto"
            >
              <span>Invite Kitsu</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
            </button>

            <a
              href="#features"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md border border-[#373532] bg-[#1E1E1E]/95 px-6 py-3 text-sm font-medium text-[#F2F0ED] whitespace-nowrap shrink-0 transition-[background-color,border-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#262626] hover:border-[#4A4743] active:scale-[0.98] sm:min-h-[46px] sm:w-auto"
            >
              <span>Explore Features</span>
              <ArrowDownRight className="h-4 w-4 text-[#A5A19B]" strokeWidth={1.75} />
            </a>
          </div>

          {/* Mobile inline Naruto artwork centered in the soft-orange glow */}
          <div className="mt-8 overflow-hidden rounded-lg border border-[#373532] bg-[#1E1E1E] pt-5 md:hidden">
            <div
              className="relative flex justify-center px-4"
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, rgba(233, 161, 107, 0.28) 0%, rgba(30, 30, 30, 0) 70%)',
              }}
            >
              <SafeImage
                src="/assets/kitsu-naruto-clean.png"
                alt="Naruto artwork for Kitsu"
                fallbackLabel="Kitsu"
                eager
                className="max-h-64 w-auto object-contain sm:max-h-72"
              />
            </div>
          </div>

          {/* Quiet unboxed capability summary row */}
          <div className="mt-8 border-t border-[#373532] pt-5 sm:mt-14">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[#A5A19B]">
              <span>Prefix (,) &amp; slash (/) commands</span>
              <span aria-hidden="true" className="hidden sm:inline text-[#77736E]">·</span>
              <span>Components V2 interface</span>
              <span aria-hidden="true" className="hidden sm:inline text-[#77736E]">·</span>
              <span>Per-server localization</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
