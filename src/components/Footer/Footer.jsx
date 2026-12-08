import React from 'react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer id="about" className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.brand}>APEX RESTAURANT</p>
        <p className={styles.copy}>&copy; 2026 Apex Restaurant India</p>
      </div>
    </footer>
  );
}
