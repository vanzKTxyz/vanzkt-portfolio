
import { GraduationCap, Code2, Target } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">

        <div className="section-heading">
          <span className="hero-label">GET TO KNOW ME</span>

          <h2 className="section-title">
            About <span className="accent">Me</span>
          </h2>

          <p className="section-subtitle">
            Mengenal lebih dekat profil dan perjalanan saya.
          </p>
        </div>

        <div className="about-wrapper">

          <div className="about-content">
            <h3>
              Halo, saya <span className="accent">Fathoni Novantoro</span>
            </h3>

            <p>
              Saya merupakan mahasiswa Program Studi Sistem Informasi di 
              Universitas Duta Bangsa Surakarta yang memiliki ketertarikan 
              besar pada bidang teknologi informasi, khususnya pengembangan 
              website, pengelolaan data, dan administrasi digital.
              Saya senang mempelajari hal-hal baru di bidang teknologi serta 
              mengembangkan kemampuan dalam pemrograman, desain antarmuka, dan 
              pengelolaan sistem informasi. Saya juga memiliki semangat untuk 
              terus meningkatkan keterampilan, mengasah kemampuan berpikir logis, 
              serta mengembangkan solusi digital yang efektif dan bermanfaat.
              Melalui berbagai kegiatan pembelajaran dan proyek, saya berusaha memperluas 
              pengalaman, meningkatkan kreativitas, serta mempersiapkan diri untuk menghadapi 
              perkembangan teknologi di dunia kerja saat ini.
            </p>

            <p>
              Saya senang mempelajari teknologi baru, mengembangkan
              kemampuan teknis, serta memperoleh pengalaman melalui
              berbagai proyek, pekerjaan, dan kegiatan profesional.
            </p>

            <p>
              Saya memiliki tujuan untuk mengembangkan karier sebagai
              System Analyst dan Web Developer dengan terus meningkatkan
              kemampuan analisis dan pengembangan sistem informasi.
            </p>
          </div>

          <div className="about-details">

            <div className="about-card">
              <div className="about-card-icon">
                <GraduationCap size={25} />
              </div>

              <div>
                <h4>Pendidikan</h4>
                <p>Universitas Duta Bangsa Surakarta</p>
                <span>S1 Sistem Informasi</span>
              </div>
            </div>

            <div className="about-card">
              <div className="about-card-icon">
                <Code2 size={25} />
              </div>

              <div>
                <h4>Bidang Minat</h4>
                <p>Web Development & Information Systems</p>
                <span>Technology Enthusiast</span>
              </div>
            </div>

            <div className="about-card">
              <div className="about-card-icon">
                <Target size={25} />
              </div>

              <div>
                <h4>Tujuan Karier</h4>
                <p>Web Developer & System Analyst</p>
                <span>Continuous Learning</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
