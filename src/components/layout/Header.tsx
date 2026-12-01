import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';

import { ThemeToggle } from '@/components/ui';
import { HOME_SECTIONS, NAVIGATION } from '@/constants/navigation';
import { DURATION, EASE_EDITORIAL } from '@/constants/motion';
import { PROFILE } from '@/data';
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock';
import { useScrolled } from '@/hooks/useScrolled';
import { withBase } from '@/utils/base-path';
import { cn } from '@/utils/cn';

export function Header() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled();
  const location = useLocation();
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useBodyScrollLock(open);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!open) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    // Captured now: by cleanup time the ref may point somewhere else.
    const toggle = toggleRef.current;

    window.addEventListener('keydown', onKeyDown);
    panelRef.current?.focus();

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      // Returning focus to the toggle keeps keyboard navigation in place.
      toggle?.focus();
    };
  }, [open]);

  return (
    <header
      className={cn(
        'bg-canvas/95 sticky top-0 z-40 border-b transition-colors duration-300',
        scrolled ? 'border-line' : 'border-transparent',
      )}
    >
      <div className="shell flex h-18 items-center justify-between gap-6">
        <Link
          to="/"
          className="group flex items-baseline gap-3"
          aria-label={`${PROFILE.name}, back to home`}
        >
          <span className="font-display text-xl tracking-tight">{PROFILE.name}</span>
          <span className="eyebrow text-ink-subtle hidden sm:inline">{PROFILE.title}</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {NAVIGATION.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                cn(
                  'hover:text-ink relative py-1 text-sm transition-colors duration-200',
                  isActive ? 'text-ink' : 'text-ink-muted',
                )
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'bg-clay absolute -bottom-0.5 left-0 h-px transition-all duration-300',
                      isActive ? 'w-full' : 'w-0',
                    )}
                  />
                </>
              )}
            </NavLink>
          ))}
          <a
            href={withBase('/#contact')}
            className="border-line-strong hover:border-ink rounded-full border px-5 py-2 text-sm transition-colors duration-200"
          >
            Contact
          </a>
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="border-line-strong hover:border-ink flex size-11 items-center justify-center rounded-full border transition-colors duration-200"
          >
            {open ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: DURATION.fast, ease: EASE_EDITORIAL }}
            className="bg-canvas border-line fixed inset-x-0 top-18 bottom-0 z-40 overflow-y-auto border-t md:hidden"
          >
            <nav aria-label="Mobile navigation" className="shell flex flex-col py-10">
              {NAVIGATION.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="border-line flex items-baseline justify-between gap-4 border-b py-5"
                >
                  <span className="font-display text-3xl">{item.label}</span>
                  <span className="text-ink-subtle text-right text-xs">{item.description}</span>
                </Link>
              ))}
              <p className="eyebrow text-ink-subtle mt-10 mb-4">On this page</p>
              {HOME_SECTIONS.map((item) => (
                <a
                  key={item.to}
                  href={withBase(item.to)}
                  onClick={() => setOpen(false)}
                  className="text-ink-muted hover:text-ink py-2 text-base transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
