import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-gray-200 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row justify-between items-center">
        <p className="text-sm">
          © {new Date().getFullYear()} BookShelf. All rights reserved.
        </p>
        <div className="flex gap-4 mt-3 sm:mt-0">
          <a
            href="#"
            className="hover:text-orange-400 transition-colors text-sm"
          >
            Privacy Policy
          </a>
          <a
            href="#"
            className="hover:text-orange-400 transition-colors text-sm"
          >
            Terms
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
