import Link from 'next/link';
import SiteNav from './SiteNav';

const mono = 'font-mono text-xs text-muted-foreground hover:text-foreground transition-colors tracking-widest uppercase';

const SOCIALS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rashadabdulsalaam/' },
  { label: 'Instagram', href: 'https://www.instagram.com/rabdulsal/' },
  { label: 'Facebook', href: 'https://www.facebook.com/270863762951685' },
];

const SITE_LINKS = [
  { label: 'About', href: '/#contact' },
  { label: 'Book', href: '/book' },
  { label: 'Advisory', href: '/advisory' },
  { label: 'Blog', href: '/blog/' },
  { label: 'AI Visibility Check', href: '/aeo' },
];

export default function BlogShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <main>{children}</main>
      <footer className="relative z-10 border-t border-[hsl(var(--border-subtle))] mt-24">
        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-mono text-[10px] text-muted-foreground tracking-widest uppercase">
              Follow along
            </p>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={mono}
                >
                  {s.label} ↗
                </a>
              ))}
            </div>
          </div>
          <div className="md:text-right">
            <p className="font-mono text-[10px] text-muted-foreground tracking-widest uppercase">
              Site
            </p>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 md:justify-end">
              {SITE_LINKS.map((l) => (
                <Link key={l.label} href={l.href} className={mono}>
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-[hsl(var(--border-subtle))]">
          <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <span className="font-mono text-[10px] text-muted-foreground tracking-widest">
              © {new Date().getFullYear()} Salaam Solutions LLC · All rights reserved
            </span>
            <div className="flex items-center gap-6">
              <Link href="/privacy" className={mono}>Privacy</Link>
              <Link href="/terms" className={mono}>Terms</Link>
              <Link href="/blog/rss.xml/" className={mono}>RSS</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
