

import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const Navbar = ({ links }) => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-gray-900 bg-opacity-95 backdrop-blur-md shadow-md z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-white tracking-wide">My Dashboard</h1>

        <ul className="hidden md:flex space-x-10">
          {links.map((link, i) => (
            <li key={i}>
              <a
                href={link.url || "#"}
                className="text-gray-300 hover:text-blue-400 transition-all font-semibold"
              >
                {link.label || `Link ${i + 1}`}
              </a>
            </li>
          ))}
        </ul>

        <button className="md:hidden text-white" onClick={() => setOpen(!open)}>
          {open ? <FiX size={28} /> : <FiMenu size={28} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-gray-800 border-t border-gray-700 px-6 py-4 animate-slideDown">
          <ul className="flex flex-col space-y-4">
            {links.map((link, i) => (
              <li key={i}>
                <a
                  href={link.url || "#"}
                  className="text-gray-300 hover:text-blue-400 transition-all"
                  onClick={() => setOpen(false)}
                >
                  {link.label || `Link ${i + 1}`}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
