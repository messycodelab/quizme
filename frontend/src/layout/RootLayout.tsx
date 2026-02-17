import { Outlet } from 'react-router-dom';

export const RootLayout = () => (
  <div className="app-shell">
    <header className="app-header">
    </header>
    <main className="app-main">
      <Outlet />
    </main>
  </div>
);
