import React from 'react';
import styles from './App.module.css';
import Header from './components/Header/Header.jsx';
import Hero from './components/Hero/Hero.jsx';
import Menu from './components/Menu/Menu.jsx';
import RegistrationForm from './components/RegistrationForm/RegistrationForm.jsx';
import Footer from './components/Footer/Footer.jsx';

export default function App() {
  return (
    <>
      <a className={styles.skipLink} href="#main">
        Skip to main content
      </a>
      <Header />
      <main id="main" className={styles.main}>
        <Hero />
        <Menu />
        <RegistrationForm />
      </main>
      <Footer />
    </>
  );
}
