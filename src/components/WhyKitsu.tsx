import { BEYOND_SECURITY_MODULES, WHY_KITSU_POINTS } from '../data/kitsuData';

export function WhyKitsu() {
  return (
    <section
      id="why-kitsu"
      aria-labelledby="why-kitsu-heading"
      className="border-b border-[#373532] bg-[#1E1E1E] py-16 sm:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left editorial column */}
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-[#E9A16B]">Why Kitsu</p>
            <h2
              id="why-kitsu-heading"
              className="mt-3 font-display text-[clamp(1.85rem,3vw,2.5rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#F2F0ED]"
            >
              Quiet, dependable server security.
            </h2>
            <p className="mt-4 text-base leading-[1.68] text-[#A5A19B]">
              Built with restraint so your moderation team gets clear tools, predictable
              safeguards, and none of the clutter that slows communities down.
            </p>
          </div>

          {/* Right 2-column hairline grid of strengths */}
          <dl className="grid grid-cols-1 gap-x-10 border-t border-[#373532] sm:grid-cols-2 lg:col-span-8">
            {WHY_KITSU_POINTS.map((point, idx) => (
              <div
                key={point.title}
                className="border-b border-[#373532]/85 py-6"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs tabular-nums text-[#E9A16B]">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <dt className="font-display text-base font-semibold text-[#F2F0ED]">
                    {point.title}
                  </dt>
                </div>
                <dd className="mt-2.5 pl-8 text-sm leading-relaxed text-[#A5A19B]">
                  {point.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Beyond security — multipurpose capabilities from the real bot implementation */}
        <div className="mt-16 border-t border-[#373532] pt-12">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
            <h3 className="font-display text-lg font-semibold text-[#F2F0ED]">
              Also built into Kitsu
            </h3>
            <p className="text-xs text-[#A5A19B]">
              Multipurpose tools included alongside security and moderation
            </p>
          </div>

          <dl className="mt-6 grid grid-cols-1 gap-8 border-t border-[#373532]/80 pt-6 lg:grid-cols-3">
            {BEYOND_SECURITY_MODULES.map((mod) => (
              <div key={mod.title}>
                <dt className="font-display text-sm font-semibold text-[#F2F0ED]">
                  {mod.title}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-[#A5A19B]">
                  {mod.summary}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
