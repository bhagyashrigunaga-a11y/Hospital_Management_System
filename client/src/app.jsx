import AppRouter from './routes/AppRouter';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { NotificationProvider } from './context/NotificationContext';

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <NotificationProvider>

          <AppRouter />

          <ToastContainer
            position="top-right"
            autoClose={3000}
            theme="dark"
          />

        </NotificationProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}