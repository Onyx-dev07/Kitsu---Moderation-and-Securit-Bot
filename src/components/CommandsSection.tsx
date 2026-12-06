import { useMemo, useState } from 'react';
import { Check, Copy, Search, X } from 'lucide-react';
import { motion } from 'motion/react';
import {
  BOT_COMMANDS,
  COMMAND_CATEGORIES,
  type CommandCategory,
} from '../data/kitsuData';

async function copyCommand(text: string): Promise<boolean> {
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

export function CommandsSection() {
  const [activeCategory, setActiveCategory] = useState<'All' | CommandCategory>('All');
  const [query, setQuery] = useState('');
  const [copiedCommand, setCopiedCommand] = useState<string | null>(null);

  const filteredCommands = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return BOT_COMMANDS.filter((cmd) => {
      const matchesCategory =
        activeCategory === 'All' || cmd.category === activeCategory;
      if (!matchesCategory) return false;
      if (!normalized) return true;
      return (
        cmd.name.toLowerCase().includes(normalized) ||
        (cmd.slashAlias?.toLowerCase().includes(normalized) ?? false) ||
        cmd.usage.toLowerCase().includes(normalized) ||
        cmd.description.toLowerCase().includes(normalized) ||
        cmd.category.toLowerCase().includes(normalized) ||
        cmd.permission.toLowerCase().includes(normalized)
      );
    });
  }, [activeCategory, query]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: BOT_COMMANDS.length };
    for (const cmd of BOT_COMMANDS) {
      counts[cmd.category] = (counts[cmd.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const handleCopy = async (name: string) => {
    const ok = await copyCommand(name);
    if (ok) {
      setCopiedCommand(name);
      window.setTimeout(() => {
        setCopiedCommand((current) => (current === name ? null : current));
      }, 1800);
    }
  };

  const resetFilters = () => {
    setActiveCategory('All');
    setQuery('');
  };

  return (
    <section
      id="commands"
      aria-labelledby="commands-heading"
      className="border-b border-[#373532] bg-[#171717] py-16 sm:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-10">
        {/* Header row */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#E9A16B]">Commands</p>
            <h2
              id="commands-heading"
              className="mt-3 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#F2F0ED]"
            >
              Prefix and slash commands for every task.
            </h2>
            <p className="mt-4 text-base leading-[1.68] text-[#A5A19B]">
              Default prefix is <span className="font-mono text-[#F2F0ED]">,</span> (customizable
              per server) and most commands work as slash commands too. Click any entry to copy.
            </p>
          </div>

          <p className="text-sm tabular-nums text-[#A5A19B]">
            Showing <span className="font-medium text-[#F2F0ED]">{filteredCommands.length}</span>{' '}
            of {BOT_COMMANDS.length} commands
          </p>
        </div>

        {/* Interactive filter bar & search input */}
        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Command categories"
            className="no-scrollbar flex items-center gap-1 overflow-x-auto rounded-md border border-[#373532] bg-[#1E1E1E] p-1"
          >
            {COMMAND_CATEGORIES.map((category) => {
              const isActive = category === activeCategory;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative inline-flex min-h-[42px] sm:min-h-[38px] cursor-pointer items-center gap-1.5 rounded px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-[color,transform] duration-150 active:scale-[0.97] ${
                    isActive
                      ? 'text-[#E9A16B]'
                      : 'text-[#A5A19B] hover:text-[#F2F0ED]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="commands-category-pill"
                      transition={{ type: 'spring', stiffness: 440, damping: 36 }}
                      className="absolute inset-0 rounded bg-[#382B22]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                  <span
                    className={`relative z-10 font-mono text-[11px] tabular-nums ${
                      isActive ? 'text-[#E9A16B]/90' : 'text-[#77736E]'
                    }`}
                  >
                    {categoryCounts[category]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <label htmlFor="command-search" className="sr-only">
              Search Kitsu commands
            </label>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A5A19B]"
              strokeWidth={1.75}
            />
            <input
              id="command-search"
              type="search"
              enterKeyHint="search"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search commands or keywords..."
              className="h-12 w-full appearance-none rounded-md border border-[#373532] bg-[#1E1E1E] pl-10 pr-11 text-base text-[#F2F0ED] placeholder:text-[#77736E] transition-colors duration-150 focus:border-[#E9A16B] focus:outline-none sm:h-11 sm:text-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded text-[#A5A19B] transition-colors hover:text-[#F2F0ED]"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>
            )}
          </div>
        </div>

        {/* Clean hairline command ledger */}
        <div className="mt-8 border-t border-[#373532]">
          {/* Desktop column headers */}
          <div className="hidden grid-cols-12 gap-6 border-b border-[#373532] py-3 text-xs font-medium text-[#A5A19B] lg:grid">
            <div className="col-span-3">Command</div>
            <div className="col-span-5">Description &amp; syntax</div>
            <div className="col-span-2">Category</div>
            <div className="col-span-2 text-right">Permission</div>
          </div>

          {filteredCommands.length === 0 ? (
            <div className="flex flex-col items-center justify-center border-b border-[#373532] py-16 text-center">
              <p className="font-display text-base font-semibold text-[#F2F0ED]">
                No commands match “{query}”
              </p>
              <p className="mt-1.5 text-sm text-[#A5A19B]">
                Try searching for another action such as ban, whitelist, purge, or slowmode.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-md border border-[#373532] bg-[#1E1E1E] px-4 py-2 text-xs font-medium text-[#F2F0ED] transition-colors duration-150 hover:bg-[#262626]"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#373532]/80">
              {filteredCommands.map((cmd) => {
                const isCopied = copiedCommand === cmd.name;
                return (
                  <li key={cmd.name}>
                    <button
                      type="button"
                      onClick={() => handleCopy(cmd.name)}
                      className="group grid w-full cursor-pointer grid-cols-1 gap-2 px-1 py-4.5 text-left transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#1E1E1E] active:scale-[0.992] sm:px-3 lg:grid-cols-12 lg:items-baseline lg:gap-6"
                    >
                      {/* Command name + copy indicator */}
                      <div className="flex items-center justify-between gap-3 lg:col-span-3 lg:justify-start">
                        <span className="font-mono text-sm font-medium text-[#E9A16B] whitespace-nowrap">
                          {cmd.name}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 text-[11px] transition-opacity duration-150 ${
                            isCopied
                              ? 'text-[#E9A16B] opacity-100'
                              : 'text-[#A5A19B] opacity-75 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100'
                          }`}
                        >
                          {isCopied ? (
                            <>
                              <Check className="h-3.5 w-3.5" strokeWidth={2} />
                              <span>Copied</span>
                            </>
                          ) : (
                            <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
                          )}
                        </span>
                      </div>

                      {/* Description + exact usage syntax */}
                      <div className="lg:col-span-5">
                        <p className="text-sm leading-relaxed text-[#F2F0ED]">
                          {cmd.description}
                        </p>
                        <p className="mt-1 font-mono text-xs text-[#A5A19B] break-words">
                          {cmd.usage}
                        </p>
                      </div>

                      {/* Mobile quiet inline metadata row */}
                      <div className="mt-1 flex items-center gap-2 text-xs text-[#A5A19B] lg:hidden">
                        <span>{cmd.category}</span>
                        <span aria-hidden="true" className="text-[#77736E]">·</span>
                        <span>{cmd.permission}</span>
                      </div>

                      {/* Desktop unboxed category & permission columns */}
                      <div className="hidden text-xs text-[#A5A19B] lg:col-span-2 lg:block">
                        {cmd.category}
                      </div>
                      <div className="hidden text-right text-xs text-[#A5A19B] lg:col-span-2 lg:block">
                        {cmd.permission}
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
