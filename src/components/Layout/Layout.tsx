import React from 'react';
import { Outlet } from 'react-router';
import Header from '../Header';
import styles from '../../styles/Layout.module.css';

// Outlet renders whichever child route is currently active
const Layout: React.FC = () => (
  <div className={styles.layout}>
    <Header />
    <main className={styles.main}>
      <Outlet />
    </main>
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <p>&copy; 2025 Магазин товаров. Все права защищены.</p>
        <p>Создано с ❤️ на OTUS JavaScript Pro</p>
      </div>
    </footer>
  </div>
);

export default Layout;
