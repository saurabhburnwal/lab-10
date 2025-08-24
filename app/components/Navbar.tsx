"use client";
import Link from "next/link";
import Image from "next/image";

const nav = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/restaurants", label: "Restaurants" },
  { href: "/about", label: "About" },
  { href: "/cart", label: "Cart" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/90 border-b">
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Image src="/logo.svg" alt="Foodie Express" width={28} height={28} />
          <span className="text-lg">Foodie Express</span>
        </Link>
        <nav className="flex items-center gap-4 text-base">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="hover:text-blue-600">
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
