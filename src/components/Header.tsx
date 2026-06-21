import React from 'react';
import { NavLink } from 'react-router';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import styles from '../styles/Header.module.css';

const Header: React.FC = () => {
  const { totalQuantity, totalAmount } = useSelector((state: RootState) => state.cart);
  // activeSection from Redux lets any page override the highlighted nav item
  const activeSection = useSelector((state: RootState) => state.router.activeSection);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <h1 className={styles.title}>🛒 Shop App</h1>
        </div>

        <nav className={styles.nav}>
          {/* NavLink adds the "active" class automatically on route match;
              we also force it active when the Redux section matches */}
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `${styles.navLink}${isActive || activeSection === 'home' ? ` ${styles.active}` : ''}`
            }
          >
            Каталог
          </NavLink>

          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `${styles.navLink}${isActive || activeSection === 'cart' ? ` ${styles.active}` : ''}`
            }
            style={{ position: 'relative' }}
          >
            Корзина
            {totalQuantity > 0 && (
              <span className={styles.cartBadge}>{totalQuantity}</span>
            )}
          </NavLink>
        </nav>

        <div className={styles.cartInfo}>
          {totalQuantity > 0 && (
            <div className={styles.cartSummary}>
              <span className={styles.cartCount}>{totalQuantity} товаров</span>
              <span className={styles.cartTotal}>{totalAmount.toFixed(2)} ₽</span>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
