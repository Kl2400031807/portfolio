'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { NAV_ITEMS } from '@/data/portfolio';
import { ResumeLink } from './ResumeLink';
import { useThemeContext } from './ThemeProvider';

const MOBILE_BREAKPOINT = 980;
const NAV_IDS = new Set<string>(NAV_ITEMS.map((item) => item.id));

export function Navbar() {
  const { theme, toggleTheme } = useThemeContext();
  const [activeId, setActiveId] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [indicator, setIndicator] = useState({ x: 0, width: 0 });
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const sections = document.querySelectorAll('main section[id]');
    if (!sections.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;

        const id = visible.target.id;
        if (id === 'education') {
          setActiveId('about');
          return;
        }
        if (NAV_IDS.has(id)) setActiveId(id);
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const measureIndicator = useCallback(() => {
    const list = listRef.current;
    if (!list || list.getClientRects().length === 0) return;

    const active = list.querySelector<HTMLElement>('.nav-link.is-active');
    if (!active) {
      setIndicator({ x: 0, width: 0 });
      return;
    }

    const listRect = list.getBoundingClientRect();
    const rect = active.getBoundingClientRect();
    const inset = 12;
    setIndicator({
      x: rect.left - listRect.left + inset,
      width: Math.max(rect.width - inset * 2, 8),
    });
  }, []);

  useEffect(() => {
    measureIndicator();
    const list = listRef.current;
    if (!list) return;

    const observer = new ResizeObserver(measureIndicator);
    observer.observe(list);
    window.addEventListener('resize', measureIndicator);
    const fonts = document.fonts;
    fonts?.ready.then(measureIndicator).catch(() => undefined);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measureIndicator);
    };
  }, [measureIndicator, activeId]);

  useEffect(() => {
    document.body.classList.toggle('nav-open', mobileOpen);
    return () => document.body.classList.remove('nav-open');
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const drawer = drawerRef.current;
    const focusable = drawer?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
    focusable?.[0]?.focus();
  }, [mobileOpen]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (!mobileOpen) return;

      if (event.key === 'Escape') {
        setMobileOpen(false);
        menuBtnRef.current?.focus();
        return;
      }

      if (event.key !== 'Tab') return;
      const drawer = drawerRef.current;
      const focusable = drawer
        ? Array.from(drawer.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'))
        : [];
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    }

    function handleResize() {
      if (window.innerWidth > MOBILE_BREAKPOINT && mobileOpen) {
        setMobileOpen(false);
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileOpen]);

  const isLight = theme === 'light';

  return (
    <header className="site-header" id="site-header">
      <div className="container header-inner">
        <a href="#home" className="brand-mark" aria-label="Datla Akshaya Home">
          <span className="brand-glyph" aria-hidden="true">
            ~/
          </span>
          <span className="brand-name">datla.akshaya</span>
        </a>

        <nav className="primary-nav" id="primary-nav" aria-label="Primary Navigation">
          <ul
            className="nav-list"
            ref={listRef}
            style={{
              ['--nav-x' as string]: `${indicator.x}px`,
              ['--nav-w' as string]: `${indicator.width}px`,
            }}
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`nav-link${isActive ? ' is-active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
            <li className="nav-indicator" aria-hidden="true" />
          </ul>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="theme-toggle"
            id="theme-toggle"
            onClick={toggleTheme}
            aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
            aria-pressed={isLight}
            title="Toggle color theme"
          >
            <svg
              className="icon-sun"
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2" />
              <path d="M12 20v2" />
              <path d="m4.93 4.93 1.41 1.41" />
              <path d="m17.66 17.66 1.41 1.41" />
              <path d="M2 12h2" />
              <path d="M20 12h2" />
              <path d="m6.34 17.66-1.41 1.41" />
              <path d="m19.07 4.93-1.41 1.41" />
            </svg>
            <svg
              className="icon-moon"
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
          </button>

          <ResumeLink className="btn btn-sm btn-outline resume-trigger">
            <span>Resume</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 17 17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </ResumeLink>

          <button
            ref={menuBtnRef}
            type="button"
            className="mobile-menu-toggle"
            id="mobile-menu-toggle"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span className="hamburger-lines" aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      <div
        className="mobile-drawer"
        id="mobile-drawer"
        ref={drawerRef}
        hidden={!mobileOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <nav aria-label="Mobile Navigation">
          <ul className="mobile-nav-list">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`mobile-nav-link${isActive ? ' is-active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mobile-drawer-footer">
            <ResumeLink
              className="btn btn-outline btn-full resume-trigger"
              onClick={() => setMobileOpen(false)}
            >
              <span>Download Resume</span>
            </ResumeLink>
          </div>
        </nav>
      </div>
    </header>
  );
}
