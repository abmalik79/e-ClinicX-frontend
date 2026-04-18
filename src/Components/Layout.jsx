import React from 'react';
import Header from './Header';
import Footer from './Footer';

const Layout = ({ children }) => {
  return (
    <div className="d-flex flex-column min-vh-100" style={{ overflowX: 'hidden', width: '100%' }}>
      <Header />
      <main className="flex-grow-1" style={{ backgroundColor: '#f8f9fa', overflowX: 'hidden', width: '100%' }}>
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;