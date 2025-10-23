import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import App from './App';
import Home from './pages/Home';
import AuthPage from './pages/AuthPage';
import CoursesList from './pages/CoursesList';
import CourseEdit from './pages/CourseEdit';
import ProtectedRoute from './routes/ProtectedRoute';
import './styles.css';

const router = createBrowserRouter([
  { path: '/', element: <App />, children: [
    { index: true, element: <Home /> },
    { path: 'auth', element: <AuthPage /> },
    { path: 'courses', element: <ProtectedRoute><CoursesList/></ProtectedRoute> },
    { path: 'courses/:id', element: <ProtectedRoute><CourseEdit/></ProtectedRoute> },
    { path: '*', element: <div style={{padding:24}}>Not Found</div> },
  ] }
]);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
