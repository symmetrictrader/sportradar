import { ThemeProvider } from './presentation/theme/ThemeProvider';
import { AuthProvider } from './presentation/state/AuthContext';
import { AppRouter } from './presentation/routes/AppRouter';
import './index.css';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppRouter />
      </AuthProvider>
    </ThemeProvider>
  );
}
