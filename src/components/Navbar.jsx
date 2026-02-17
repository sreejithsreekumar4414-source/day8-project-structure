// Navbar Component
// Day 8 Practice - Sreejith Sreekumar

import { APP_NAME } from '../constants/constants';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-content">
        <div className="logo">{APP_NAME}</div>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#jobs">Jobs</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
