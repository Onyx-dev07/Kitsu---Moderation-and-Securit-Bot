import { useState } from 'react';
import { Hash, ShieldCheck } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { AUTOMOD_FEATURES, AUTOMOD_SCENARIOS } from '../data/kitsuData';
import { KitsuMark } from './KitsuMark';

export function AutoModSection() {
  const [selectedId, setSelectedId] = useState<string>(AUTOMOD_SCENARIOS[0].id);
  const scenario =
    AUTOMOD_SCENARIOS.find((item) => item.id === selectedId) ??
    AUTOMOD_SCENARIOS[0];

  return (
    <section
      id="automod"
      aria-labelledby="automod-heading"
      className="border-b border-[#373532] bg-[#171717] py-16 sm:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-10">
        {/* Top split: Preview left, editorial lead right */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Discord AutoMod interception preview */}
          <div className="order-2 lg:order-1 lg:col-span-6">
            <div className="flex flex-col gap-2.5 pb-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
              <span className="text-xs font-medium text-[#A5A19B]">
                Filter preview
              </span>
              <div
                role="tablist"
                aria-label="AutoMod filter examples"
                className="no-scrollbar flex max-w-full items-center gap-1 overflow-x-auto rounded-md border border-[#373532] bg-[#1E1E1E] p-1"
              >
                {AUTOMOD_SCENARIOS.map((item) => {
                  const isActive = item.id === scenario.id;
                  return (
                    <button
                      key={item.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => setSelectedId(item.id)}
                      className={`relative min-h-[40px] sm:min-h-0 cursor-pointer rounded px-3.5 py-2 sm:px-3 sm:py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-[color,transform] duration-150 active:scale-[0.97] ${
                        isActive
                          ? 'text-[#E9A16B]'
                          : 'text-[#A5A19B] hover:text-[#F2F0ED]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="automod-tab-pill"
                          transition={{ type: 'spring', stiffness: 440, damping: 36 }}
                          className="absolute inset-0 rounded bg-[#382B22]"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="overflow-hidden rounded-lg border border-[#373532] bg-[#1E1E1E]">
              <div className="flex items-center justify-between border-b border-[#373532] bg-[#262626] px-5 py-3.5">
                <div className="flex items-center gap-2 text-sm font-medium text-[#F2F0ED]">
                  <Hash className="h-4 w-4 text-[#A5A19B]" strokeWidth={1.75} />
                  <span>{scenario.channel}</span>
                </div>
                <span className="text-xs text-[#A5A19B]">Automated rule</span>
              </div>

              <div className="p-5 sm:p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={scenario.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-5"
                  >
                    {/* Intercepted message */}
                    <div className="flex items-start gap-3.5">
                      <div
                        aria-hidden="true"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#2D2D2D] font-mono text-xs font-medium text-[#A5A19B]"
                      >
                        {scenario.author.slice(0, 2).toUpperCase()}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-xs">
                          <span className="text-sm font-medium text-[#A5A19B]">
                            {scenario.author}
                          </span>
                          <span className="text-[#77736E] tabular-nums">{scenario.timestamp}</span>
                          <span aria-hidden="true" className="text-[#77736E]">·</span>
                          <span className="text-[#E9A16B]">Removed</span>
                        </div>
                        <p className="mt-1.5 rounded-md bg-[#382B22]/55 px-3.5 py-2.5 text-sm leading-relaxed text-[#A5A19B] line-through decoration-[#E9A16B]/60 break-words">
                          {scenario.flaggedMessage}
                        </p>
                      </div>
                    </div>

                    {/* Kitsu automated log output */}
                    <div className="border-t border-[#373532] pt-5">
                      <div className="flex items-start gap-3.5">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#373532] bg-[#262626]">
                          <KitsuMark className="h-5 w-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-baseline gap-x-2 text-xs">
                            <span className="text-sm font-semibold text-[#F2F0ED]">Kitsu</span>
                            <span className="font-medium text-[#E9A16B]">App</span>
                            <span aria-hidden="true" className="text-[#77736E]">·</span>
                            <span className="text-[#A5A19B]">AutoMod Notice</span>
                          </div>

                          <div className="mt-2 rounded-md bg-[#262626] p-4">
                            <div className="flex items-center gap-2 text-xs font-medium text-[#E9A16B]">
                              <ShieldCheck className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                              <span>{scenario.ruleName}</span>
                            </div>
                            <p className="mt-2 text-sm text-[#F2F0ED]">
                              {scenario.actionTaken}
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-[#A5A19B]">
                              {scenario.explanation}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Right editorial intro */}
          <div className="order-1 lg:order-2 lg:col-span-6">
            <p className="text-sm font-medium text-[#E9A16B]">03. AutoMod</p>
            <h2
              id="automod-heading"
              className="mt-3 font-display text-[clamp(1.85rem,3vw,2.65rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#F2F0ED]"
            >
              Less spam. More control.
            </h2>
            <p className="mt-4 max-w-[54ch] text-base leading-[1.68] text-[#A5A19B]">
              Keep everyday conversations clean without asking moderators to watch every
              channel at all hours. Kitsu filters spam bursts, unapproved invites, harmful
              language, and mention abuse automatically while honoring your channel and
              role exemptions.
            </p>
            <div className="mt-7 border-t border-[#373532] pt-5 text-sm leading-relaxed text-[#A5A19B]">
              Combine built-in detectors with custom per-server rules so media rooms,
              staff channels, and announcements behave exactly as you intend.
            </div>
          </div>
        </div>

        {/* Bottom 3-column numbered editorial matrix for all 9 AutoMod capabilities */}
        <ol className="mt-16 grid grid-cols-1 gap-x-10 border-t border-[#373532] sm:grid-cols-2 lg:grid-cols-3">
          {AUTOMOD_FEATURES.map((feature, index) => (
            <li
              key={feature.title}
              className="flex items-start gap-4 border-b border-[#373532]/85 py-5.5"
            >
              <span className="mt-0.5 font-mono text-xs font-medium tabular-nums text-[#E9A16B]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="font-display text-[15px] font-semibold text-[#F2F0ED]">
                  {feature.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#A5A19B]">
                  {feature.summary}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
