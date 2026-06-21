import React, { useEffect } from 'react';
import { useLoaderData } from 'react-router';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../store';
import { setActiveSection } from '../store/routerSlice';
import ProductCatalog from '../components/ProductCatalog';
import { Product } from '../types';
import styles from '../styles/App.module.css';

interface HomeLoaderData {
  products: Product[];
}

const HomePage: React.FC = () => {
  // Products arrive pre-fetched by homeLoader — no loading spinner needed here
  const { products } = useLoaderData() as HomeLoaderData;
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(setActiveSection('home'));
  }, [dispatch]);

  return (
    <div className={styles.pageContainer}>
      <ProductCatalog products={products} />
    </div>
  );
};

export default HomePage;
