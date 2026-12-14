import { useEffect, useRef, useState } from 'react';
import { Sun, Moon, Monitor, Check } from 'lucide-react';
import { useTheme, type ThemePreference } from '../context/ThemeContext';

const OPTIONS: Array<{ value: ThemePreference; label: string; Icon: typeof Sun }> = [
  { value: 'light', label: 'Light', Icon: Sun },
  { value: 'dark', label: 'Dark', Icon: Moon },
  { value: 'system', label: 'System', Icon: Monitor },
];

export function ThemeSwitcher({ variant = 'dropdown' }: { variant?: 'dropdown' | 'segmented' }) {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (variant === 'segmented') {
    return (
      <div className="px-3 py-2">
        <p className="text-xs font-semibold text-[#526074] mb-2">Appearance</p>
        <div
          role="group"
          aria-label="Appearance mode"
          className="grid grid-cols-3 gap-1.5 p-1 rounded-lg bg-[#F4F6F9] border border-slate-200"
        >
          {OPTIONS.map(({ value, label, Icon }) => {
            const active = theme === value;
            return (
              <button
                key={value}
                type="button"
                aria-pressed={active}
                onClick={() => setTheme(value)}
                className={`inline-flex items-center justify-center gap-1.5 py-2 px-2 rounded-md text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[#092D62] text-white shadow-xs'
                    : 'text-[#202938] hover:bg-white/70'
                }`}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                {label}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const ActiveIcon = theme === 'system' ? Monitor : resolvedTheme === 'dark' ? Moon : Sun;

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={`Appearance: ${theme}. Change theme`}
        aria-haspopup="menu"
        aria-expanded={open}
        title={`Appearance: ${theme.charAt(0).toUpperCase() + theme.slice(1)}`}
        className="p-2.5 rounded-md text-[#202938] hover:bg-[#F4F6F9] hover:text-[#092D62] transition-colors"
      >
        <ActiveIcon className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Select appearance theme"
          className="absolute right-0 mt-2 w-40 rounded-lg bg-white border border-slate-200 shadow-lg py-1.5 z-50"
        >
          <div className="px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#526074]">
            Appearance
          </div>
          {OPTIONS.map(({ value, label, Icon }) => {
            const active = theme === value;
            return (
              <button
                key={value}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                onClick={() => {
                  setTheme(value);
                  setOpen(false);
                }}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2 text-sm transition-colors ${
                  active
                    ? 'bg-[#EBF2FA] text-[#092D62] font-semibold'
                    : 'text-[#202938] hover:bg-[#F4F6F9]'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  {label}
                </span>
                {active && <Check className="w-3.5 h-3.5 text-[#168B58]" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
