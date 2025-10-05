import { useState } from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header>
        <h1>Tech Conference 2025</h1>
        <nav>
          <ul>
            <li><a href="#details">Details</a></li>
            <li><a href="#speakers">Speakers</a></li>
            <li><a href="#schedule">Schedule</a></li>
            <li><a href="#register">Register</a></li>
          </ul>
        </nav>
      </header>

      <section id="details">
        <h2>Event Details</h2>
        <p>Join us for fun talks on tech!</p>
        <p>Date: October 15, 2025 | Time: 9 AM - 5 PM | Venue: Online</p>
      </section>

      <section id="speakers">
        <h2>Speakers</h2>
        <div className="speaker-card">
          <img src="https://via.placeholder.com/150" alt="Jane" />
          <h3>Jane</h3>
          <p>Loves making cool apps!</p>
        </div>
        <div className="speaker-card">
          <img src="https://via.placeholder.com/150" alt="John" />
          <h3>John</h3>
          <p>Great at teaching tech!</p>
        </div>
      </section>

      <section id="schedule">
        <h2>Schedule</h2>
        <ul>
          <li>9 AM: Fun Start</li>
          <li>10 AM: Tech Game</li>
          <li>12 PM: Lunch</li>
          <li>1 PM: Chat Time</li>
          <li>4 PM: End Fun</li>
        </ul>
      </section>

      <section id="register">
        <button>Register Now</button>
      </section>

      <footer>
        <p>Contact: fun@tech.com | By Tech Kids</p>
      </footer>
    </div>
  );
}

export default App;