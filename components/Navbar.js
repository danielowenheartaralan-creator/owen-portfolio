"use client";


import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";


export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();


  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);


  const links = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Projects", href: "/projects" },
    { name: "Contact", href: "/contact" },
  ];


  return (
    <nav className="border-b border-[#e8d5bd] bg-black px-8 py-6">
      <div className="flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-[#6f4e37]">
          ☕ Daniel.
        </Link>


        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-2xl text-[#6f4e37] md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>


        <div className="hidden items-center gap-5 text-sm md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-full px-5 py-3 transition ${
                pathname === link.href
                  ? "bg-[#6f4e37] text-white"
                  : "text-[#6f4e37] hover:bg-[#3b2418] hover:text-white"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>


      {menuOpen && (
        <div className="mt-6 flex flex-col gap-3 md:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`rounded-lg px-5 py-3 ${
                pathname === link.href
                  ? "bg-[#6f4e37] text-white"
                  : "text-[#6f4e37] hover:bg-[#3b2418] hover:text-white"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}