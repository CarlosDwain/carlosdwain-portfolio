import { workHistoryData } from './data.js';

const WorkHistory = () => {
  return (
    <section className="work-history-container">
      <div className="work-history-header">
        <div>
          <h2 className="section-title">Timeline</h2>
          <p className="section-copy">
            A personal timeline of experience, from early engineering work to my current AI/ML role.
          </p>
        </div>
      </div>
      <div className="timeline">
        {workHistoryData.map((role) => (
          <div className="timeline-item" key={role.id}>
            <div className="timeline-dot" />
            <article className={`timeline-card ${role.current ? 'current' : ''}`}>
              <div className="timeline-card-top">
                <div>
                  <h3>{role.position}</h3>
                  <p className="location">{role.location}</p>
                </div>
                <span className="role-dates">{role.dates}</span>
              </div>
              {role.highlights?.length > 0 && (
                <ul className="timeline-highlights">
                  {role.highlights.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              )}
            </article>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WorkHistory;
