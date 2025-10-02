import { motion } from 'framer-motion';
import { FiFacebook, FiTwitter, FiInstagram, FiMail, FiPhone } from 'react-icons/fi';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-3xl">🛍️</span>
              <span className="text-2xl font-bold">Hawal</span>
            </div>
            <p className="text-gray-400 mb-4">
              Tu tienda de confianza para los mejores productos tecnológicos.
            </p>
            <div className="flex space-x-4">
              <motion.a
                whileHover={{ scale: 1.2, y: -2 }}
                href="#"
                className="text-gray-400 hover:text-primary-400 transition-colors"
              >
                <FiFacebook size={20} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2, y: -2 }}
                href="#"
                className="text-gray-400 hover:text-primary-400 transition-colors"
              >
                <FiTwitter size={20} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2, y: -2 }}
                href="#"
                className="text-gray-400 hover:text-primary-400 transition-colors"
              >
                <FiInstagram size={20} />
              </motion.a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Navegación</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-gray-400 hover:text-primary-400 transition-colors"
                >
                  Inicio
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="text-gray-400 hover:text-primary-400 transition-colors"
                >
                  Productos
                </Link>
              </li>
              <li>
                <Link
                  to="/cart"
                  className="text-gray-400 hover:text-primary-400 transition-colors"
                >
                  Carrito
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Categorías</h3>
            <ul className="space-y-2">
              <li className="text-gray-400 hover:text-primary-400 transition-colors cursor-pointer">
                Electrónica
              </li>
              <li className="text-gray-400 hover:text-primary-400 transition-colors cursor-pointer">
                Audio
              </li>
              <li className="text-gray-400 hover:text-primary-400 transition-colors cursor-pointer">
                Wearables
              </li>
              <li className="text-gray-400 hover:text-primary-400 transition-colors cursor-pointer">
                Gaming
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contacto</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-400">
                <FiMail />
                <span>info@hawal.com</span>
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <FiPhone />
                <span>+1 234 567 890</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Hawal Store. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
