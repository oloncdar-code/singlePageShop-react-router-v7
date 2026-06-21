import React from 'react';
import { Product } from '../types';
import ProductCard from './ProductCard';
import styles from '../styles/ProductCatalog.module.css';

interface ProductCatalogProps {
  // Products come pre-fetched from homeLoader via useLoaderData in HomePage
  products: Product[];
}

const ProductCatalog: React.FC<ProductCatalogProps> = ({ products }) => (
  <section className={styles.catalog}>
    <h2 className={styles.title}>Каталог товаров</h2>
    <div className={styles.grid}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  </section>
);

export default ProductCatalog;
