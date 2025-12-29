"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Delay setting mounted to avoid hydration mismatch
    const timer = setTimeout(() => {
      setMounted(true);
    }, 0);
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener("scroll", handleScroll);
    
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    // Only manipulate body overflow after component has mounted
    if (typeof window !== "undefined") {
      if (isMobileMenuOpen) {
        document.body.style.overflow = "hidden";
      } else {
        document.body.style.overflow = "";
      }
      return () => {
        document.body.style.overflow = "";
      };
    }
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  // Ensure initial render matches server (mounted starts as false)
  // Ensure initial render matches server (mounted starts as false on both)
  // Only change className after hydration is complete
  const shouldBeAbsolute = isHomePage && !isScrolled && mounted;
  const shouldHaveBackground = (isScrolled && mounted) || !isHomePage;

  // Use consistent initial className for server and client
  const navClassName = mounted
    ? `${
        shouldBeAbsolute ? "absolute" : "sticky"
      } ${shouldBeAbsolute ? "top-8" : "top-0"} left-0 right-0 z-40 transition-all duration-300 ${
        shouldHaveBackground
          ? "bg-primary-green/95 backdrop-blur-sm text-white shadow-lg"
          : "bg-transparent text-white"
      }`
    : `sticky top-0 left-0 right-0 z-40 transition-all duration-300 ${
        !isHomePage
          ? "bg-primary-green/95 backdrop-blur-sm text-white shadow-lg"
          : "bg-transparent text-white"
      }`;

  return (
    <nav
      suppressHydrationWarning
      className={navClassName}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center md:mt-0 mt-4">
            <Image
              src="/logo.jpeg"
              alt="LandEquity Africa Logo"
              width={150}
              height={60}
              className="h-12 md:h-16 lg:h-20 w-auto object-contain"
              priority
              unoptimized
            />
          </Link>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex gap-6">
            <Link
              href="/"
              className="hover:text-primary-green-light transition-colors"
            >
              Home
            </Link>
            <Link
              href="/buy"
              className="hover:text-primary-green-light transition-colors"
            >
              Buy Land
            </Link>
            <Link
              href="/sell"
              className="hover:text-primary-green-light transition-colors"
            >
              Sell Land
            </Link>
            <Link
              href="/contact"
              className="hover:text-primary-green-light transition-colors"
            >
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleMobileMenu();
            }}
            className={`md:hidden text-white focus:outline-none mt-4 z-[110] relative ${
              isMobileMenuOpen ? "hidden" : "block"
            }`}
            aria-label="Toggle menu"
            type="button"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        suppressHydrationWarning
        className={`md:hidden fixed inset-0 bg-black/50 transition-opacity duration-300 ${
          isMobileMenuOpen ? "opacity-100 z-[90]" : "opacity-0 z-[-1] pointer-events-none"
        }`}
        onClick={closeMobileMenu}
        aria-hidden={!isMobileMenuOpen}
      />

      {/* Mobile Menu Sidebar */}
      <div
        suppressHydrationWarning
        className={`md:hidden fixed top-0 right-0 h-screen w-64 bg-primary-green z-[100] transform transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        } shadow-2xl overflow-y-auto`}
        style={{ maxHeight: '100vh' }}
        aria-hidden={!isMobileMenuOpen}
      >
        <div className="flex flex-col h-full">
          {/* Menu Header */}
          <div className="flex items-center justify-between p-4 border-b border-primary-green-dark">
            <Image
              src="/logo.jpeg"
              alt="LandEquity Africa Logo"
              width={120}
              height={40}
              className="h-8 w-auto object-contain"
              unoptimized
            />
            <button
              onClick={closeMobileMenu}
              className="text-white focus:outline-none"
              aria-label="Close menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Menu Items */}
          <div className="flex-1 overflow-y-auto py-4">
            <nav className="space-y-1 px-4">
              <Link
                href="/"
                onClick={closeMobileMenu}
                className="block py-3 px-4 text-white hover:bg-primary-green-light/20 rounded-lg transition-colors font-medium"
              >
                Home
              </Link>
              <Link
                href="/buy"
                onClick={closeMobileMenu}
                className="block py-3 px-4 text-white hover:bg-primary-green-light/20 rounded-lg transition-colors font-medium"
              >
                Buy Land
              </Link>
              <Link
                href="/sell"
                onClick={closeMobileMenu}
                className="block py-3 px-4 text-white hover:bg-primary-green-light/20 rounded-lg transition-colors font-medium"
              >
                Sell Land
              </Link>
              <Link
                href="/contact"
                onClick={closeMobileMenu}
                className="block py-3 px-4 text-white hover:bg-primary-green-light/20 rounded-lg transition-colors font-medium"
              >
                Contact
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </nav>
  );
}

