import React, { useState } from "react";
import "boxicons/css/boxicons.min.css";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header className="flex justify-between items-center py-4 px-4 lg:px-20">
      <h1 className="text-3xl md:text-4xl lg:text-5xl font-light m-0">
        ASHVERS
      </h1>

      {/* Dekstop Navigaton */}
      <nav className="hidden md:flex gap-12">
        <a
          href="#"
          className="text-base tracking-wider transition-colors hover:text-gray-300"
        >
          COMPANY
        </a>
        <a
          href="#"
          className="text-base tracking-wider transition-colors hover:text-gray-300"
        >
          FEATURES
        </a>
        <a
          href="#"
          className="text-base tracking-wider transition-colors hover:text-gray-300"
        >
          RESOURCES
        </a>
        <a
          href="#"
          className="text-base tracking-wider transition-colors hover:text-gray-300"
        >
          DOCS
        </a>
      </nav>

      <button className="hidden md:block bg-[#a7a7a7] text-black py-3 px-8 rounded-full border-none font-medium transition-all duration-500 hover:bg-white cursor-pointer z-50">
        SIGN IN
      </button>

      {/* Mobile Menu Button */}
      <button
        onClick={toggleMobileMenu}
        className="md:hidden text-3xl p-2 z-50"
      >
        <i className={mobileMenuOpen ? "bx bx-x" : "bx bx-menu"}></i>
      </button>

      {/* Mobile Menu Hidden by Default */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 top-20 bg-transparent z-40 md:hidden transition-all duration-300 ${mobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
        onClick={toggleMobileMenu}
      >
        <nav className="flex flex-col gap-6 items-center">
          <a
            href="#"
            className="text-base tracking-wider transition-colors hover:text-gray-300"
          >
            COMPANY
          </a>
          <a
            href="#"
            className="text-base tracking-wider transition-colors hover:text-gray-300"
          >
            FEATURES
          </a>
          <a
            href="#"
            className="text-base tracking-wider transition-colors hover:text-gray-300"
          >
            RESOURCES
          </a>
          <a
            href="#"
            className="text-base tracking-wider transition-colors hover:text-gray-300"
          >
            DOCS
          </a>
          <button className="items-center justify-center bg-[#a7a7a7] text-black py-3 px-8 rounded-full border-none font-medium transition-all duration-500 hover:bg-white cursor-pointer z-50">
            SIGN IN
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
