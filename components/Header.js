import Link from 'next/link';

export default function Header({ ink }) {
  return (
    <header className="header" style={{ color: ink }}>
      <nav>
        <Link href="/" aria-label="Sujyoth Karkera, home">
          <span className="nameFull">Sujyoth Karkera</span>
          <span className="nameShort">Sujyoth K.</span>
        </Link>
        <Link href="/about">About</Link>
      </nav>
    </header>
  );
}
