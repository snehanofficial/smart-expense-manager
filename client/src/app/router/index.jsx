import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { routeConfig } from './route-config.jsx';

export function createAppRouter() {
  return createBrowserRouter(routeConfig);
}

const router = createAppRouter();

export function AppRouter() {
  return <RouterProvider router={router} />;
}
