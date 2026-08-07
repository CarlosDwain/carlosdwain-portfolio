import { workHistoryData } from './data.js';

const WorkHistory = () => {
  return (
    <div className="work-history-container">
      <h2>Work History</h2>
      <div className="work-history-grid">
        {workHistoryData.map((role) => (
          <div className="work-history-card" key={role.id}>
            <div className="work-history-card-header">
              <div>
                <h3>{role.position}</h3>
                <p className="company-name">{role.company}</p>
              </div>
              <span className="role-dates">{role.dates}</span>
            </div>
            <p className="location">{role.location}</p>
            <p className="role-description">{role.description}</p>
            {role.link && (
              <a href={role.link} target="_blank" rel="noopener noreferrer" className="work-history-link">
                View company / role
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkHistory;
