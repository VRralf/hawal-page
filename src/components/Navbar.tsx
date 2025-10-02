import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiShoppingCart, FiMenu, FiX } from 'react-icons/fi';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="bg-white shadow-lg fixed w-full top-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 360 }}
              transition={{ duration: 0.5 }}
              className="text-3xl font-bold text-primary-600"
            >
              🛍️
            </motion.div>
            <span className="text-2xl font-bold text-gray-900">Hawal</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className="text-gray-700 hover:text-primary-600 transition-colors duration-300 font-medium"
            >
              Inicio
            </Link>
            <Link
              to="/products"
              className="text-gray-700 hover:text-primary-600 transition-colors duration-300 font-medium"
            >
              Productos
            </Link>
            <Link to="/cart" className="relative">
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <FiShoppingCart className="text-2xl text-gray-700 hover:text-primary-600 transition-colors duration-300" />
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  0
                </span>
              </motion.div>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-primary-600 transition-colors duration-300"
            >
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-white border-t"
        >
          <div className="px-4 pt-2 pb-4 space-y-2">
            <Link
              to="/"
              className="block py-2 text-gray-700 hover:text-primary-600 transition-colors duration-300 font-medium"
              onClick={() => setIsOpen(false)}
            >
              Inicio
            </Link>
            <Link
              to="/products"
              className="block py-2 text-gray-700 hover:text-primary-600 transition-colors duration-300 font-medium"
              onClick={() => setIsOpen(false)}
            >
              Productos
            </Link>
            <Link
              to="/cart"
              className="block py-2 text-gray-700 hover:text-primary-600 transition-colors duration-300 font-medium"
              onClick={() => setIsOpen(false)}
            >
              Carrito (0)
            </Link>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
