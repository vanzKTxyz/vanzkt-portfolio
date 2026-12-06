
import {
  Code2,
  Database,
  Monitor,
  FileText,
  Settings,
  LayoutDashboard
} from 'lucide-react';

const services = [
  {
    icon: Code2,
    title: 'Web Development',
    description:
      'Pengembangan website dengan tampilan responsif menggunakan teknologi web sesuai kebutuhan.'
  },
  {
    icon: Database,
    title: 'Database Management',
    description:
      'Pengelolaan database untuk menyimpan, mengatur, dan mengelola data secara terstruktur.'
  },
  {
    icon: Monitor,
    title: 'System Analysis',
    description:
      'Analisis kebutuhan sistem dan penyusunan rancangan solusi teknologi informasi.'
  },
  {
    icon: FileText,
    title: 'Data Management',
    description:
      'Pengelolaan data dan dokumen secara sistematis untuk mendukung kebutuhan administrasi.'
  },
  {
    icon: Settings,
    title: 'IT Administration',
    description:
      'Dukungan administrasi teknologi informasi dan pengelolaan kebutuhan operasional.'
  },
  {
    icon: LayoutDashboard,
    title: 'UI Design',
    description:
      'Pembuatan rancangan antarmuka website yang sederhana, modern, dan mudah digunakan.'
  }
];

export default function Services() {
  return (
    <section id="services" className="section services">
      <div className="container">

        <div className="section-heading">
          <span className="hero-label">WHAT I DO</span>

          <h2 className="section-title">
            My <span className="accent">Services</span>
          </h2>

          <p className="section-subtitle">
            Bidang layanan yang saya minati dan kembangkan
            berdasarkan kemampuan serta pengalaman.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article className="service-card" key={service.title}>
                <div className="service-icon">
                  <Icon size={28} />
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
