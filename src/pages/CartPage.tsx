import React, { useEffect } from 'react';
import { Link } from 'react-router';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../store';
import { setActiveSection } from '../store/routerSlice';
import Cart from '../components/Cart';
import styles from '../styles/App.module.css';

const CartPage: React.FC = () => {
  const { items } = useSelector((state: RootState) => state.cart);
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(setActiveSection('cart'));
  }, [dispatch]);

  return (
    <div className={styles.pageContainer}>
      {items.length === 0 ? (
        <div className={styles.centerContent}>
          <div style={{ textAlign: 'center' }}>
            <h2>Ваша корзина пуста</h2>
            <p>Добавьте товары из каталога, чтобы они появились здесь.</p>
            <Link
              to="/"
              style={{
                display: 'inline-block',
                marginTop: '1rem',
                padding: '0.75rem 1.5rem',
                backgroundColor: '#007bff',
                color: 'white',
                borderRadius: '6px',
                fontWeight: 'bold',
                textDecoration: 'none',
              }}
            >
              Перейти к каталогу
            </Link>
          </div>
        </div>
      ) : (
        <Cart />
      )}
    </div>
  );
};

export default CartPage;
