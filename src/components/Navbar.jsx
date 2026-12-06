
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const menus = [
  'Home',
  'About',
  'Skills',
  'Experience',
  'Education',
  'Projects',
  'Services',
  'Contact',
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container nav-wrapper">

        <a href="#home" className="logo">
          Vanz<span>KT.</span>
        </a>

        <nav className={isOpen ? 'nav-links active' : 'nav-links'}>
          {menus.map((menu) => (
            <a
              key={menu}
              href={`#${menu.toLowerCase()}`}
              onClick={() => setIsOpen(false)}
            >
              {menu}
            </a>
          ))}
        </nav>

        <button
          className="menu-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
        >
          {isOpen ? <X /> : <Menu />}
        </button>

      </div>
    </header>
  );
}
