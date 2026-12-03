import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import { NotificationProvider } from './context/NotificationContext';
import AppRouter from './routes/AppRouter';
import Preloader from './components/common/Preloader';
import Cursor from './components/common/Cursor';
import SmoothScroll from './components/common/SmoothScroll';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppProvider>
          <NotificationProvider>
            <Preloader />
            <Cursor />
            <SmoothScroll />
            <AppRouter />
          </NotificationProvider>
        </AppProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
