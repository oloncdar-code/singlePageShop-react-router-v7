import React, { Suspense } from 'react';
import { Provider } from 'react-redux';
import { RouterProvider } from 'react-router';
import { store } from './store';
import { router } from './router';
import LoadingSpinner from './components/LoadingSpinner';

// Suspense at the top level covers all lazy-loaded route components
const App: React.FC = () => (
  <Provider store={store}>
    <Suspense fallback={<LoadingSpinner />}>
      <RouterProvider router={router} />
    </Suspense>
  </Provider>
);

export default App;
