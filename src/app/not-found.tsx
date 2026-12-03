import Link from 'next/link';

export default function NotFound() {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: '#09090b', color: '#fafafa', fontFamily: 'sans-serif' }}>
        <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem', textAlign: 'center' }}>
          <p style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#a855f7', marginBottom: '1rem' }}>
            404
          </p>
          <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1rem' }}>
            Page not found
          </h1>
          <p style={{ color: '#a1a1aa', marginBottom: '2rem', maxWidth: '24rem' }}>
            The page you are looking for does not exist or has been moved.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link href="/fr" style={{ background: '#a855f7', color: '#fff', padding: '0.6rem 1.25rem', borderRadius: '0.125rem', textDecoration: 'none', fontSize: '0.875rem', fontWeight: 600 }}>
              Accueil (FR)
            </Link>
            <Link href="/en" style={{ border: '1px solid #3f3f46', color: '#fafafa', padding: '0.6rem 1.25rem', borderRadius: '0.125rem', textDecoration: 'none', fontSize: '0.875rem', fontWeight: 600 }}>
              Home (EN)
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
