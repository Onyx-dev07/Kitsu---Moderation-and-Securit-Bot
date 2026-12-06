import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Shield, Terminal, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { KITSU_INVITE_URL } from '../data/kitsuData';
import { KitsuMark } from './KitsuMark';

interface InviteExperienceModalProps {
  open: boolean;
  onClose: () => void;
}

type ServerFocusKey = 'security' | 'community' | 'all';

interface FocusPreset {
  key: ServerFocusKey;
  label: string;
  headline: string;
  summary: string;
  starterCommands: Array<{ cmd: string; note: string }>;
}

const FOCUS_PRESETS: FocusPreset[] = [
  {
    key: 'security',
    label: 'Strict Anti-Nuke',
    headline: 'Lock down structure from minute one.',
    summary:
      'Recommended for established servers protecting channels, roles, webhooks, and staff permissions.',
    starterCommands: [
      { cmd: ',logging', note: 'Assign your private staff channel for audit & security alerts' },
      { cmd: ',whitelist add @trusted_admin', note: 'Exempt co-owners before enabling strict guards' },
      { cmd: ',antinuke', note: 'Activate channel, role, webhook, bot, and ban protection' },
    ],
  },
  {
    key: 'community',
    label: 'Community & Chat',
    headline: 'Keep public channels clean automatically.',
    summary:
      'Ideal for active discussion servers needing AutoMod spam filters, warnings with proof, and tickets.',
    starterCommands: [
      { cmd: ',automod', note: 'Enable anti-spam, anti-invite, caps, and mass-mention guards' },
      { cmd: ',tickets', note: 'Set up clean Components V2 support ticket panels' },
      { cmd: ',warn @user reason', note: 'Issue tracked warnings with attached evidence images' },
    ],
  },
  {
    key: 'all',
    label: 'Full Setup',
    headline: 'Security, utility, and custom localization.',
    summary:
      'Combine moderation, live status monitoring, custom server prefix, and localized responses.',
    starterCommands: [
      { cmd: ',prefix ,', note: 'Keep the default comma prefix or customize it per server' },
      { cmd: ',language', note: 'Choose your server’s preferred response language' },
      { cmd: ',status', note: 'Post a live status panel that refreshes automatically' },
    ],
  },
];

const OAUTH_SCOPES = [
  {
    title: 'Administrator & Security Enforcement',
    detail: 'Powers Anti-Nuke, Permission Guard, channel lockdowns, and role stripping.',
  },
  {
    title: 'Slash Commands & Components V2',
    detail: 'Registers native Discord slash commands alongside the default , prefix.',
  },
  {
    title: 'Audit Log & Moderation Logging',
    detail: 'Identifies acting accounts during rapid role, channel, or webhook changes.',
  },
];

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function InviteExperienceModal({ open, onClose }: InviteExperienceModalProps) {
  const [focusKey, setFocusKey] = useState<ServerFocusKey>('security');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [step, setStep] = useState<'preview' | 'ready'>('preview');

  useEffect(() => {
    if (!open) return;
    setCopiedId(null);
    setStep('preview');

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const activePreset =
    FOCUS_PRESETS.find((item) => item.key === focusKey) ?? FOCUS_PRESETS[0];

  const handleCopy = async (id: string, value: string) => {
    const ok = await copyText(value);
    if (ok) {
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((curr) => (curr === id ? null : curr));
      }, 2000);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#0D0D0D]/85 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="invite-experience-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.985 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-h-[92dvh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-t-2xl border border-[#373532] bg-[#1E1E1E] text-[#F2F0ED] sm:max-h-[90dvh] sm:rounded-lg"
          >
            {/* Top visual crest banner */}
            <div className="relative overflow-hidden border-b border-[#373532] bg-[#171717] px-5 py-6 sm:px-8 sm:py-7">
              <div
                aria-hidden="true"
                className="kitsu-grid-bg pointer-events-none absolute inset-0 opacity-45"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 18% 50%, rgba(233, 161, 107, 0.18) 0%, rgba(56, 43, 34, 0.16) 38%, rgba(23, 23, 23, 0) 70%)',
                }}
              />

              <div className="relative flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5 sm:gap-4">
                  <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#373532] bg-[#1E1E1E] sm:h-14 sm:w-14">
                    <KitsuMark className="h-8 w-8 sm:h-9 sm:w-9" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#E9A16B]">
                      Discord Server Summon · Components V2
                    </p>
                    <h2
                      id="invite-experience-title"
                      className="mt-1 font-display text-lg font-semibold tracking-tight text-[#F2F0ED] sm:text-2xl"
                    >
                      Bring Kitsu to Your Community
                    </h2>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close invite experience"
                  className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[#373532] bg-[#262626] text-[#A5A19B] transition-[background-color,color,transform] duration-150 hover:bg-[#2D2D2D] hover:text-[#F2F0ED] active:scale-[0.94]"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="px-5 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-8">
              <AnimatePresence mode="wait">
                {step === 'preview' ? (
                  <motion.div
                    key="step-preview"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-7"
                  >
                    {/* Interactive first-minute starter command selector */}
                    <div>
                      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                        <div>
                          <h3 className="font-display text-sm font-semibold text-[#F2F0ED]">
                            1. Preview your first-minute setup
                          </h3>
                          <p className="mt-0.5 text-xs text-[#A5A19B]">
                            Pick how you plan to use Kitsu to get copy-ready Discord commands.
                          </p>
                        </div>

                        <div
                          role="tablist"
                          aria-label="Server focus"
                          className="no-scrollbar flex max-w-full items-center gap-1 overflow-x-auto rounded-md border border-[#373532] bg-[#171717] p-1 self-stretch sm:self-start"
                        >
                          {FOCUS_PRESETS.map((preset) => {
                            const active = preset.key === focusKey;
                            return (
                              <button
                                key={preset.key}
                                role="tab"
                                type="button"
                                aria-selected={active}
                                onClick={() => setFocusKey(preset.key)}
                                className={`relative min-h-[40px] sm:min-h-0 cursor-pointer rounded px-3 py-2 sm:px-2.5 sm:py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-[color,transform] duration-150 active:scale-[0.97] ${
                                  active
                                    ? 'text-[#E9A16B]'
                                    : 'text-[#A5A19B] hover:text-[#F2F0ED]'
                                }`}
                              >
                                {active && (
                                  <motion.span
                                    layoutId="invite-preset-pill"
                                    transition={{ type: 'spring', stiffness: 440, damping: 36 }}
                                    className="absolute inset-0 rounded bg-[#382B22]"
                                  />
                                )}
                                <span className="relative z-10">{preset.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="mt-4 overflow-hidden rounded-md border border-[#373532] bg-[#171717] p-4 sm:p-5">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={activePreset.key}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                          >
                            <p className="font-display text-sm font-semibold text-[#F2F0ED]">
                              {activePreset.headline}
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-[#A5A19B]">
                              {activePreset.summary}
                            </p>

                            <ul className="mt-4 divide-y divide-[#373532]/80 border-t border-[#373532]">
                              {activePreset.starterCommands.map((item) => {
                                const isCopied = copiedId === item.cmd;
                                return (
                                  <li key={item.cmd}>
                                    <button
                                      type="button"
                                      onClick={() => handleCopy(item.cmd, item.cmd)}
                                      className="group flex w-full cursor-pointer items-center justify-between gap-4 py-3 text-left transition-[color,transform] duration-150 hover:text-[#F2F0ED] active:scale-[0.99]"
                                    >
                                      <div className="min-w-0">
                                        <div className="flex items-center gap-2">
                                          <Terminal
                                            className="h-3.5 w-3.5 shrink-0 text-[#E9A16B]"
                                            strokeWidth={1.75}
                                          />
                                          <span className="font-mono text-xs font-medium text-[#E9A16B]">
                                            {item.cmd}
                                          </span>
                                        </div>
                                        <p className="mt-1 pl-5 text-xs text-[#A5A19B]">
                                          {item.note}
                                        </p>
                                      </div>

                                      <span className="inline-flex shrink-0 items-center gap-1 text-[11px] text-[#A5A19B] group-hover:text-[#F2F0ED]">
                                        {isCopied ? (
                                          <>
                                            <Check className="h-3.5 w-3.5 text-[#E9A16B]" strokeWidth={2} />
                                            <span className="text-[#E9A16B]">Copied</span>
                                          </>
                                        ) : (
                                          <>
                                            <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
                                            <span>Copy</span>
                                          </>
                                        )}
                                      </span>
                                    </button>
                                  </li>
                                );
                              })}
                            </ul>
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* Transparent Discord authorization summary */}
                    <div className="border-t border-[#373532] pt-6">
                      <div className="flex items-center gap-2">
                        <Shield className="h-4 w-4 text-[#E9A16B]" strokeWidth={1.75} />
                        <h3 className="font-display text-sm font-semibold text-[#F2F0ED]">
                          2. What Discord authorization grants
                        </h3>
                      </div>

                      <dl className="mt-3 divide-y divide-[#373532]/70">
                        {OAUTH_SCOPES.map((scope) => (
                          <div key={scope.title} className="py-2.5 sm:grid sm:grid-cols-12 sm:gap-4">
                            <dt className="text-xs font-medium text-[#F2F0ED] sm:col-span-5">
                              {scope.title}
                            </dt>
                            <dd className="mt-0.5 text-xs leading-relaxed text-[#A5A19B] sm:col-span-7 sm:mt-0">
                              {scope.detail}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>

                    {/* Footer action row */}
                    <div className="flex flex-col-reverse gap-3 border-t border-[#373532] pt-5 sm:flex-row sm:items-center sm:justify-between">
                      <button
                        type="button"
                        onClick={() => handleCopy('invite-url', KITSU_INVITE_URL)}
                        className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-[#373532] bg-[#262626] px-4 py-2.5 text-xs font-medium text-[#F2F0ED] whitespace-nowrap shrink-0 transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#2D2D2D] active:scale-[0.98] sm:min-h-[44px] sm:w-auto"
                      >
                        {copiedId === 'invite-url' ? (
                          <>
                            <Check className="h-4 w-4 text-[#E9A16B]" strokeWidth={2} />
                            <span className="text-[#E9A16B]">Invite Link Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4 text-[#A5A19B]" strokeWidth={1.75} />
                            <span>Copy Invite URL</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => setStep('ready')}
                        className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#E9A16B] px-6 py-2.5 text-sm font-semibold text-[#171717] whitespace-nowrap shrink-0 transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#F0B487] active:scale-[0.98] sm:min-h-[44px] sm:w-auto"
                      >
                        <span>Proceed to Discord Invite</span>
                        <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="step-ready"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-6 py-2"
                  >
                    <div className="rounded-md border border-[#373532] bg-[#171717] p-5 text-center sm:p-6">
                      <div className="mx-auto flex h-12 w-12 items-center justify-center">
                        <KitsuMark className="h-10 w-10" />
                      </div>
                      <h3 className="mt-4 font-display text-lg font-semibold text-[#F2F0ED]">
                        Ready to Authorize Kitsu
                      </h3>
                      <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#A5A19B]">
                        After authorizing Kitsu in Discord, drag Kitsu’s role above the staff and
                        member roles it should protect, then run{' '}
                        <span className="font-mono text-[#E9A16B]">
                          {activePreset.starterCommands[0].cmd}
                        </span>{' '}
                        in your server.
                      </p>

                      <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
                        <a
                          href={KITSU_INVITE_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[#E9A16B] px-6 py-3 text-sm font-semibold text-[#171717] whitespace-nowrap shrink-0 transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#F0B487] active:scale-[0.98] sm:min-h-[46px] sm:w-auto"
                        >
                          <span>Open Discord Authorization</span>
                          <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                        </a>

                        <button
                          type="button"
                          onClick={() => setStep('preview')}
                          className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-md border border-[#373532] bg-[#262626] px-5 py-3 text-xs font-medium text-[#F2F0ED] whitespace-nowrap shrink-0 transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#2D2D2D] active:scale-[0.98] sm:min-h-[46px] sm:w-auto"
                        >
                          Back to Starter Commands
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
