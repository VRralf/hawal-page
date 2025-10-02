import { motion } from 'framer-motion';
import { FiShoppingBag } from 'react-icons/fi';
import { Link } from 'react-router-dom';

export default function Cart() {
  // Por ahora, el carrito está vacío. Más adelante se puede agregar Context API o Redux
  const cartItems: never[] = [];

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Carrito de Compras
          </h1>
        </motion.div>

        {cartItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-lg p-12 text-center"
          >
            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="inline-block mb-6"
            >
              <FiShoppingBag className="text-8xl text-gray-300" />
            </motion.div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Tu carrito está vacío
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              ¡Explora nuestros productos y encuentra lo que necesitas!
            </p>
            <Link to="/products">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary"
              >
                Ir a Productos
              </motion.button>
            </Link>
          </motion.div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {/* Aquí irían los items del carrito */}
            </div>

            {/* Summary */}
            <div className="bg-white rounded-2xl shadow-lg p-6 h-fit">
              <h2 className="text-2xl font-bold mb-6">Resumen</h2>
              {/* Aquí iría el resumen del pedido */}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
