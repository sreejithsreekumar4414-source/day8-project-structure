// Job Service
// Day 8 Practice - Services Layer
// API calls moved here from components

import { jobsData } from '../constants/constants';

// Get all jobs
export const getAllJobs = () => {
  return jobsData;
};

// Get job by id
export const getJobById = (id) => {
  return jobsData.find(job => job.id === id);
};

// Filter jobs by location
export const getJobsByLocation = (location) => {
  if (location === 'All Locations') return jobsData;
  return jobsData.filter(job => job.location.includes(location));
};

// Filter jobs by type
export const getJobsByType = (type) => {
  if (type === 'All Types') return jobsData;
  return jobsData.filter(job => job.type === type);
};

// Search jobs by title
export const searchJobs = (keyword) => {
  return jobsData.filter(job =>
    job.title.toLowerCase().includes(keyword.toLowerCase())
  );
};
