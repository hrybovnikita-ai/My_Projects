import React from 'react';

function Home() {
  return (
    <div className="content-container fade-in">
      <div className="welcome-banner">
        <h2>Welcome to the Home Page!</h2>
      </div>
      <section className="content-section">
        <h3>Dashboard Overview</h3>
        <p>This is the main page of your application. Select an option from the sidebar to navigate to other pages.</p>
      </section>
    </div>
  );
}

export default Home;