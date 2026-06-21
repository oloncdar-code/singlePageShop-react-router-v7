import React from 'react';
import { Link } from 'react-router';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { addToCart } from '../store/cartSlice';
import { Product } from '../types';
import styles from '../styles/ProductCard.module.css';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const dispatch = useDispatch();
  const cartItem = useSelector((state: RootState) =>
    state.cart.items.find((item) => item.id === product.id)
  );

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        id: product.id,
        title: product.title,
        price: product.price,
        thumbnail: product.thumbnail,
        quantity: 1,
      })
    );
  };

  return (
    <div className={styles.card}>
      {/* Link to product detail page — replaces the previous alert() */}
      <Link to={`/product/${product.id}`} className={styles.imageLink}>
        <img src={product.thumbnail} alt={product.title} className={styles.image} />
      </Link>

      <div className={styles.content}>
        <Link to={`/product/${product.id}`} className={styles.titleLink}>
          <h3 className={styles.title}>{product.title}</h3>
        </Link>
        <p className={styles.price}>{product.price} ₽</p>
        <p className={styles.description}>{product.description}</p>
      </div>

      <div className={styles.buttonContainer}>
        <button onClick={handleAddToCart} className={styles.addButton}>
          Добавить в корзину
        </button>
        <Link to={`/product/${product.id}`} className={styles.detailButton}>
          Подробнее
        </Link>
        {cartItem && <span className={styles.quantity}>{cartItem.quantity}</span>}
      </div>
    </div>
  );
};

export default ProductCard;
