import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-white text-lg sm:text-xl font-bold mb-3 sm:mb-4">
              ArifinMotor<span className="text-blue-500">99</span>
            </h3>
            <p className="text-sm mb-4 leading-relaxed">
              Your trusted partner for premium motorcycles. Quality, service, and passion for riding.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-blue-500 transition inline-block">Home</Link>
              </li>
              <li>
                <Link to="/motorcycles" className="hover:text-blue-500 transition inline-block">Motorcycles</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-blue-500 transition inline-block">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h4 className="text-white font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone size={16} className="flex-shrink-0" />
                <a href="tel:+6289503896419" className="hover:text-blue-500 transition">
                  +62 895 0389 6419
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="flex-shrink-0" />
                <a href="mailto:rifqihafidzarifin@gmail.com" className="hover:text-blue-500 transition break-all">
                  rifqihafidzarifin@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                <span className="leading-relaxed">
                  Jl. Kihajar Dewantoro, RT.003/RW.002, Gondrong, Kec. Cipondoh, Kota Tangerang, Banten 15146
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-6 sm:mt-8 pt-6 sm:pt-8 text-center text-xs sm:text-sm">
          <p>&copy; {new Date().getFullYear()} ArifinMotor99. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
