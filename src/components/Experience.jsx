
import { Briefcase, GraduationCap, Users } from 'lucide-react';

const experiences = [
  {
    category: 'Work Experience',
    icon: Briefcase,
    items: [
      {
        title: 'Admin / Logistik',
        company: 'PT. Modern Surya Jaya',
        type: 'Work Experience',
        description:
          'Pengalaman dalam bidang administrasi dan logistik pada proyek pembangunan jalan kereta api.'
      },
      {
        title: 'Sales',
        company: 'CV. Gadi Parama Sakti',
        type: 'Work Experience',
        description:
          'Pengalaman bekerja dalam bidang penjualan dan pelayanan pelanggan.'
      }
    ]
  },
  {
    category: 'Internship Experience',
    icon: GraduationCap,
    items: [
      {
        title: 'Web Developer',
        company: 'PT. Imersa Solusi Teknologi',
        type: 'Internship',
        description:
          'Pengalaman magang dalam bidang pengembangan website dan teknologi informasi.'
      },
      {
        title: 'KOL',
        company: 'English Cafe',
        type: 'Internship',
        description:
          'Pengalaman magang dalam bidang KOL dan aktivitas promosi digital.'
      }
    ]
  },
  {
    category: 'Organization',
    icon: Users,
    items: [
      {
        title: 'Humas',
        company: 'HMPSI Universitas Duta Bangsa Surakarta',
        type: 'Organization',
        description:
          'Berperan dalam bidang hubungan masyarakat organisasi HMPSI.'
      },
      {
        title: 'Ketua Umum HMPSI',
        company: 'Universitas Duta Bangsa Surakarta',
        type: 'Organization',
        description:
          'Memimpin organisasi Himpunan Mahasiswa Program Studi Sistem Informasi.'
      },
      {
        title: 'Koordinator Manajemen',
        company: 'UKM Pencak Silat Universitas Duta Bangsa Surakarta',
        type: 'Organization',
        description:
          'Menjalankan peran koordinasi pada bidang manajemen UKM Pencak Silat.'
      },
      {
        title: 'Ketua Komisi 4',
        company: 'DPM Universitas Duta Bangsa Surakarta',
        type: 'Organization',
        description:
          'Menjalankan tanggung jawab sebagai Ketua Komisi 4 Dewan Perwakilan Mahasiswa.'
      },
      {
        title: 'Sekretaris',
        company: 'UKM Pencak Silat Universitas Duta Bangsa Surakarta',
        type: 'Organization',
        description:
          'Menjalankan tugas kesekretariatan UKM Pencak Silat.'
      }
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="container">

        <div className="section-heading">
          <span className="hero-label">MY JOURNEY</span>

          <h2 className="section-title">
            Experience <span className="accent">&</span> Journey
          </h2>

          <p className="section-subtitle">
            Pengalaman kerja, magang, dan organisasi yang
            menjadi bagian dari perjalanan profesional saya.
          </p>
        </div>

        <div className="experience-list">

          {experiences.map((group) => {
            const Icon = group.icon;

            return (
              <div className="experience-group" key={group.category}>

                <div className="experience-category">
                  <div className="experience-category-icon">
                    <Icon size={21} />
                  </div>

                  <h3>{group.category}</h3>
                </div>

                <div className="experience-timeline">

                  {group.items.map((item, index) => (
                    <div
                      className="experience-item"
                      key={`${item.title}-${item.company}-${index}`}
                    >
                      <div className="timeline-dot"></div>

                      <div className="experience-card">

                        <span className="experience-type">
                          {item.type}
                        </span>

                        <h4>{item.title}</h4>

                        <h5>{item.company}</h5>

                        <p>{item.description}</p>

                      </div>
                    </div>
                  ))}

                </div>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}
