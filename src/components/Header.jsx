import React, { useState, useRef, useEffect } from "react";
// import { Link } from "react-router-dom";
import "remixicon/fonts/remixicon.css";

const Header = () => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  return (
    // 👇 z-index updated here from z-10 to z-50
    <div className="fixed w-full flex items-center justify-between z-50 px-10 py-5 text-blue-900 bg-transparent">
      <div className="ml-auto flex items-center gap-4">
        <a
          href="#HireMe"
          className="bg-blue-200 text-4xl px-4 rounded-full font-[anzo] hover:bg-gray-200 transition"
        >
          Hire me
        </a>

        <i
          className="ri-menu-3-line text-3xl cursor-pointer hover:text-blue-500"
          onClick={() => setOpen(!open)}
        ></i>
      </div>

      <div
        className="relative"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
      >
        {/* Dropdown menu */}
        {open && (
          <div
            ref={menuRef}
            className="absolute top-16 right-0 bg-blue-200 shadow-2xl rounded-2xl p-6 flex flex-col gap-4 text-4xl font-[anzo] w-56"
          >
            <a href="#Page1" className="hover:text-blue-500 transition">
              Home
            </a>
            <a href="#Page3" className="hover:text-blue-500 transition">
              About
            </a>
            <a href="#Page4" className="hover:text-blue-500 transition">
              Projects
            </a>
            <a href="#Page5" className="hover:text-blue-500 transition">
              Skills
            </a>
            <a href="#Page6" className="hover:text-blue-500 transition">
              Work Experience
            </a>
            <a
              href="/akshita-laddha-resume.pdf"
              download="Akshita-Laddha-Resume.pdf"
              className="hover:text-blue-500 transition"
            >
              Resume
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default Header;
