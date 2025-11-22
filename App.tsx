import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Shop from './components/Shop';
import About from './components/About';
import Markets from './components/Markets';
import Footer from './components/Footer';
import AdminDashboard from './components/AdminDashboard';
import { Page } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.HOME);

  const renderPage = () => {
    switch (currentPage) {
      case Page.HOME:
        return (
          <>
            <Hero setPage={setCurrentPage} />
            <Shop />
            <About />
          </>
        );
      case Page.SHOP:
        return <Shop />;
      case Page.ABOUT:
        return <About />;
      case Page.MARKETS:
        return <Markets />;
      case Page.DASHBOARD:
        return <AdminDashboard />;
      default:
        return <Hero setPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar currentPage={currentPage} setPage={setCurrentPage} />
      
      <main className="flex-grow">
        {renderPage()}
      </main>

      <Footer />
    </div>
  );
};

export default App;
