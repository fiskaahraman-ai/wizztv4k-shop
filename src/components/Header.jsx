'use client';
import Link from '@/components/Link';
import { useEffect, useState } from 'react';
import Logo from './Logo';
import { IconMenu, IconClose } from './Icons';
import { nav } from '@/config/site';

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`wz-header${open ? ' menu-open' : ''}`}>
      <div className="wz-wrap wz-header-row">
        <Link href="/" className="wz-logo-link" aria-label="WizzTV home" onClick={close}>
          <Logo />
        </Link>
        <nav className="wz-nav" aria-label="Main">
          {nav.main.map((l) => (
            <Link key={l.href} href={l.href}>{l.label}</Link>
          ))}
        </nav>
        <div className="wz-header-cta">
          <Link href="/pricing/" className="wz-btn wz-btn--sm">See the 4K plans</Link>
        </div>
        <button
          type="button"
          className="wz-burger"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <IconClose /> : <IconMenu />}
        </button>
      </div>
      <div id="mobile-menu" className={`wz-drawer${open ? ' wz-open' : ''}`}>
        <nav aria-label="Mobile">
          <Link href="/" onClick={close}>Home</Link>
          {nav.main.map((l) => (
            <Link key={l.href} href={l.href} onClick={close}>{l.label}</Link>
          ))}
          {nav.more.map((l) => (
            <Link key={l.href} href={l.href} onClick={close}>{l.label}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
