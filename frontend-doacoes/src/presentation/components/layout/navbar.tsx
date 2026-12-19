import Image from 'next/image';
import { NAV_ITEMS, type SectionId } from '@/presentation/config/navigation';

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
  onOpenAccess: () => void;
}

export function Navbar({ activeSection, onNavigate, onOpenAccess }: NavbarProps) {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <div
          className="navbar-brand"
          onClick={() => onNavigate('inicio')}
          role="button"
          tabIndex={0}
        >
          <Image
            src="/logo.png"
            alt="Casa São Domingos Sávio"
            width={44}
            height={44}
            className="navbar-logo"
            onError={(event) => {
              event.currentTarget.style.display = 'none';
            }}
          />
          <div className="navbar-title">
            <span>Casa São</span>
            <span>Domingos Sávio</span>
          </div>
        </div>

        <nav className="navbar-links">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => onNavigate(item.id)}
            >
              {item.label}
            </button>
          ))}
          <button className="btn-access" onClick={onOpenAccess}>
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            Acesso
          </button>
        </nav>
      </div>
    </header>
  );
}
