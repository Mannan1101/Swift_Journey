const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Karachi Bus Terminal</h3>
            <p>Your trusted partner for safe and comfortable travel across Pakistan.</p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="/" className="hover:text-blue-300 transition">Home</a></li>
              <li><a href="/routes" className="hover:text-blue-300 transition">Routes</a></li>
              <li><a href="/booking" className="hover:text-blue-300 transition">Booking</a></li>
              <li><a href="/guide" className="hover:text-blue-300 transition">Tourist Guide</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-2">
              <li>Address: Main Bus Terminal, Karachi, Pakistan</li>
              <li>Phone: +92 21 123456789</li>
              <li>Email: info@karachibus.com</li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-blue-300 transition">Facebook</a>
              <a href="#" className="hover:text-blue-300 transition">Twitter</a>
              <a href="#" className="hover:text-blue-300 transition">Instagram</a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-6 text-center">
          <p>&copy; {new Date().getFullYear()} Karachi Bus Terminal. All rights reserved.</p>
          <div className="mt-2">
            <a href="/terms" className="mx-2 hover:text-blue-300 transition">Terms & Conditions</a>
            <a href="/privacy" className="mx-2 hover:text-blue-300 transition">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;