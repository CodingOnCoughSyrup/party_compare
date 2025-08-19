'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useLoading } from './LoadingOverlay';
import clsx from 'clsx';

export default function Navbar() {
  const pathname = usePathname();
  const { withOverlay } = useLoading();
  const router = useRouter();
  const hidden = pathname === '/';

  const navItems = [
    { href: '/issues', label: 'Issues Addressed' },
    { href: '/protests', label: 'Protests' },
    { href: '/press', label: 'Press Meets' },
    { href: '/conferences', label: 'Conferences' },
  ];

  const handleNav = async (href: string) => {
    await withOverlay(async () => {
      router.push(href);
    });
  };

  return (
    <nav className={clsx("sticky top-0 z-40 backdrop-blur bg-white/50 border-b border-white/40", hidden && "hidden")}>
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-bold">NTK vs TVK</Link>
        <div className="flex gap-2">
          {navItems.map((n, i) => (
            <button key={n.href}
              onClick={() => handleNav(n.href)}
              className={clsx("btn", i===0 && "bg-pastelYellow", i===1 && "bg-pastelGreen", i===2 && "bg-pastelBlue", i===3 && "bg-pastelPink")}>
              {n.label}
            </button>
          ))}
          <button onClick={() => handleNav('/')}
            className="btn bg-pastelViolet">Home</button>
        </div>
      </div>
    </nav>
  );
}
