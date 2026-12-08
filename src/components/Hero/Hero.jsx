import React from 'react';
import styles from './Hero.module.css';
import heroImage from '../../assets/hero.svg';

export default function Hero() {
  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>FRESH INDIAN TABLE</p>
          <h1 id="hero-heading" className={styles.heading}>
            Good food.
            <br />
            Better together.
          </h1>
          <p className={styles.subtitle}>Seasonal Indian favourites, served with a warm welcome.</p>
          <a className={styles.cta} href="#register">
            Join our table
          </a>
        </div>
        <img
          className={styles.image}
          src={heroImage}
          width="640"
          height="400"
          alt="A plate of seasonal Indian food with rice, paneer and chutneys on a wooden table"
          fetchPriority="high"
        />
      </div>
    </section>
  );
}
