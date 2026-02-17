// Jobs Page
// Day 8 Practice - Sreejith Sreekumar
// Using service layer instead of direct data access

import { useState, useEffect } from 'react';
import JobCard from '../components/JobCard';
import Loader from '../components/Loader';
import { getAllJobs, getJobsByLocation, getJobsByType } from '../services/jobService';
import { LOCATIONS, JOB_TYPES } from '../constants/constants';

function JobsPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedLocation, setSelectedLocation] = useState('All Locations');
  const [selectedType, setSelectedType] = useState('All Types');

  // Load jobs on mount using service
  useEffect(() => {
    loadJobs();
  }, []);

  // Load all jobs from service
  const loadJobs = () => {
    setLoading(true);

    // Using service layer (not direct data!)
    const data = getAllJobs();
    setJobs(data);
    setLoading(false);
  };

  // Filter by location using service
  const handleLocationChange = (e) => {
    setSelectedLocation(e.target.value);
    const filtered = getJobsByLocation(e.target.value);
    setJobs(filtered);
  };

  // Filter by type using service
  const handleTypeChange = (e) => {
    setSelectedType(e.target.value);
    const filtered = getJobsByType(e.target.value);
    setJobs(filtered);
  };

  return (
    <div className="jobs-page">
      <div className="page-header">
        <h2>Available Jobs in Kerala</h2>
        <p className="job-count">{jobs.length} Jobs Found</p>
      </div>

      {/* Filters */}
      <div className="filters">
        <select
          value={selectedLocation}
          onChange={handleLocationChange}
          className="filter-select"
        >
          {LOCATIONS.map(location => (
            <option key={location} value={location}>{location}</option>
          ))}
        </select>

        <select
          value={selectedType}
          onChange={handleTypeChange}
          className="filter-select"
        >
          {JOB_TYPES.map(type => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>

        <button onClick={loadJobs} className="reset-btn">
          Reset Filters
        </button>
      </div>

      {/* Loading */}
      {loading && <Loader />}

      {/* Jobs Grid */}
      {!loading && jobs.length > 0 && (
        <div className="jobs-grid">
          {jobs.map(job => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}

      {/* No Results */}
      {!loading && jobs.length === 0 && (
        <div className="no-results">
          <p>No jobs found for selected filters</p>
          <button onClick={loadJobs}>Show All Jobs</button>
        </div>
      )}
    </div>
  );
}

export default JobsPage;
