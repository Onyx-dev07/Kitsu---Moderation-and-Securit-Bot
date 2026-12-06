import { useEffect, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { KITSU_INVITE_URL, KITSU_SUPPORT_URL } from '../data/kitsuData';
import { KitsuMark } from './KitsuMark';
import type { ModalType } from './Navbar';

interface InfoModalsProps {
  activeModal: ModalType;
  onClose: () => void;
}

const REQUIRED_PERMISSIONS = [
  { name: 'View Audit Log', note: 'Required by Antinuke, Permission Guard, and logging to identify acting accounts.' },
  { name: 'Manage Roles', note: 'Allows Kitsu to strip rogue permissions and manage role-based security.' },
  { name: 'Ban & Kick Members', note: 'Powers moderation removals and Antinuke / Anti-Raid enforcement.' },
  { name: 'Moderate Members', note: 'Enables native Discord timeouts and automated AutoMod mutes.' },
  { name: 'Manage Channels', note: 'Required for channel lockdowns, slowmode, and server stat counters.' },
  { name: 'Manage Messages', note: 'Allows bulk purges, snipe tracking, and AutoMod message filtering.' },
];

const QUICKSTART_STEPS = [
  {
    step: '01.',
    title: 'Check role hierarchy',
    command: 'Server Settings > Roles',
    body: 'Place Kitsu’s role above the members and staff roles it should moderate or act on during Antinuke and Permission Guard events.',
  },
  {
    step: '02.',
    title: 'Set your prefix & logging channel',
    command: ',prefix !  ·  ,logging',
    body: 'Default prefix is , (changeable per server), and most commands work as slash commands too. Assign your log channel first.',
  },
  {
    step: '03.',
    title: 'Whitelist trusted administrators',
    command: ',whitelist add @admin',
    body: 'Add co-owners and senior leads before turning on Antinuke and Permission Guard so planned server edits are uninterrupted.',
  },
  {
    step: '04.',
    title: 'Enable Antinuke, AutoMod & verify',
    command: ',antinuke  ·  ,automod  ·  ,status',
    body: 'Configure automated filters, pick your server language, and post a live ,status panel or ,help menu anytime.',
  },
];

const SUPPORT_FAQ = [
  {
    q: 'Why can’t Kitsu moderate or strip roles from a staff member?',
    a: 'Discord prevents any bot from acting on users with an equal or higher role. Move Kitsu’s role higher in your server’s role list.',
  },
  {
    q: 'Can I change Kitsu’s command prefix?',
    a: 'Yes. Kitsu uses , by default, and server administrators can change the prefix or language per server alongside slash commands.',
  },
  {
    q: 'Who is exempt from AutoMod checks?',
    a: 'AutoMod exemptions can be configured for mods, admins, or none depending on how strict your community rules need to be.',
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

export function InfoModals({ activeModal, onClose }: InfoModalsProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    setCopiedKey(null);
    if (!activeModal) return;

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
  }, [activeModal, onClose]);

  const handleCopy = async (key: string, value: string) => {
    const ok = await copyText(value);
    if (ok) {
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2200);
    }
  };

  return (
    <AnimatePresence>
      {activeModal && (
        <motion.div
          key="info-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#0D0D0D]/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="kitsu-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            key={activeModal}
            initial={{ opacity: 0, y: 28, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.985 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-h-[90dvh] w-full max-w-xl overflow-y-auto overscroll-contain rounded-t-2xl border border-[#373532] bg-[#1E1E1E] px-5 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-[#F2F0ED] sm:max-h-[88dvh] sm:rounded-lg sm:p-8"
          >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#373532] pb-5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#382B22]">
              <KitsuMark className="h-5 w-5" />
            </div>
            <div>
              <h2
                id="kitsu-modal-title"
                className="font-display text-lg font-semibold tracking-tight text-[#F2F0ED] sm:text-xl"
              >
                {activeModal === 'invite' && 'Invite Kitsu to Discord'}
                {activeModal === 'docs' && 'Quickstart Documentation'}
                {activeModal === 'support' && 'Kitsu Support Server'}
              </h2>
              <p className="mt-0.5 text-sm text-[#A5A19B]">
                {activeModal === 'invite' && 'Authorize via Discord OAuth2 with recommended security permissions.'}
                {activeModal === 'docs' && 'Essential setup reference using native Discord slash commands.'}
                {activeModal === 'support' && 'Get help from the Kitsu community and report issues directly.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[#373532] bg-[#262626] text-[#A5A19B] transition-[background-color,color,transform] duration-150 hover:text-[#F2F0ED] hover:bg-[#2D2D2D] active:scale-[0.94]"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        {/* Invite Content */}
        {activeModal === 'invite' && (
          <div className="mt-6 space-y-6">
            <div>
              <p className="text-xs font-medium text-[#A5A19B]">Authorization link</p>
              <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                <div className="no-scrollbar min-w-0 flex-1 overflow-x-auto rounded-md border border-[#373532] bg-[#171717] px-3.5 py-2.5 font-mono text-xs text-[#A5A19B] whitespace-nowrap">
                  {KITSU_INVITE_URL}
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('invite', KITSU_INVITE_URL)}
                  className="inline-flex min-h-[44px] sm:min-h-[40px] cursor-pointer items-center justify-center gap-2 rounded-md bg-[#E9A16B] px-4 py-2 text-sm font-semibold text-[#171717] whitespace-nowrap shrink-0 transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#F0B487] active:scale-[0.97]"
                >
                  {copiedKey === 'invite' ? (
                    <>
                      <Check className="h-4 w-4" strokeWidth={2} />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" strokeWidth={1.9} />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>
              </div>
              <p className="mt-2 text-xs text-[#A5A19B]">
                Paste the link into your browser or Discord client while signed into an account with Manage Server permission.
              </p>
            </div>

            <div className="border-t border-[#373532] pt-5">
              <h3 className="font-display text-sm font-semibold text-[#F2F0ED]">
                Recommended Discord Permissions
              </h3>
              <dl className="mt-3 divide-y divide-[#373532]/70">
                {REQUIRED_PERMISSIONS.map((perm) => (
                  <div key={perm.name} className="py-2.5 sm:grid sm:grid-cols-12 sm:gap-4">
                    <dt className="text-sm font-medium text-[#F2F0ED] sm:col-span-5">
                      {perm.name}
                    </dt>
                    <dd className="mt-0.5 text-xs leading-relaxed text-[#A5A19B] sm:col-span-7 sm:mt-0">
                      {perm.note}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        )}

        {/* Documentation Content */}
        {activeModal === 'docs' && (
          <div className="mt-6 space-y-5">
            <div className="divide-y divide-[#373532]/80">
              {QUICKSTART_STEPS.map((item) => (
                <div key={item.step} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-medium tabular-nums text-[#E9A16B]">
                      {item.step}
                    </span>
                    <h3 className="font-display text-base font-semibold text-[#F2F0ED]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 pl-8 text-sm leading-relaxed text-[#A5A19B]">
                    {item.body}
                  </p>
                  <p className="mt-2 pl-8 font-mono text-xs text-[#E9A16B]/95">
                    {item.command}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#373532] pt-5">
              <span className="text-xs text-[#A5A19B]">
                Looking for syntax details? Browse the full list below.
              </span>
              <a
                href="#commands"
                onClick={onClose}
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md border border-[#373532] bg-[#262626] px-4 py-2 text-xs font-medium text-[#F2F0ED] transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#2D2D2D] active:scale-[0.98] sm:min-h-[40px] sm:w-auto"
              >
                Jump to Commands
              </a>
            </div>
          </div>
        )}

        {/* Support Content */}
        {activeModal === 'support' && (
          <div className="mt-6 space-y-6">
            <div>
              <p className="text-xs font-medium text-[#A5A19B]">Official community invite</p>
              <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                <div className="flex min-h-[44px] flex-1 items-center rounded-md border border-[#373532] bg-[#171717] px-3.5 py-2.5 font-mono text-sm text-[#F2F0ED]">
                  {KITSU_SUPPORT_URL}
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('support', KITSU_SUPPORT_URL)}
                  className="inline-flex min-h-[44px] sm:min-h-[40px] cursor-pointer items-center justify-center gap-2 rounded-md bg-[#E9A16B] px-4 py-2 text-sm font-semibold text-[#171717] whitespace-nowrap shrink-0 transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#F0B487] active:scale-[0.97]"
                >
                  {copiedKey === 'support' ? (
                    <>
                      <Check className="h-4 w-4" strokeWidth={2} />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" strokeWidth={1.9} />
                      <span>Copy Invite</span>
                    </>
                  )}
                </button>
              </div>
              <p className="mt-2 text-xs text-[#A5A19B]">
                Ask setup questions, suggest moderation rules, or receive release announcements from the Kitsu team.
              </p>
            </div>

            <div className="border-t border-[#373532] pt-5">
              <h3 className="font-display text-sm font-semibold text-[#F2F0ED]">
                Common Questions
              </h3>
              <dl className="mt-3 divide-y divide-[#373532]/70">
                {SUPPORT_FAQ.map((entry) => (
                  <div key={entry.q} className="py-3 first:pt-1 last:pb-0">
                    <dt className="text-sm font-medium text-[#F2F0ED]">{entry.q}</dt>
                    <dd className="mt-1 text-xs leading-relaxed text-[#A5A19B]">{entry.a}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
