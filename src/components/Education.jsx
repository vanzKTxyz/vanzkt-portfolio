
import { GraduationCap, Calendar, MapPin } from 'lucide-react';

const educations = [
  {
    level: 'Sekolah Dasar',
    institution: 'SD N 2 Bulan',
    period: '2008 - 2014',
    location: 'Klaten',
    description: 'Pendidikan Sekolah Dasar.'
  },
  {
    level: 'Sekolah Menengah Pertama',
    institution: 'SMP N 2 Juwiring',
    period: '2014 - 2017',
    location: 'Klaten',
    description: 'Pendidikan Sekolah Menengah Pertama.'
  },
  {
    level: 'Sekolah Menengah Kejuruan',
    institution: 'SMK Muhammadiyah 1 Sukoharjo',
    period: '2017 - 2020',
    location: 'Sukoharjo',
    description: 'Jurusan Rekayasa Perangkat Lunak (RPL).'
  },
  {
    level: 'Sarjana (S1)',
    institution: 'Universitas Duta Bangsa Surakarta',
    period: '2023 - Sekarang',
    location: 'Surakarta',
    description: 'Fakultas Ilmu Komputer - Program Studi Sistem Informasi.',
    specialization: 'Peminatan: Sistem Informasi Enterprise'
  }
];

export default function Education() {
  return (
    <section id="education" className="section education">
      <div className="container">

        <div className="section-heading">
          <span className="hero-label">MY EDUCATION</span>

          <h2 className="section-title">
            Education <span className="accent">&</span> Academic
          </h2>

          <p className="section-subtitle">
            Perjalanan pendidikan dan pengembangan akademik saya.
          </p>
        </div>

        <div className="education-list">
          {educations.map((item) => (
            <article className="education-card" key={item.institution}>

              <div className="education-icon">
                <GraduationCap size={25} />
              </div>

              <div className="education-content">

                <span className="education-status">
                  {item.level}
                </span>

                <h3>{item.institution}</h3>

                <div className="education-meta">
                  <span>
                    <Calendar size={15} />
                    {item.period}
                  </span>

                  {item.location && (
                    <span>
                      <MapPin size={15} />
                      {item.location}
                    </span>
                  )}
                </div>

                <p>{item.description}</p>

                {item.specialization && (
                  <p className="education-specialization">
                    {item.specialization}
                  </p>
                )}

              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
