# Day 8 Learning Notes

**Date:** February 18, 2026  
**Student:** Sreejith Sreekumar  
**Topic:** Project Structure and Clean Architecture

## What I Learned

### 1. Separation of Concerns

Each file has ONE job:
- Components = UI only
- Services = Data logic
- Constants = Fixed values
- Pages = Assemble components

### 2. Services Layer

Moved all data logic to services folder.

**Before (Day 7 - Bad):**
```jsx
// Data directly in component ❌
const jobs = [
  { id: 1, title: "Frontend Developer", ... }
];
```

**After (Day 8 - Good):**
```jsx
// Service handles data ✅
import { getAllJobs } from '../services/jobService';
const jobs = getAllJobs();
```

### 3. Constants File

All fixed values in one place.

```js
export const APP_NAME = 'Job Portal Kerala';
export const jobsData = [ ... ];
export const LOCATIONS = ['Kochi', 'Trivandrum', ...];
```

### 4. Environment Variables

Sensitive config in .env file.

```
VITE_APP_NAME=Job Portal Kerala
VITE_APP_VERSION=1.0.0
```

**Important:**
- .env added to .gitignore
- Never push to GitHub
- Vite uses import.meta.env

### 5. Filter Functions in Services

```js
// Service functions
export const getAllJobs = () => jobsData;
export const getJobsByLocation = (location) => {
  if (location === 'All Locations') return jobsData;
  return jobsData.filter(job => job.location.includes(location));
};
```

## Key Takeaways

1. Services = data logic (not in components!)
2. Constants = fixed values (not hardcoded!)
3. .env = sensitive config (not in code!)
4. Components = UI only (clean and simple!)
5. Pages = put it all together!

## What I Built

- 8 Kerala job listings (Kochi, Trivandrum, Calicut, Thrissur)
- Filter by location
- Filter by job type
- Services layer for data
- Clean architecture

---

**Internship Progress:** Day 8/70 Complete ✓
