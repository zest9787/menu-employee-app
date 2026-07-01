import { AppLayout } from './shared/layout/AppLayout';
import { AppRoutes } from './routes';

export function App() {
  return (
    <AppLayout>
      <AppRoutes />
    </AppLayout>
  );
}
