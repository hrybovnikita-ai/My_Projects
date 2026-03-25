import React from 'react';

function Header({ toggleSidebar, toggleTheme, theme, isLoggedIn, handleLogout }) {
  return (
    <header className="app-header">
      <div className="header-left">
        <button className="btn-menu" onClick={toggleSidebar}>☰</button>
        <h1>My React Project</h1>
      </div>
      <div className="header-actions">
        <button className="btn-theme-toggle" onClick={toggleTheme}>
          {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
        </button>
        {isLoggedIn && <button className="btn-secondary" onClick={handleLogout}>Logout</button>}
      </div>
    </header>
  );
}

export default Header;