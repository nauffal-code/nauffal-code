import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { Check, ChevronDown } from 'lucide-react';

interface TechnologySelectProps {
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
  counts?: Map<string, number>;
  label?: string;
}

export function TechnologySelect({
  options,
  value,
  onChange,
  counts,
  label = 'Filter by technology',
}: TechnologySelectProps) {
  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(() =>
    Math.max(0, options.indexOf(value)),
  );
  const rootRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const listboxId = useId();
  const labelId = useId();

  useEffect(() => {
    setHighlightedIndex(Math.max(0, options.indexOf(value)));
  }, [value, options]);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      optionRefs.current[highlightedIndex]?.scrollIntoView({ block: 'nearest' });
    }
  }, [open, highlightedIndex]);

  const handleSelect = (opt: string) => {
    onChange(opt);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const startIndex = Math.max(0, options.indexOf(value));
      setHighlightedIndex(
        open
          ? (prev) =>
              event.key === 'ArrowDown'
                ? (prev + 1) % options.length
                : (prev - 1 + options.length) % options.length
          : startIndex,
      );
      setOpen(true);
      return;
    }

    if (!open) return;

    if (event.key === 'Home') {
      event.preventDefault();
      setHighlightedIndex(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setHighlightedIndex(options.length - 1);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      const choice = options[highlightedIndex];
      if (choice) handleSelect(choice);
    }
  };

  const isFiltered = value !== 'All';
  const displayLabel = value === 'All' ? 'All Technologies' : value;

  return (
    <div ref={rootRef} className="relative w-full sm:w-auto">
      <span id={labelId} className="sr-only">
        {label}
      </span>

      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-activedescendant={open ? `${listboxId}-opt-${highlightedIndex}` : undefined}
        aria-label={`${label}: ${displayLabel}`}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={handleTriggerKeyDown}
        className={`inline-flex min-h-[42px] w-full items-center justify-between gap-2.5 whitespace-nowrap rounded-lg border bg-white pl-3.5 pr-3 text-sm font-medium transition-[border-color,box-shadow,color] duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] focus-visible:border-[#0a66c2] focus-visible:shadow-[0_0_0_3px_rgba(10,102,194,0.12)] focus-visible:outline-none sm:min-w-[168px] ${
          open
            ? 'border-[#0a66c2] text-[#2a2d3e] shadow-[0_0_0_3px_rgba(10,102,194,0.12)]'
            : isFiltered
              ? 'border-[#0a66c2]/45 text-[#0a66c2] hover:border-[#0a66c2]'
              : 'border-[#e4e6eb] text-[#151515] hover:border-[#2a2d3e]/30'
        }`}
      >
        <span className="truncate">{displayLabel}</span>
        <ChevronDown
          aria-hidden="true"
          className={`h-3.5 w-3.5 shrink-0 transition-[transform,color] duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] ${
            open
              ? 'rotate-180 text-[#0a66c2]'
              : isFiltered
                ? 'text-[#0a66c2]'
                : 'text-[#555b6e]'
          }`}
        />
      </button>

      {/* Minimalist elevated popover menu */}
      <div
        id={listboxId}
        role="listbox"
        aria-labelledby={labelId}
        aria-hidden={!open}
        className={`absolute left-0 right-0 top-[calc(100%+8px)] z-30 origin-top rounded-xl border border-[#e4e6eb] bg-white p-1.5 shadow-[0_16px_38px_-12px_rgba(42,45,62,0.18)] transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] sm:left-auto sm:w-56 sm:origin-top-right ${
          open
            ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
            : 'pointer-events-none -translate-y-1.5 scale-[0.98] opacity-0'
        }`}
      >
        <ul role="none" className="max-h-72 overflow-y-auto overscroll-contain">
          {options.map((opt, idx) => {
            const selected = opt === value;
            const highlighted = idx === highlightedIndex;
            const isAll = opt === 'All';
            const optLabel = isAll ? 'All Technologies' : opt;
            const count = counts?.get(opt);
            const isEmpty = !isAll && count === 0;

            return (
              <li
                key={opt}
                role="none"
                className={isAll ? 'mb-1 border-b border-[#e4e6eb] pb-1' : undefined}
              >
                <button
                  ref={(el) => {
                    optionRefs.current[idx] = el;
                  }}
                  id={`${listboxId}-opt-${idx}`}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  tabIndex={open ? 0 : -1}
                  onMouseEnter={() => setHighlightedIndex(idx)}
                  onClick={() => handleSelect(opt)}
                  className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors duration-150 focus-visible:outline-none ${
                    selected
                      ? 'bg-[#0a66c2]/[0.07] font-semibold text-[#0a66c2]'
                      : highlighted
                        ? 'bg-[#f6f3f4] text-[#151515]'
                        : isEmpty
                          ? 'text-[#555b6e]/55 hover:bg-[#f6f3f4] hover:text-[#2a2d3e]'
                          : 'text-[#2a2d3e] hover:bg-[#f6f3f4]'
                  }`}
                >
                  <span className="truncate">{optLabel}</span>
                  <span className="flex shrink-0 items-center gap-2">
                    {selected ? (
                      <Check
                        aria-hidden="true"
                        className="h-3.5 w-3.5 text-[#0a66c2]"
                      />
                    ) : (
                      typeof count === 'number' && !isAll && (
                        <span
                          className={`text-xs tabular-nums ${
                            isEmpty ? 'text-[#555b6e]/40' : 'text-[#555b6e]/75'
                          }`}
                        >
                          {count}
                        </span>
                      )
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
