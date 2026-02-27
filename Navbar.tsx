"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Phone, Zap } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "Industries", href: "/industries" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-primary p-2 rounded-lg">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-charcoal leading-none">D’ Power Gurus</span>
                <span className="text-[10px] uppercase tracking-wider text-primary font-semibold">Electrical Solutions Ltd</span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-charcoal hover:text-primary transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <a
              href="tel:8687853689"
              className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-md text-sm font-bold hover:bg-primary-dark transition-all"
            >
              <Phone className="h-4 w-4" />
              (868) 785-3689
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-charcoal p-2"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 animate-in slide-in-from-top duration-300">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-4 text-base font-medium text-charcoal hover:bg-gray-50 rounded-md"
              >
                {link.name}
              </Link>
            ))}
            <a
              href="tel:8687853689"
              className="flex items-center justify-center gap-2 w-full mt-4 bg-primary text-white px-5 py-4 rounded-md text-base font-bold"
            >
              <Phone className="h-5 w-5" />
              Call (868) 785-3689
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
