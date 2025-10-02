# 🎯 Optimizaciones y Mejoras para GitHub Pages

## 📊 SEO y Performance

### 1. Archivo robots.txt

Crea `public/robots.txt`:

```txt
User-agent: *
Allow: /

Sitemap: https://YOUR-USERNAME.github.io/hawal-landing/sitemap.xml
```

### 2. Sitemap.xml

Crea `public/sitemap.xml`:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://YOUR-USERNAME.github.io/hawal-landing/</loc>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://YOUR-USERNAME.github.io/hawal-landing/products</loc>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
  <!-- Agrega más URLs según sea necesario -->
</urlset>
```

### 3. Metatags Open Graph

Ya están configurados en `index.html`, pero puedes mejorarlos:

```html
<!-- Agrega una imagen de preview -->
<meta property="og:image" content="https://YOUR-USERNAME.github.io/hawal-landing/preview.png" />
<meta property="og:url" content="https://YOUR-USERNAME.github.io/hawal-landing/" />
```

### 4. Google Analytics (Opcional)

Agrega en `index.html` antes de `</head>`:

```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

## 🖼️ Optimización de Imágenes

### 1. Iconos PWA Personalizados

Reemplaza `/public/vite.svg` con tus propios iconos:

```
public/
├── icon-192.png  (192x192)
├── icon-512.png  (512x512)
└── apple-touch-icon.png (180x180)
```

Actualiza `vite.config.ts`:

```typescript
manifest: {
  icons: [
    {
      src: '/icon-192.png',
      sizes: '192x192',
      type: 'image/png',
    },
    {
      src: '/icon-512.png',
      sizes: '512x512',
      type: 'image/png',
    },
  ],
}
```

### 2. Imagen de Preview Social

Crea una imagen `public/preview.png` (1200x630px) para compartir en redes sociales.

## ⚡ Performance

### 1. Lazy Loading de Imágenes

En los componentes, usa lazy loading:

```tsx
<img 
  src={product.image} 
  alt={product.name}
  loading="lazy"
/>
```

### 2. Code Splitting

React Router ya hace code splitting automático con `lazy`:

```tsx
import { lazy, Suspense } from 'react';
const Products = lazy(() => import('./pages/Products'));

<Suspense fallback={<Loading />}>
  <Products />
</Suspense>
```

### 3. Optimizar Build

En `vite.config.ts`, agrega:

```typescript
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'animation-vendor': ['framer-motion'],
        },
      },
    },
  },
})
```

## 🔐 Seguridad

### 1. Content Security Policy

Agrega en `index.html`:

```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; img-src 'self' https://images.unsplash.com data:; style-src 'self' 'unsafe-inline';">
```

### 2. HTTPS

GitHub Pages automáticamente sirve sobre HTTPS. Asegúrate de:
- No hacer peticiones HTTP
- Usar URLs relativas cuando sea posible

## 📱 PWA Mejorada

### 1. Actualizar manifest en vite.config.ts

```typescript
manifest: {
  name: 'Hawal Store',
  short_name: 'Hawal',
  description: 'Tu tienda online de productos tecnológicos',
  theme_color: '#0284c7',
  background_color: '#ffffff',
  display: 'standalone',
  orientation: 'portrait',
  categories: ['shopping', 'business'],
  screenshots: [
    {
      src: '/screenshot1.png',
      sizes: '540x720',
      type: 'image/png',
    },
  ],
  icons: [
    // ... tus iconos
  ],
}
```

### 2. Service Worker Personalizado

En `vite.config.ts`:

```typescript
VitePWA({
  registerType: 'autoUpdate',
  workbox: {
    globPatterns: ['**/*.{js,css,html,ico,png,svg,webp}'],
    runtimeCaching: [
      {
        urlPattern: /^https:\/\/images\.unsplash\.com\/.*/i,
        handler: 'CacheFirst',
        options: {
          cacheName: 'unsplash-images',
          expiration: {
            maxEntries: 50,
            maxAgeSeconds: 60 * 60 * 24 * 30, // 30 días
          },
        },
      },
    ],
  },
})
```

## 🌐 Dominio Personalizado

### 1. Configurar CNAME

Crea `public/CNAME`:

```
tudominio.com
```

### 2. Configurar DNS

En tu proveedor de dominio:

```
Type: A
Name: @
Value: 185.199.108.153

Type: A
Name: @
Value: 185.199.109.153

Type: A
Name: @
Value: 185.199.110.153

Type: A
Name: @
Value: 185.199.111.153

Type: CNAME
Name: www
Value: YOUR-USERNAME.github.io
```

## 📊 Analytics y Monitoring

### 1. Web Vitals

Instala y configura:

```bash
npm install web-vitals
```

En `main.tsx`:

```typescript
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

getCLS(console.log);
getFID(console.log);
getFCP(console.log);
getLCP(console.log);
getTTFB(console.log);
```

### 2. Error Tracking

Considera usar:
- Sentry
- LogRocket
- Bugsnag

## 🎨 Mejoras UX

### 1. Loading States

```tsx
import { Suspense } from 'react';

<Suspense fallback={<LoadingSpinner />}>
  <YourComponent />
</Suspense>
```

### 2. Error Boundaries

```tsx
class ErrorBoundary extends React.Component {
  componentDidCatch(error, errorInfo) {
    console.error(error, errorInfo);
  }
  
  render() {
    if (this.state.hasError) {
      return <ErrorPage />;
    }
    return this.props.children;
  }
}
```

### 3. Offline Indicator

```tsx
useEffect(() => {
  const handleOnline = () => setIsOnline(true);
  const handleOffline = () => setIsOnline(false);
  
  window.addEventListener('online', handleOnline);
  window.addEventListener('offline', handleOffline);
  
  return () => {
    window.removeEventListener('online', handleOnline);
    window.removeEventListener('offline', handleOffline);
  };
}, []);
```

## ✅ Checklist de Optimización

- [ ] robots.txt configurado
- [ ] sitemap.xml creado
- [ ] Iconos PWA personalizados
- [ ] Imagen de preview social
- [ ] Lazy loading en imágenes
- [ ] Code splitting implementado
- [ ] Analytics configurado
- [ ] Service Worker optimizado
- [ ] Error boundaries
- [ ] Loading states
- [ ] Lighthouse score > 90

## 🔍 Herramientas de Auditoría

1. **Lighthouse** (Chrome DevTools)
   - Performance
   - Accessibility
   - Best Practices
   - SEO
   - PWA

2. **WebPageTest**
   - https://www.webpagetest.org/

3. **GTmetrix**
   - https://gtmetrix.com/

4. **Google PageSpeed Insights**
   - https://pagespeed.web.dev/

---

Implementa estas optimizaciones gradualmente según las necesidades de tu proyecto.
