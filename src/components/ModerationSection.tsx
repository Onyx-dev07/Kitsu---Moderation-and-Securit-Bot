import { useState } from 'react';
import { CornerDownRight, Hash } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { KitsuMark } from './KitsuMark';
import { MODERATION_FEATURES, MOD_PREVIEW_SCENARIOS } from '../data/kitsuData';

export function ModerationSection() {
  const [selectedId, setSelectedId] = useState<string>(MOD_PREVIEW_SCENARIOS[0].id);
  const scenario =
    MOD_PREVIEW_SCENARIOS.find((item) => item.id === selectedId) ??
    MOD_PREVIEW_SCENARIOS[0];

  return (
    <section
      id="features"
      aria-labelledby="moderation-heading"
      className="border-b border-[#373532] bg-[#171717] py-16 sm:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left editorial copy & hairline feature index */}
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#E9A16B]">01. Moderation</p>
            <h2
              id="moderation-heading"
              className="mt-3 font-display text-[clamp(1.85rem,3vw,2.65rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#F2F0ED]"
            >
              Moderation made simple.
            </h2>
            <p className="mt-4 max-w-[54ch] text-base leading-[1.68] text-[#A5A19B]">
              Give server moderators the tools they need to manage communities efficiently.
              Built with Discord Components V2 and supporting both the default comma (,)
              prefix and slash commands, every action logs cleanly to your server.
            </p>

            {/* 2-column hairline-divided feature list (no cloned boxes) */}
            <dl className="mt-10 grid grid-cols-1 gap-x-8 border-t border-[#373532] sm:grid-cols-2">
              {MODERATION_FEATURES.map((feature) => (
                <div
                  key={feature.title}
                  className="border-b border-[#373532]/80 py-4.5"
                >
                  <dt className="font-display text-[15px] font-semibold text-[#F2F0ED]">
                    {feature.title}
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-[#A5A19B]">
                    {feature.summary}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Discord-style command & moderation log preview */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <div className="flex flex-col gap-2.5 pb-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
              <span className="text-xs font-medium text-[#A5A19B]">
                Discord preview
              </span>
              <div
                role="tablist"
                aria-label="Moderation preview examples"
                className="no-scrollbar flex max-w-full items-center gap-1 overflow-x-auto rounded-md border border-[#373532] bg-[#1E1E1E] p-1"
              >
                {MOD_PREVIEW_SCENARIOS.map((item) => {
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
                          layoutId="moderation-tab-pill"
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

            {/* Single-elevation Discord channel mock surface */}
            <div className="overflow-hidden rounded-lg border border-[#373532] bg-[#1E1E1E]">
              {/* Channel header bar */}
              <div className="flex items-center justify-between border-b border-[#373532] bg-[#262626] px-5 py-3.5">
                <div className="flex items-center gap-2 text-sm font-medium text-[#F2F0ED]">
                  <Hash className="h-4 w-4 text-[#A5A19B]" strokeWidth={1.75} />
                  <span>{scenario.channel}</span>
                </div>
                <span className="text-xs text-[#A5A19B]">Moderation record</span>
              </div>

              {/* Message body */}
              <div className="p-5 sm:p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={scenario.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {/* Invoked slash command line */}
                    <div className="mb-3 flex items-start gap-2 pl-2 text-xs text-[#A5A19B]">
                      <CornerDownRight
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#77736E]"
                        strokeWidth={1.75}
                      />
                      <p className="leading-relaxed">
                        <span className="font-medium text-[#F2F0ED]">{scenario.moderator}</span>{' '}
                        used{' '}
                        <span className="font-mono text-[#E9A16B]">
                          {scenario.command.split(' ')[0]}
                        </span>
                      </p>
                    </div>

                    {/* Bot response row */}
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#373532] bg-[#262626]">
                        <KitsuMark className="h-5 w-5" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-xs">
                          <span className="text-sm font-semibold text-[#F2F0ED]">Kitsu</span>
                          <span className="text-[#E9A16B] font-medium">App</span>
                          <span aria-hidden="true" className="text-[#77736E]">·</span>
                          <span className="text-[#A5A19B] tabular-nums">{scenario.timestamp}</span>
                        </div>

                        {/* Clean flat embed surface (no thick left bar, no nested border) */}
                        <div className="mt-2.5 rounded-md bg-[#262626] p-4 sm:p-5">
                          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#373532] pb-3">
                            <p className="font-display text-sm font-semibold text-[#F2F0ED]">
                              {scenario.actionTitle}
                            </p>
                            <span className="font-mono text-xs tabular-nums text-[#E9A16B]">
                              {scenario.caseNumber}
                            </span>
                          </div>

                          <dl className="mt-3.5 space-y-3 text-xs sm:text-[13px]">
                            <div className="grid grid-cols-1 gap-1 sm:grid-cols-12">
                              <dt className="text-[#A5A19B] sm:col-span-4">Target</dt>
                              <dd className="font-mono text-[#F2F0ED] sm:col-span-8 break-all">
                                {scenario.target}
                              </dd>
                            </div>
                            <div className="grid grid-cols-1 gap-1 sm:grid-cols-12">
                              <dt className="text-[#A5A19B] sm:col-span-4">Moderator</dt>
                              <dd className="text-[#F2F0ED] sm:col-span-8">@{scenario.moderator}</dd>
                            </div>
                            <div className="grid grid-cols-1 gap-1 sm:grid-cols-12">
                              <dt className="text-[#A5A19B] sm:col-span-4">Details</dt>
                              <dd className="text-[#F2F0ED] sm:col-span-8">{scenario.detail}</dd>
                            </div>
                            <div className="grid grid-cols-1 gap-1 sm:grid-cols-12">
                              <dt className="text-[#A5A19B] sm:col-span-4">Reason</dt>
                              <dd className="text-[#F2F0ED] sm:col-span-8">{scenario.reason}</dd>
                            </div>
                            {scenario.attachmentNote && (
                              <div className="grid grid-cols-1 gap-1 sm:grid-cols-12">
                                <dt className="text-[#A5A19B] sm:col-span-4">Evidence</dt>
                                <dd className="font-mono text-xs text-[#E9A16B] sm:col-span-8">
                                  {scenario.attachmentNote}
                                </dd>
                              </div>
                            )}
                          </dl>

                          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#373532] pt-3 text-[11px] text-[#A5A19B]">
                            <span>Logged to {scenario.logChannel}</span>
                            <span>Components V2</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Full command reference line inside preview footer */}
                    <div className="mt-5 border-t border-[#373532] pt-4">
                      <p className="text-[11px] text-[#A5A19B]">Command issued</p>
                      <p className="no-scrollbar mt-1 overflow-x-auto font-mono text-xs text-[#F2F0ED] whitespace-nowrap">
                        {scenario.command}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
