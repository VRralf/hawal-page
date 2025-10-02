# Hawal Store - PWA E-commerce

[![Deploy Status](https://github.com/VRralf/hawal-page/actions/workflows/deploy.yml/badge.svg)](https://github.com/VRralf/hawal-page/actions/workflows/deploy.yml)

Una Progressive Web App (PWA) moderna de tienda en línea construida con React, TypeScript, Tailwind CSS v4 y Framer Motion.

🌐 **Demo en vivo**: https://vrralf.github.io/hawal-page/

## 📚 Documentación

- 🚀 **[Quick Start](./QUICKSTART.md)** - Publica en GitHub Pages en 5 minutos
- 📖 **[Guía de Despliegue Completa](./DEPLOYMENT.md)** - Instrucciones detalladas paso a paso
- 🔧 **[Despliegue Manual](./DEPLOYMENT_MANUAL.md)** - Alternativa con gh-pages
- ⚡ **[Optimizaciones](./OPTIMIZATIONS.md)** - SEO, Performance y mejores prácticas
- ✅ **[Checklist](./CHECKLIST.md)** - Pasos finales para activar GitHub Pagesore - PWA E-commerce

Una Progressive Web App (PWA) moderna de tienda en línea construida con React, TypeScript, Tailwind CSS v4 y Framer Motion.

## � Documentación

- 🚀 **[Quick Start](./QUICKSTART.md)** - Publica en GitHub Pages en 5 minutos
- 📖 **[Guía de Despliegue Completa](./DEPLOYMENT.md)** - Instrucciones detalladas paso a paso
- 🔧 **[Despliegue Manual](./DEPLOYMENT_MANUAL.md)** - Alternativa con gh-pages
- ⚡ **[Optimizaciones](./OPTIMIZATIONS.md)** - SEO, Performance y mejores prácticas

## �🚀 Características

- ✅ **PWA** - Funciona offline y se puede instalar como app nativa
- ✅ **React Router v6** - Navegación fluida entre páginas
- ✅ **Tailwind CSS v4** - Estilos modernos y responsivos
- ✅ **Framer Motion** - Animaciones suaves y profesionales
- ✅ **TypeScript** - Tipado estático para mayor seguridad
- ✅ **Vite** - Build tool ultrarrápido
- ✅ **Responsive Design** - Se adapta a todos los dispositivos
- ✅ **GitHub Pages Ready** - Configurado para despliegue automático

## 📦 Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── Navbar.tsx      # Barra de navegación
│   ├── Hero.tsx        # Hero section del landing
│   ├── ProductCard.tsx # Tarjeta de producto
│   └── Footer.tsx      # Pie de página
├── pages/              # Páginas de la aplicación
│   ├── Home.tsx        # Landing page
│   ├── Products.tsx    # Catálogo de productos
│   ├── ProductDetail.tsx # Detalle del producto
│   └── Cart.tsx        # Carrito de compras
├── data/               # Datos mock
│   └── products.ts     # Lista de productos
├── App.tsx             # Componente raíz con routing
├── main.tsx            # Punto de entrada
└── index.css           # Estilos globales de Tailwind
```

## 🛠️ Tecnologías Utilizadas

- **React 18** - Biblioteca de UI
- **TypeScript** - Superset de JavaScript con tipos
- **Tailwind CSS v4** - Framework de CSS utility-first
- **Framer Motion** - Biblioteca de animaciones
- **React Router v6** - Routing para SPA
- **Vite PWA Plugin** - Conversión a PWA
- **React Icons** - Iconos modernos

## 🚀 Instalación y Uso

### Prerequisitos

- Node.js (v18 o superior)
- npm o yarn

### Instalación

```bash
# Clonar el repositorio (si aplica)
git clone <tu-repo>

# Instalar dependencias
npm install
```

### Desarrollo

```bash
# Iniciar servidor de desarrollo
npm run dev

# La aplicación estará disponible en http://localhost:5173
```

### Build para Producción

```bash
# Crear build optimizado
npm run build

# Preview del build
npm run preview
```

## 🌐 Despliegue en GitHub Pages

Este proyecto está configurado para desplegarse automáticamente en GitHub Pages.

### Configuración Rápida:

1. **Crear repositorio en GitHub** y subir el código
2. **Configurar GitHub Pages**: Ve a Settings → Pages → Source: "GitHub Actions"
3. **Ajustar la ruta base** en `vite.config.ts`:
   ```typescript
   base: '/nombre-de-tu-repo/',
   ```
4. **Push a la rama main** y el despliegue se hará automáticamente

Para instrucciones detalladas, consulta [DEPLOYMENT.md](./DEPLOYMENT.md)

Tu sitio estará disponible en: `https://tu-usuario.github.io/nombre-de-tu-repo/`

## 📱 Características PWA

La aplicación se puede instalar como una app nativa en dispositivos móviles y desktop:

1. Abre la app en tu navegador
2. Busca la opción "Instalar" o "Agregar a pantalla de inicio"
3. La app funcionará offline y tendrá su propio icono

## 🎨 Personalización

### Colores

Los colores principales se definen en `src/index.css` usando CSS variables:

```css
@theme {
  --color-primary-50: #f0f9ff;
  --color-primary-600: #0284c7;
  /* ... más colores */
}
```

### Productos

Los productos se encuentran en `src/data/products.ts`. Puedes:
- Agregar nuevos productos
- Modificar los existentes
- Conectar a una API real

### Animaciones

Las animaciones se configuran con Framer Motion en cada componente. Ejemplo:

```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  {/* Contenido */}
</motion.div>
```

## 🔄 Próximas Mejoras

- [ ] Context API o Redux para gestión de estado global
- [ ] Carrito de compras funcional
- [ ] Integración con pasarela de pago
- [ ] Backend API
- [ ] Autenticación de usuarios
- [ ] Sistema de reviews y ratings
- [ ] Filtros avanzados de productos
- [ ] Wishlist
- [ ] Historial de pedidos

## 📄 Licencia

MIT

## 👥 Contribuciones

Las contribuciones son bienvenidas. Por favor:
1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📧 Contacto

Tu nombre - info@hawal.com

Link del proyecto: [https://github.com/tu-usuario/hawal-landing](https://github.com/tu-usuario/hawal-landing)

---

**Hecho con ❤️ usando React + Vite + Tailwind CSS v4**
