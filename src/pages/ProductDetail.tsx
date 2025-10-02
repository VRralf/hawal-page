import { motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { FiShoppingCart, FiArrowLeft, FiCheck } from 'react-icons/fi';

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Producto no encontrado
          </h2>
          <Link to="/products">
            <button className="btn-primary">Volver a Productos</button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Button */}
        <Link to="/products">
          <motion.button
            whileHover={{ x: -5 }}
            className="flex items-center gap-2 text-primary-600 hover:text-primary-700 mb-8 font-semibold"
          >
            <FiArrowLeft />
            Volver a productos
          </motion.button>
        </Link>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-auto"
              />
            </div>
            {!product.inStock && (
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center rounded-2xl">
                <span className="bg-red-500 text-white px-6 py-3 rounded-lg font-bold text-xl">
                  Agotado
                </span>
              </div>
            )}
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            <div className="inline-block mb-4">
              <span className="bg-primary-100 text-primary-700 px-4 py-2 rounded-lg font-semibold">
                {product.category}
              </span>
            </div>

            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              {product.name}
            </h1>

            <p className="text-gray-600 text-lg mb-6">{product.description}</p>

            <div className="mb-6">
              <span className="text-5xl font-bold text-primary-600">
                ${product.price}
              </span>
            </div>

            {/* Features */}
            <div className="mb-8 space-y-3">
              <div className="flex items-center gap-3 text-gray-700">
                <FiCheck className="text-green-500 text-xl" />
                <span>Garantía de 2 años</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <FiCheck className="text-green-500 text-xl" />
                <span>Envío gratuito</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <FiCheck className="text-green-500 text-xl" />
                <span>Devolución en 30 días</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <FiCheck className="text-green-500 text-xl" />
                <span>Soporte técnico 24/7</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                disabled={!product.inStock}
                className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-lg font-bold text-lg transition-all duration-300 ${
                  product.inStock
                    ? 'bg-primary-600 hover:bg-primary-700 text-white shadow-lg hover:shadow-xl'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                <FiShoppingCart size={24} />
                {product.inStock ? 'Agregar al Carrito' : 'No Disponible'}
              </motion.button>
            </div>

            {product.inStock && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-green-600 font-semibold mt-4 text-center"
              >
                ✓ En stock - Envío inmediato
              </motion.p>
            )}
          </motion.div>
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-white rounded-2xl shadow-lg p-8"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Información Adicional
          </h2>
          <div className="prose prose-lg max-w-none text-gray-600">
            <p>
              Este producto ha sido cuidadosamente seleccionado para ofrecerte
              la mejor experiencia. Contamos con productos de las mejores marcas
              del mercado, garantizando calidad y durabilidad.
            </p>
            <p className="mt-4">
              Todos nuestros productos incluyen garantía oficial y soporte
              técnico especializado. Realizamos envíos a todo el país con
              seguimiento en tiempo real.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
