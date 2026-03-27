'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface BreadcrumbItem {
  label: string;
  href: string;
}

export function Breadcrumb() {
  const pathname = usePathname();

  const breadcrumbMap: Record<string, BreadcrumbItem[]> = {
    '/menu': [
      { label: 'Home', href: '/' },
      { label: 'Menu', href: '/menu' }
    ],
    '/branches': [
      { label: 'Home', href: '/' },
      { label: 'Branches', href: '/branches' }
    ],
    '/contact': [
      { label: 'Home', href: '/' },
      { label: 'Contact', href: '/contact' }
    ],
    '/franchise': [
      { label: 'Home', href: '/' },
      { label: 'Franchise', href: '/franchise' }
    ],
    '/about': [
      { label: 'Home', href: '/' },
      { label: 'About Us', href: '/about' }
    ]
  };

  const items = breadcrumbMap[pathname] || [{ label: 'Home', href: '/' }];

  return (
    <nav className="w-full bg-gradient-to-r from-red-100 to-red-50 border-b-2 border-red-200">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-3">
        <div className="flex items-center gap-2 h-8">
          {items.map((item, index) => (
            <div key={item.href} className="flex items-center gap-2">
              {index > 0 && (
                <span className="text-red-400 font-bold">/</span>
              )}
              {index === items.length - 1 ? (
                <span className="text-red-700 font-semibold text-sm">{item.label}</span>
              ) : (
                <Link
                  href={item.href}
                  className="text-red-600 hover:text-red-800 transition font-semibold text-sm"
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
}
