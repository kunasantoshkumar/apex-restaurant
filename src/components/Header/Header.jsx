import React, { useEffect, useRef, useState } from 'react';
import styles from './Header.module.css';
import logo from '../../assets/logo.svg';

const NAV_LINKS = [
  { label: 'Menu', href: '#menu' },
  { label: 'Register', href: '#register' },
  { label: 'About', href: '#about' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef(null);

  // Close the mobile menu with Escape and return focus to the toggle button.
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a className={styles.brand} href="#top" aria-label="Apex Restaurant home">
          <img className={styles.logo} src={logo} width="48" height="48" alt="Apex Restaurant logo" />
          <span className={styles.brandName}>APEX RESTAURANT</span>
        </a>

        <button
          ref={buttonRef}
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="primary-navigation"
          aria-label="Main menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className={`${styles.bars} ${open ? styles.barsOpen : ''}`} aria-hidden="true" />
        </button>

        <nav
          id="primary-navigation"
          aria-label="Primary"
          className={`${styles.nav} ${open ? styles.navOpen : ''}`}
        >
          <ul className={styles.list}>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a className={styles.link} href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
