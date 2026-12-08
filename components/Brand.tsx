import Link from 'next/link';

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className={`brand ${light ? 'brand-light' : ''}`} aria-label="Your Academy — হোম">
      <span className="brand-symbol" aria-hidden="true">
        <svg viewBox="0 0 48 48" role="img">
          <path d="M8 37 20 10l7 14 5-10 9 23h-8l-4-10-5 10h-7l-5-12-5 12Z" fill="currentColor" />
          <path d="m27 10 5-5 1 6 7-4-2 8-8 2Z" fill="#E31F1F" />
          <path d="M8 37h32" stroke="#171D3D" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </span>
      <span className="brand-copy">
        <strong>Your Academy</strong>
        <small>জ্ঞান, অনুশীলন ও অগ্রগতি</small>
      </span>
    </Link>
  );
}
