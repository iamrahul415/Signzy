import React from "react";

const Navbar = () => {
  return (
    <header className="w-full flex justify-center rounded-xl shadow-md">
      <div
        className="bg-black flex justify-between items-center text-white  
                      rounded- px-8 py-4 w-[90%] max-w-[75rem]"
      >
        <div className="text-xl font-bold">CreditPro</div>

        <nav className="flex space-x-10 text-sm font-medium">
          <a href="#home" className="hover:text-green-400">
            Home
          </a>
          <a href="#products" className="hover:text-green-400">
            Products
          </a>
          <a href="#apply" className="hover:text-green-400">
            Apply Now
          </a>
          <a href="#contact" className="hover:text-green-400">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
