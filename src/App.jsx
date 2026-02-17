// Main App Component
// Day 8 Practice - Sreejith Sreekumar

import Navbar from './components/Navbar';
import JobsPage from './pages/JobsPage';
import { APP_NAME, APP_VERSION } from './constants/constants';
import './App.css';

function App() {
  return (
    <div className="app">
      <Navbar />

      <main className="main-content">
        <div className="hero-section">
          <h1>Find Your Dream Job in Kerala 🌴</h1>
          <p>Connecting Kerala professionals with top companies</p>
        </div>

        <JobsPage />
      </main>

      <footer className="app-footer">
        <p>{APP_NAME} v{APP_VERSION}</p>
        <p>Made by Sreejith Sreekumar - Day 8 Practice</p>
      </footer>
    </div>
  );
}

export default App;
