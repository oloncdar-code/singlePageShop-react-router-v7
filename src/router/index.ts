import React, { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router';
import Layout from '../components/Layout';
import HomePage from '../pages/HomePage';
import ErrorPage from '../pages/ErrorPage';
import LoadingSpinner from '../components/LoadingSpinner';
import { homeLoader, productLoader } from './loaders';

// Lazy-loaded pages — satisfies the "min 2 pages via React.lazy()" requirement
const CartPage = lazy(() => import('../pages/CartPage'));
const ProductPage = lazy(() => import('../pages/ProductPage'));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'));

// Wraps a lazy component in Suspense; uses createElement because this is a .ts file (no JSX)
const withSuspense = (
  Component: React.LazyExoticComponent<React.ComponentType>
): React.ReactElement =>
  React.createElement(
    Suspense,
    { fallback: React.createElement(LoadingSpinner) },
    React.createElement(Component)
  );

export const router = createBrowserRouter([
  {
    // Layout renders <Outlet /> — all child routes render inside it
    element: React.createElement(Layout),
    errorElement: React.createElement(ErrorPage),
    children: [
      {
        path: '/',
        element: React.createElement(HomePage),
        loader: homeLoader,
      },
      {
        path: '/product/:id',
        element: withSuspense(ProductPage),
        loader: productLoader,
      },
      {
        path: '/cart',
        element: withSuspense(CartPage),
      },
      {
        path: '*',
        element: withSuspense(NotFoundPage),
      },
    ],
  },
]);
