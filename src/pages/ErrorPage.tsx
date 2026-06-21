import React from 'react';
import { Link, useRouteError } from 'react-router';

// Non-lazy error boundary page: must be eager so it can handle lazy-load failures too
const ErrorPage: React.FC = () => {
  const error = useRouteError() as { status?: number; statusText?: string; message?: string };
  const is404 = error?.status === 404;

  return (
    <div style={{ padding: '4rem 2rem', textAlign: 'center', fontFamily: 'sans-serif' }}>
      <h1 style={{ fontSize: '5rem', margin: 0, color: '#e74c3c' }}>
        {is404 ? '404' : '⚠️'}
      </h1>
      <h2>{is404 ? 'Страница не найдена' : 'Что-то пошло не так'}</h2>
      <p style={{ color: '#666' }}>
        {error?.statusText || error?.message || 'Неизвестная ошибка'}
      </p>
      <Link
        to="/"
        style={{
          display: 'inline-block',
          marginTop: '1.5rem',
          padding: '0.75rem 2rem',
          background: '#3498db',
          color: 'white',
          borderRadius: '6px',
          textDecoration: 'none',
        }}
      >
        На главную
      </Link>
    </div>
  );
};

export default ErrorPage;
