
import { Code2, ArrowUp } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <a href="#home" className="footer-logo">
            Vanz<span>KT</span>.
          </a>

          <p>
            Membangun solusi digital melalui teknologi dan kreativitas.
          </p>

          <a href="#home" className="footer-back-top">
            Kembali ke atas
            <ArrowUp size={16} />
          </a>
        </div>

        <div className="footer-bottom">
          <span>
            <Code2 size={15} />
            Designed & Developed by Fathoni Novantoro
          </span>

          <p>
            © {new Date().getFullYear()} VanzKT. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
