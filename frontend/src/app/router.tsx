import { createBrowserRouter } from 'react-router-dom';
import Home from '../pages/Home/Home';
import World from '../pages/World/World';
import Quiz from '../pages/Quiz/Quiz';
import Results from '../pages/Results/Results';
import Profile from '../pages/Profile/Profile';
import Settings from '../pages/Settings/Settings';

export const router = createBrowserRouter([
  { path: '/', element: <Home /> },
  { path: '/world/:worldId', element: <World /> },
  { path: '/quiz/:worldId/:quizType', element: <Quiz /> },
  { path: '/results', element: <Results /> },
  { path: '/profile', element: <Profile /> },
  { path: '/settings', element: <Settings /> },
]);
