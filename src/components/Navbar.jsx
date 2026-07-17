import React, { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between relative">
        
        {/* Logo */}
        <div className="text-xl font-bold tracking-wide">
          Portofolio
        </div>

        {/* Tombol Hamburger di HP */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="md:hidden text-2xl focus:outline-none z-50 cursor-pointer p-2 hover:opacity-80 transition-opacity"
          aria-label="Toggle Menu"
        >
          <i className={isOpen ? "ri-close-line" : "ri-menu-line"}></i>
        </button>

       {/* Menu Navigasi (Desktop & Mobile) */}
<div className={`
  fixed md:static top-0 right-0 h-screen md:h-auto w-max
  bg-[#34513f]/95 backdrop-blur-xl md:bg-transparent transition-all duration-300 ease-in-out z-40
  flex flex-col md:flex-row items-start md:items-center justify-start md:justify-end gap-6 md:gap-8
  pt-28 px-10 md:p-0 border-l border-zinc-800/40 md:border-none shadow-2xl md:shadow-none
  ${isOpen ? "translate-x-0 opacity-100" : "translate-x-full md:translate-x-0 opacity-0 md:opacity-100"}
`}>
          {/* Label Kecil Penanda Menu di HP */}
          <span className="text-xs uppercase tracking-widest text-zinc-500 font-bold mb-2 md:hidden">Navigasi</span>

          {[
            { name: "Beranda", href: "#beranda" },
            { name: "Tentang", href: "#tentang" },
            { name: "Tools", href: "#tools" },
            { name: "Proyek", href: "#proyek" },
            { name: "Kontak", href: "#kontak" }
          ].map((item) => (
            <a 
              key={item.name}
              href={item.href} 
              onClick={() => setIsOpen(false)} 
              className="text-2xl md:text-base font-semibold md:font-medium text-zinc-100 md:text-zinc-300 hover:text-[#31845d] md:hover:text-[#31845d] w-full md:w-auto pb-3 md:pb-0 border-b border-zinc-800/50 md:border-none transition-colors"
            >
              {item.name}
            </a>
          ))}
        </div>

      </div>
    </nav>
  );
};

export default Navbar;