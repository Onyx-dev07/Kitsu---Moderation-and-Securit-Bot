import { ANTINUKE_FEATURES } from '../data/kitsuData';
import { KitsuMark } from './KitsuMark';
import { SafeImage } from './SafeImage';

export function AntiNukeSection() {
  return (
    <section
      id="antinuke"
      aria-labelledby="antinuke-heading"
      className="border-b border-[#373532] bg-[#1E1E1E] py-16 sm:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-10">
        {/* Top reversed asymmetric split */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left transparent Kitsu logo on clean architectural ash canvas */}
          <div className="order-2 lg:order-1 lg:col-span-6">
            <figure className="overflow-hidden rounded-lg border border-[#373532] bg-[#171717]">
              <div className="relative flex aspect-video w-full items-center justify-center overflow-hidden bg-[#171717] p-10">
                {/* Subtle architectural dot texture */}
                <div
                  aria-hidden="true"
                  className="kitsu-grid-bg pointer-events-none absolute inset-0 opacity-45"
                />

                {/* Soft radial warmth behind the mark */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 50%, rgba(233, 161, 107, 0.16) 0%, rgba(56, 43, 34, 0.2) 38%, rgba(23, 23, 23, 0) 70%)',
                  }}
                />

                <SafeImage
                  src="/assets/kitsu-logo.png"
                  alt="Transparent Kitsu geometric fox logo"
                  fallbackLabel="Kitsu"
                  className="relative z-10 h-44 w-44 object-contain sm:h-52 sm:w-52"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-4 border-t border-[#373532] bg-[#171717] px-5 py-3 text-xs text-[#A5A19B]">
                <span className="font-medium text-[#F2F0ED]">Layered Server Defense</span>
                <span>Owner-controlled whitelist</span>
              </figcaption>
            </figure>
          </div>

          {/* Right editorial statement + compact incident record */}
          <div className="order-1 flex flex-col justify-between lg:order-2 lg:col-span-6">
            <div>
              <p className="text-sm font-medium text-[#E9A16B]">02. Anti-Nuke</p>
              <h2
                id="antinuke-heading"
                className="mt-3 font-display text-[clamp(1.85rem,3vw,2.65rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#F2F0ED]"
              >
                Protect what you’ve built.
              </h2>
              <p className="mt-4 max-w-[56ch] text-base leading-[1.68] text-[#A5A19B]">
                Compromised administrator accounts and rogue bots can undo years of server
                work in seconds. Kitsu watches critical structural changes, stops destructive
                activity automatically, and leaves trusted whitelisted staff uninterrupted.
              </p>
            </div>

            {/* Quiet inline Discord security incident showcase */}
            <div className="mt-8 rounded-lg border border-[#373532] bg-[#171717] p-5 sm:p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#373532] bg-[#262626]">
                  <KitsuMark className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                    <div className="flex items-baseline gap-2">
                      <span className="text-sm font-semibold text-[#F2F0ED]">Kitsu</span>
                      <span className="font-medium text-[#E9A16B]">App</span>
                      <span aria-hidden="true" className="text-[#77736E]">·</span>
                      <span className="text-[#A5A19B]">#security-alerts</span>
                    </div>
                    <span className="text-[#A5A19B] tabular-nums">Today at 03:14</span>
                  </div>

                  <p className="mt-2.5 text-sm font-medium text-[#F2F0ED]">
                    Anti-Nuke intervention triggered — Channel Protection
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#A5A19B]">
                    Non-whitelisted account <span className="font-mono text-[#F2F0ED]">@compromised_mod</span> attempted
                    rapid channel deletion. Dangerous permissions were stripped and the event
                    was logged for server owner review.
                  </p>

                  <div className="mt-3.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-[#373532] pt-3 text-xs text-[#A5A19B]">
                    <span>Action: <span className="text-[#E9A16B]">Roles stripped</span></span>
                    <span aria-hidden="true" className="text-[#77736E]">·</span>
                    <span>Module: <span className="text-[#F2F0ED]">Channel Protection</span></span>
                    <span aria-hidden="true" className="text-[#77736E]">·</span>
                    <span>Whitelist: <span className="text-[#F2F0ED]">Not matched</span></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4-column architectural hairline matrix for all 8 Anti-Nuke features */}
        <div className="mt-16 border-t border-[#373532]">
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {ANTINUKE_FEATURES.map((feature, idx) => (
              <div
                key={feature.title}
                className={`border-b border-[#373532] py-6 sm:pr-6 ${
                  idx % 2 === 1 ? 'sm:border-l sm:pl-6 lg:border-l-0 lg:pl-0' : ''
                } ${
                  idx % 4 !== 0 ? 'lg:border-l lg:border-[#373532] lg:pl-6' : ''
                }`}
              >
                <dt className="font-display text-[15px] font-semibold text-[#F2F0ED]">
                  {feature.title}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-[#A5A19B]">
                  {feature.summary}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
