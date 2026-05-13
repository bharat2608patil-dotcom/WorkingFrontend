import React, { useEffect } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import './Layout.css';
import { Sidebar } from './Sidebar';
import { useLocation } from 'react-router-dom';

export const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const location = useLocation();
  const isHomePage = location.pathname === '/' || location.pathname === '/home';

  return (
    <div className={`layout ${!sidebarOpen ? 'sidebar-collapsed' : ''}`}>
      <Header />
      <div className={`layout-body ${!sidebarOpen ? 'sidebar-collapsed' : ''}`}>
        <Sidebar onToggle={setSidebarOpen} initialState={sidebarOpen} />
        <main className="main-content">
          {children}
        </main>
      </div>
      {!isHomePage && <Footer />}
    </div>
  );
};

export default Layout;