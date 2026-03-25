import { RouterProvider } from 'react-router-dom';
import { useEffect } from 'react';
import { router } from './app/router';
import { useSessionStore } from './app/store';
import './styles/global.css';
import './styles/themes/treasure.css';
import './styles/themes/space.css';
import './styles/themes/jungle.css';

export default function App() {
  const { theme } = useSessionStore();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return <RouterProvider router={router} />;
}
