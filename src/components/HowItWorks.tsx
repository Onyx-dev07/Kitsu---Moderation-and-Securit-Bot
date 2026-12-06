import { HOW_IT_WORKS_STEPS } from '../data/kitsuData';

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="border-b border-[#373532] bg-[#1E1E1E] py-16 sm:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#E9A16B]">How it works</p>
          <h2
            id="how-it-works-heading"
            className="mt-3 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#F2F0ED]"
          >
            From invite to protected in three steps.
          </h2>
          <p className="mt-4 text-base leading-[1.68] text-[#A5A19B]">
            No complicated external setup. Authorize Kitsu inside Discord, set your rules
            with clear slash commands, and let automated protection run in the background.
          </p>
        </div>

        <ol className="mt-14 grid grid-cols-1 border-t border-[#373532] lg:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((step, index) => (
            <li
              key={step.number}
              className={`border-b border-[#373532] py-8 lg:border-b-0 lg:py-10 ${
                index > 0 ? 'lg:border-l lg:border-[#373532] lg:pl-10' : ''
              } ${index < HOW_IT_WORKS_STEPS.length - 1 ? 'lg:pr-10' : ''}`}
            >
              <span className="font-mono text-2xl font-medium tabular-nums text-[#E9A16B]">
                {step.number}
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-[#F2F0ED]">
                {step.title}
              </h3>
              <p className="mt-2 text-[15px] font-medium text-[#F2F0ED]/90">
                {step.description}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A5A19B]">
                {step.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
