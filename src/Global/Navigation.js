"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navigation() {
  const [open, setOpen] = useState(false);

  const toggleMenu = () => setOpen(!open);
  const closeMenu = () => setOpen(false);

  return (
    <nav className="w-full relative z-[1000] bg-white shadow-sm">
      <div className="flex items-center justify-between w-full py-4 px-6 lg:px-12">
        
        {/* Logo */}
      <Link
  href="/"
  className="text-[32px] font-extrabold tracking-tight flex items-center pl-0"
>
  <span className="text-black">Project</span>
  <span className="text-[#c2634b] ml-1">Kabir</span>
</Link>


        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-[16px] font-medium text-black pr-1) ">
          <li><Link href="/" className="hover:text-[#c2634b] duration-300">Home</Link></li>
          <li><Link href="/about" className="hover:text-[#c2634b] duration-300">About</Link></li>
          <li><Link href="/map" className="hover:text-[#c2634b] duration-300">Explore History</Link></li>
          <li><Link href="/blogs" className="hover:text-[#c2634b] duration-300">Blog</Link></li>
          <li><Link href="/contact" className="hover:text-[#c2634b] duration-300">Contact</Link></li>
        </ul>

        {/* Hamburger */}
        <button
          onClick={toggleMenu}
          className="md:hidden flex flex-col gap-1.5 p-2 group"
        >
          <span className={`block w-7 h-[3px] bg-black rounded transition-all duration-300 ${open ? "rotate-45 translate-y-2" : ""}`}></span>
          <span className={`block w-7 h-[3px] bg-black rounded transition-all duration-300 ${open ? "opacity-0" : ""}`}></span>
          <span className={`block w-7 h-[3px] bg-black rounded transition-all duration-300 ${open ? "-rotate-45 -translate-y-2" : ""}`}></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed top-0 right-0 w-full h-full bg-white transform transition-all duration-300 z-[999] 
        ${open ? "translate-x-0" : "translate-x-full"}`}>
        
        {/* Mobile Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b">
          <span className="text-[24px] font-bold text-black">
            Project <span className="text-[#c2634b]">Kabir</span>
          </span>

          <button onClick={closeMenu} className="relative w-8 h-8 flex items-center justify-center">
            <span className="absolute w-7 h-[3px] bg-black rotate-45"></span>
            <span className="absolute w-7 h-[3px] bg-black -rotate-45"></span>
          </button>
        </div>

        {/* Mobile Links */}
        <ul className="flex flex-col mt-4 text-black">
          {[
            ["Home", "/"],
            ["About", "/about"],
            ["Explore History", "/map"],
            ["Blog", "/blogs"],
            ["Contact", "/contact"],
          ].map(([label, href]) => (
            <li key={href}>
              <Link
                href={href}
                onClick={closeMenu}
                className="block px-6 py-4 text-[18px] font-medium border-b hover:bg-[#c2634b]/10 hover:pl-8 transition-all duration-300"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
