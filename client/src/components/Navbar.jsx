import { useState } from 'react';
import { Menu, X, Download } from 'lucide-react';

const links = [
  ['About', 'about'],
  ['Stack', 'stack'],
  ['Projects', 'projects'],
  ['Experience', 'experience'],
  ['Contact', 'contact'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav-wrap">
      <nav className="nav glass">
        <a className="brand" href="#top">
          Anurag Ravula<span>.</span>
        </a>
        <div className={`nav-links ${open ? 'show' : ''}`}>
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </div>
        <a
          className="btn btn-small nav-cv"
          href="/Anurag-Ravula-Resume.pdf"
          target="_blank"
          rel="noreferrer"
        >
          <Download size={15} /> View/Download CV
        </a>
        <button
          className="menu-btn"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>
    </header>
  );
}