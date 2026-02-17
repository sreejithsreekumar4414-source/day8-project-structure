# Job Portal Kerala - Day 8

Project Structure and Architecture Practice

**Name:** Sreejith Sreekumar  
**Date:** February 2026  
**Topic:** Clean Architecture - Services, Constants, Environment Variables

## What I Learned Today

- Separation of concerns
- Services layer for data/API
- Constants for fixed values
- Environment variables (.env)
- Professional folder structure

## Project Structure

```
src/
├── components/        - Reusable UI components
│   ├── Navbar.jsx
│   ├── JobCard.jsx
│   └── Loader.jsx
├── pages/             - Page components
│   └── JobsPage.jsx
├── services/          - Data and API logic
│   └── jobService.js
├── constants/         - Fixed values and data
│   └── constants.js
└── assets/            - Images and styles
```

## How to Run

```bash
npm install
npm run dev
```

## Key Features

- 8 Kerala job listings
- Filter by location (Kochi, Trivandrum, Calicut, Thrissur)
- Filter by job type (Full Time, Remote, etc.)
- Services layer for data management
- Constants for app configuration
- Clean architecture pattern
