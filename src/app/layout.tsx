import "./globals.css";
import Link from "next/link";
import { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {/* Navbar */}
        <header className="bg-emerald-700 text-white">
          <nav className="max-w-6xl mx-auto flex items-center justify-between p-4">
            <h1 className="text-2xl font-bold">PetCare</h1>
            <ul className="flex gap-6">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/products">Products</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </nav>
        </header>

        <main className="max-w-6xl mx-auto p-6">{children}</main>
      </body>
    </html>
  );
}
