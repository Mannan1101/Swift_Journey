import Link from 'next/link';
import { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-blue-800 text-white shadow-lg">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="bg-white text-blue-800 font-bold text-xl p-2 rounded">KBT</div>
            <Link href="/" className="text-xl font-bold">Karachi Bus Terminal</Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <Link href="/" className="hover:text-blue-200 transition">Home</Link>
            <Link href="/routes" className="hover:text-blue-200 transition">Routes</Link>
            <Link href="/booking" className="hover:text-blue-200 transition">Booking</Link>
            <Link href="/guide" className="hover:text-blue-200 transition">Tourist Guide</Link>
            <Link href="/contact" className="hover:text-blue-200 transition">Contact</Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4">
            <div className="flex flex-col space-y-3">
              <Link href="/" className="hover:text-blue-200 transition" onClick={() => setIsOpen(false)}>Home</Link>
              <Link href="/routes" className="hover:text-blue-200 transition" onClick={() => setIsOpen(false)}>Routes</Link>
              <Link href="/booking" className="hover:text-blue-200 transition" onClick={() => setIsOpen(false)}>Booking</Link>
              <Link href="/guide" className="hover:text-blue-200 transition" onClick={() => setIsOpen(false)}>Tourist Guide</Link>
              <Link href="/contact" className="hover:text-blue-200 transition" onClick={() => setIsOpen(false)}>Contact</Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;