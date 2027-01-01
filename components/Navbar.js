"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <button
        type="button"
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "Close" : "Menu"}
      </button>

      <ul className={menuOpen ? "nav-links open" : "nav-links"}>
        <li>
          <Link href="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>
        </li>
        <li>
          <Link href="/subjects" onClick={() => setMenuOpen(false)}>
            Subjects
          </Link>
        </li>
        <li>
          <Link href="/practice" onClick={() => setMenuOpen(false)}>
            Practice
          </Link>
        </li>
        <li>
          <Link href="/quiz" onClick={() => setMenuOpen(false)}>
            Quiz
          </Link>
        </li>
        <li>
          <Link href="/dashboard" onClick={() => setMenuOpen(false)}>
            Dashboard
          </Link>
        </li>
        <li>
          <Link href="/login" onClick={() => setMenuOpen(false)}>
            Login
          </Link>
        </li>
      </ul>
    </nav>
  );
}
