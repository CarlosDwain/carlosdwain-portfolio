import skillsData from './skillsData'; // Adjust the path as needed

const Skills = () => {
  return (
    <section className="skills-container">
      <div className="skills-header">
        <div>
          <h2 className="section-title">Tech Stack</h2>
        </div>
      </div>

      <div className="skills-categories">
        {skillsData.map((group) => (
          <div key={group.category} className="skills-category">
            <div className="skills-category-head">
              <h3>{group.category}</h3>
              <p>{group.description}</p>
            </div>
            <div className="skill-chips">
              {group.skills.map((skill) => (
                <span key={skill.name} className="skill-chip">
                  <i className={skill.iconClass} aria-hidden="true" />
                  <span>{skill.name}</span>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
