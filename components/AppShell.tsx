'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { usePrivy } from '@privy-io/react-auth';
import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import styles from './AppShell.module.css';

const NAV_LINKS = [
  { href: '/learn', label: 'Learn' },
  { href: '/leaderboard', label: 'Leaderboard' },
  { href: '/certificate', label: 'Certs' },
  { href: '/dashboard', label: 'Profile' },
];

export function AppNav() {
  const path = usePathname();
  const { logout } = usePrivy();
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const menuId = useId();

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  // Close on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [path]);

  // Escape key
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMenu();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen, closeMenu]);

  // Outside tap/click
  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node | null;
      if (navRef.current && target && !navRef.current.contains(target)) {
        closeMenu();
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('touchstart', onPointerDown, { passive: true });
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('touchstart', onPointerDown);
    };
  }, [menuOpen, closeMenu]);

  const handleLogout = useCallback(async () => {
    closeMenu();
    await logout();
  }, [closeMenu, logout]);

  return (
    <>
      {menuOpen && (
        <button
          type="button"
          className={styles.backdrop}
          aria-label="Close navigation menu"
          tabIndex={-1}
          onClick={closeMenu}
        />
      )}

      <nav ref={navRef} className={styles.nav} aria-label="Main">
        <div className={styles.bar}>
          <Link href="/learn" className={styles.logo} onClick={closeMenu}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-mark.png" alt="" className={styles.logoMark} />
            <span className={styles.logoWord}>
              Pull<span style={{ color: '#9D6FFF' }}>Chain</span>
              <span style={{ color: '#FACC15' }}>.</span>
            </span>
          </Link>

          {/* Desktop navigation — CSS-hidden below 769px */}
          <div className={styles.desktopNav}>
            {NAV_LINKS.map((link) => {
              const active = path.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`${styles.navLink}${active ? ` ${styles.navLinkActive}` : ''}`}
                >
                  {link.label}
                </Link>
              );
            })}
            <button type="button" onClick={() => void handleLogout()} className={styles.logoutBtn}>
              Logout
            </button>
          </div>

          {/* Mobile menu control — CSS-hidden above 768px */}
          <button
            type="button"
            className={styles.menuToggle}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span
              className={`${styles.menuIcon}${menuOpen ? ` ${styles.menuIconOpen}` : ''}`}
              aria-hidden
            >
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>

        <AnimatePresence initial={false}>
          {menuOpen && (
            <motion.div
              id={menuId}
              key="mobile-panel"
              className={styles.mobilePanel}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
            >
              <ul className={styles.mobileList}>
                {NAV_LINKS.map((link) => {
                  const active = path.startsWith(link.href);
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className={`${styles.mobileLink}${active ? ` ${styles.mobileLinkActive}` : ''}`}
                        onClick={closeMenu}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className={styles.mobileLogoutWrap}>
                <button type="button" className={styles.mobileLogout} onClick={() => void handleLogout()}>
                  Logout
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}

export function Loader() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--void-01)',
      }}
    >
      <motion.div
        animate={{ opacity: [0.2, 1, 0.2] }}
        transition={{ duration: 1.4, repeat: Infinity }}
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: '10px',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: 'var(--ink-tertiary)',
        }}
      >
        Loading…
      </motion.div>
    </div>
  );
}

export function Empty({ message, cta }: { message: string; cta?: { label: string; href: string } }) {
  return (
    <div
      style={{
        padding: '56px 32px',
        textAlign: 'center',
        border: '1px solid var(--void-05)',
        background: 'var(--void-02)',
      }}
    >
      <p
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: '12px',
          color: 'var(--ink-tertiary)',
          lineHeight: 1.8,
          marginBottom: cta ? '20px' : 0,
        }}
      >
        {message}
      </p>
      {cta && (
        <Link
          href={cta.href}
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '10px',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: '#9D6FFF',
            textDecoration: 'none',
            borderBottom: '1px solid rgba(124, 58, 237, 0.3)',
          }}
        >
          {cta.label} →
        </Link>
      )}
    </div>
  );
}
