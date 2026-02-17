// JobCard Component
// Day 8 Practice - Sreejith Sreekumar

function JobCard({ job }) {
  const handleApply = () => {
    alert(`Applying for ${job.title} at ${job.company}`);
  };

  return (
    <div className="job-card">
      <div className="job-type">{job.type}</div>
      <h3 className="job-title">{job.title}</h3>
      <p className="company-name">🏢 {job.company}</p>

      <div className="job-details">
        <p>📍 {job.location}</p>
        <p>💼 {job.experience}</p>
        <p>💰 {job.salary}</p>
      </div>

      <button className="apply-btn" onClick={handleApply}>
        Apply Now
      </button>
    </div>
  );
}

export default JobCard;
