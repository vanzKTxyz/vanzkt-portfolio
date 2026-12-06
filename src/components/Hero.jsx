
import {
  Code2,
  Mail,
  ArrowUpRight,
  Download
} from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-wrapper">

        <div className="hero-content">

          <span className="hero-label">
            INFORMATION SYSTEMS STUDENT
          </span>

          <h1>
            Halo, saya
            <br />
            <span>Fathoni Novantoro.</span>
          </h1>

          <h2>
            Information Systems Student
          </h2>

          <p>
            Saya memiliki ketertarikan pada teknologi informasi,
            pengembangan website, pengelolaan data, dan administrasi
            digital. Saya senang mempelajari hal baru serta
            mengembangkan solusi berbasis teknologi.
          </p>

          <div className="hero-buttons">

            <a
                href="/_CV%20FATHONI%20(5).pdf"
                download="CV-Fathoni-Novantoro.pdf"
                className="btn btn-primary"
            >
            <Download size={18} />
            Download CV
            </a>

            <a href="#projects" className="btn btn-outline">
              Explore Projects
              <ArrowUpRight size={18} />
            </a>

          </div>

          <div className="hero-socials">

            <a
              href="https://github.com/vanzKTxyz"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              <Code2 />
            </a>

            <a
              href="#contact"
              aria-label="Contact"
              title="Contact"
            >
              <Mail />
            </a>

          </div>

        </div>

        <div className="hero-image">
          <div className="image-frame">
            <img
              src="/images/ftn.jpg"
              alt="Fathoni Novantoro"
            />
          </div>

          <div className="image-decoration"></div>
        </div>

      </div>
    </section>
  );
}
