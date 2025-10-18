import React from 'react';
import { Link } from 'react-router-dom';
import inkstallLogo from './assets/inkstall.svg';
import { FiUser } from 'react-icons/fi';

const Navbar = () => {
  return (
    <nav className="bg-white ">
      <div className="container mx-auto px-8 py-4 flex justify-between items-center">
        <Link to="/">
          <img src={inkstallLogo} alt="Inkstall Logo" className="h-16" />
        </Link>
        <button className="flex items-center text-2xl text-blue-600 py-2 px-4 rounded-lg hover:bg-blue-50 transition-colors">
          <FiUser className="mr-2 text-3xl" />
          Log In
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
