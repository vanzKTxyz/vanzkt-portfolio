
import { Code2, Users, Database, Monitor } from 'lucide-react';

const hardSkills = [
  'HTML',
  'CSS',
  'JavaScript',
  'React',
  'PHP',
  'Laravel',
  'Microsoft Office',
  'Web Development',
  'Data Management',
];

const softSkills = [
  'Communication',
  'Teamwork',
  'Leadership',
  'Problem Solving',
  'Time Management',
  'Adaptability',
];

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">

        <div className="section-heading">
          <span className="hero-label">MY ABILITIES</span>

          <h2 className="section-title">
            My <span className="accent">Skills</span>
          </h2>

          <p className="section-subtitle">
            Kemampuan teknis dan personal yang terus saya
            kembangkan untuk mendukung karier profesional.
          </p>
        </div>

        <div className="skills-wrapper">

          <div className="skills-card">
            <div className="skills-card-heading">
              <Code2 size={25} />
              <h3>Technical Skills</h3>
            </div>

            <p className="skills-description">
              Kemampuan teknis dalam bidang teknologi informasi.
            </p>

            <div className="skills-list">
              {hardSkills.map((skill) => (
                <span className="skill-item" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="skills-card">
            <div className="skills-card-heading">
              <Users size={25} />
              <h3>Professional Skills</h3>
            </div>

            <p className="skills-description">
              Kemampuan personal dalam bekerja dan berkolaborasi.
            </p>

            <div className="skills-list">
              {softSkills.map((skill) => (
                <span className="skill-item" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>

        </div>

        <div className="skills-note">
          <Database size={18} />
          <span>Always Learning, Always Growing.</span>
          <Monitor size={18} />
        </div>

      </div>
    </section>
  );
}
