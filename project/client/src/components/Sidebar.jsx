import React from 'react';
import { Link } from 'react-router-dom';

function Sidebar({ isSidebarOpen, toggleSidebar }) {
  return (
    <>
      <div className={`sidebar-overlay ${isSidebarOpen ? 'open' : ''}`} onClick={toggleSidebar}></div>
      <aside className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h2>Navigation</h2>
          <button className="btn-close" onClick={toggleSidebar}>✕</button>
        </div>
        <nav className="sidebar-nav">
          <Link to="/" onClick={toggleSidebar}>Home</Link>
          <Link to="/features" onClick={toggleSidebar}>Core Features</Link>
          <Link to="/gallery" onClick={toggleSidebar}>Gallery</Link>
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;