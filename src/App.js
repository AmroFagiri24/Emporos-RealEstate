import React, { useState } from 'react';
import Header from './components/Header';
import Home from './pages/Home';
import Properties from './pages/Properties';
import Hotels from './pages/Hotels';
import About from './pages/About';
import Contact from './pages/Contact';
import Admin from './pages/Admin';
import Login from './components/Login';
import WhatsAppFloat from './components/WhatsAppFloat';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handlePageChange = (page) => {
    if (page === 'admin') {
      setCurrentPage('admin');
    } else {
      setCurrentPage('home');
      setTimeout(() => {
        const element = document.getElementById(page);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentPage('home');
  };

  if (currentPage === 'admin') {
    if (!isAuthenticated) {
      return <Login onLogin={setIsAuthenticated} />;
    }
    return (
      <>
        <Header currentPage={currentPage} setCurrentPage={handlePageChange} />
        <Admin onLogout={handleLogout} />
      </>
    );
  }

  return (
    <div className="App">
      <Header currentPage={currentPage} setCurrentPage={handlePageChange} />
      
      <div id="home">
        <Home />
      </div>
      
      <div id="properties">
        <Properties />
      </div>
      
      <div id="hotels">
        <Hotels />
      </div>
      
      <div id="about">
        <About />
      </div>
      
      <div id="contact">
        <Contact />
      </div>
      
      <WhatsAppFloat />
    </div>
  );
}

export default App;
