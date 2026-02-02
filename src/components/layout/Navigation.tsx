'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

interface NavigationProps {
  transparent?: boolean;
}

export default function Navigation({ transparent }: NavigationProps) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Auto-detect home page for transparent nav if not explicitly set
  const isTransparentMode = transparent ?? pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/rooms', label: 'Rooms' },
    { href: '/about', label: 'About' },
  ];

  const isTransparent = isTransparentMode && !isScrolled;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-20 transition-all duration-250 ${
          isTransparent
            ? 'bg-transparent'
            : 'bg-white shadow-sm'
        }`}
      >
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <Link
              href="/"
              className={`font-display text-xl font-semibold transition-colors ${
                isTransparent ? 'text-white' : 'text-linden-800'
              }`}
            >
              The Linden
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex md:items-center md:gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:underline hover:underline-offset-4 ${
                    isTransparent
                      ? 'text-white hover:text-sand-200'
                      : 'text-linden-600 hover:text-linden-800'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <button
                className="rounded-sm bg-teal-600 px-6 py-3 text-sm font-medium text-white transition-all hover:bg-teal-700 hover:shadow-md"
              >
                Reserve
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              className={`flex h-11 w-11 items-center justify-center md:hidden ${
                isTransparent ? 'text-white' : 'text-linden-800'
              }`}
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-linden-900/50 transition-opacity duration-300 md:hidden ${
          isMobileMenuOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      {/* Mobile Menu Panel */}
      <div
        className={`fixed right-0 top-0 z-50 h-full w-full max-w-sm bg-white transition-transform duration-300 ease-out md:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-end px-4">
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center text-linden-800"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-label="Close menu"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <line x1="6" y1="6" x2="18" y2="18" />
              <line x1="6" y1="18" x2="18" y2="6" />
            </svg>
          </button>
        </div>

        <nav className="flex flex-col items-center gap-8 px-8 py-12">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-display text-2xl text-linden-800 transition-colors hover:text-teal-600"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <button
            className="mt-4 w-full rounded-sm bg-teal-600 px-6 py-4 text-base font-medium text-white transition-all hover:bg-teal-700"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Reserve Your Stay
          </button>
        </nav>
      </div>
    </>
  );
}
