
import React from "react";

export default function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="logo">RRS</div>
        <div>
          <h2>RRS GLOBAL CLASSES</h2>
          <p>Learn Today, Lead Tomorrow</p>
        </div>
      </header>

      <nav className="nav">
        <a href="#home">Home</a>
        <a href="#courses">Courses</a>
        <a href="#notes">Notes</a>
        <a href="#tests">Online Test</a>
        <a href="#contact">Contact</a>
      </nav>

      <main>
        <section className="hero" id="home">
          <span className="tag">WELCOME TO RRS GLOBAL CLASSES</span>
          <h1>आपकी सफलता की शुरुआत <span>यहीं से!</span></h1>
          <p>
            Class 9th से 12th तक की पढ़ाई अब ऑनलाइन।
            बिहार बोर्ड की तैयारी करें बेहतर तरीके से।
          </p>
          <a className="primary-btn" href="#courses">Explore Courses</a>
        </section>

        <section className="section" id="courses">
          <h2>Our Courses</h2>
          <div className="cards">
            {["Class 9th", "Class 10th", "Class 11th", "Class 12th"].map(item => (
              <div className="card" key={item}>
                <h3>{item}</h3>
                <p>Bihar Board • All Subjects</p>
                <a href="#contact">Explore →</a>
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="notes">
          <h2>Notes & Study Materials</h2>
          <p>विद्यार्थियों के लिए Notes और PDF का एक ही स्थान।</p>
        </section>

        <section className="section" id="tests">
          <h2>Online Test</h2>
          <p>अपनी तैयारी को नियमित रूप से जाँचें।</p>
        </section>

        <section className="section" id="contact">
          <h2>Start Your Learning Journey</h2>
          <p>RRS GLOBAL CLASSES के साथ जुड़ें।</p>
          <a className="primary-btn" href="https://t.me/heartsraj">
            Join Telegram
          </a>
        </section>
      </main>

      <footer>
        © 2026 RRS GLOBAL CLASSES. All Rights Reserved.
      </footer>
    </div>
  );
}
