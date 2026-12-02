import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export interface CustomSelectOption<T extends string = string> {
  value: T;
  label: string;
  dividerAfter?: boolean;
}

interface CustomSelectProps<T extends string = string> {
  value: T;
  options: CustomSelectOption<T>[];
  onChange: (value: T) => void;
  ariaLabel?: string;
  className?: string;
  buttonClassName?: string;
  menuAlign?: 'left' | 'right';
  menuClassName?: string;
}

export function CustomSelect<T extends string = string>({
  value,
  options,
  onChange,
  ariaLabel,
  className = '',
  buttonClassName = '',
  menuAlign = 'left',
  menuClassName = '',
}: CustomSelectProps<T>) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full flex items-center justify-between gap-2 bg-white border border-hairline text-ink font-semibold rounded-lg cursor-pointer hover:border-navy transition-colors focus:outline-none focus:ring-1 focus:ring-navy text-left ${buttonClassName}`}
      >
        <span className="truncate">{selectedOption?.label}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-ink-muted flex-shrink-0 transition-transform duration-150 ${
            open ? 'rotate-180 text-navy' : ''
          }`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={ariaLabel}
          className={`absolute top-full mt-1 z-40 bg-white border border-hairline rounded-lg shadow-lg py-1 max-h-[55dvh] overflow-y-auto ${
            menuAlign === 'right' ? 'right-0' : 'left-0'
          } ${menuClassName || 'w-full min-w-[200px]'}`}
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <React.Fragment key={opt.value}>
                <li role="option" aria-selected={isSelected}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(opt.value);
                      setOpen(false);
                    }}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2 text-left text-xs transition-colors ${
                      isSelected
                        ? 'bg-navy/10 text-navy font-bold'
                        : 'text-ink hover:bg-paper font-medium'
                    }`}
                  >
                    <span className="leading-snug">{opt.label}</span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-navy flex-shrink-0" />}
                  </button>
                </li>
                {opt.dividerAfter && (
                  <li aria-hidden="true" className="my-1 border-t border-hairline" />
                )}
              </React.Fragment>
            );
          })}
        </ul>
      )}
    </div>
  );
}
