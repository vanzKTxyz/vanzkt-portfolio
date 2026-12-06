
import { Code2 } from 'lucide-react';

const baseUrl = import.meta.env.BASE_URL;

const projects = [
  {
    number: '01',
    title: 'Sistem Buku Tamu Digital',
    category: 'Web Application',
    image: `${baseUrl}images/projects/Buku-Tamu.png`,
    description:
      'Perancangan dan pengembangan sistem buku tamu digital untuk membantu pengelolaan data kunjungan, pelayanan tamu, serta administrasi di MAN 2 Surakarta.',
    technologies: ['JavaScript', 'Next.js', 'MySQL/Spreadsheet', 'Tailwind CSS'],
    status: 'Project'
  },
  {
    number: '02',
    title: 'Sistem Informasi KulinerTerdekat',
    category: 'Web Application',
    image: `${baseUrl}images/projects/Kuliner-Terdekat.png`,
    description:
      'Pengembangan sistem informasi berbasis web untuk mengelola dan menyajikan informasi kuliner, restoran, menu, serta data pendukung kepada pengguna.',
    technologies: ['PHP', 'Laravel', 'MySQL', 'Bootstrap'],
    status: 'Project'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <div className="section-heading">
          <span className="hero-label">MY WORK</span>

          <h2 className="section-title">
            Featured <span className="accent">Projects</span>
          </h2>

          <p className="section-subtitle">
            Beberapa proyek yang menjadi bagian dari perjalanan
            saya dalam bidang teknologi dan pengembangan sistem.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-preview">
                <img
                  src={project.image}
                  alt={`Preview ${project.title}`}
                  className="project-image"
                  loading="lazy"
                />

                <span className="project-number">
                  {project.number}
                </span>
              </div>

              <div className="project-content">
                <div className="project-meta">
                  <span>
                    <Code2 size={14} />
                    {project.category}
                  </span>

                  <span className="project-status">
                    {project.status}
                  </span>
                </div>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
