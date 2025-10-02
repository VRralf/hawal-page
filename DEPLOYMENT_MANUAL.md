# 🔄 Despliegue Manual con gh-pages (Alternativa)

Si prefieres hacer el despliegue manual en lugar de usar GitHub Actions, sigue esta guía.

## 📦 Instalación

Primero, instala el paquete `gh-pages`:

```bash
npm install -D gh-pages
```

## ⚙️ Configuración

### 1. Agregar scripts en package.json

Agrega estos scripts en tu `package.json`:

```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

### 2. Verificar vite.config.ts

Asegúrate de que el `base` en `vite.config.ts` esté configurado:

```typescript
export default defineConfig({
  base: '/hawal-landing/', // Nombre de tu repositorio
  // ...
})
```

## 🚀 Desplegar

Para desplegar manualmente, simplemente ejecuta:

```bash
npm run deploy
```

Este comando:
1. Ejecuta `npm run build` (genera la carpeta `dist`)
2. Sube el contenido de `dist` a la rama `gh-pages`
3. GitHub Pages automáticamente sirve el contenido de esa rama

## ⚙️ Configurar GitHub Pages para usar gh-pages

1. Ve a tu repositorio en GitHub
2. Settings → Pages
3. En "Source", selecciona:
   - Branch: `gh-pages`
   - Folder: `/ (root)`
4. Click "Save"

## 🔄 Actualizaciones

Cada vez que quieras actualizar tu sitio:

```bash
npm run deploy
```

## ⚖️ GitHub Actions vs gh-pages

### GitHub Actions (Recomendado)
✅ Despliegue automático al hacer push  
✅ No requiere instalar dependencias adicionales  
✅ Historial de despliegues en la pestaña Actions  
❌ Requiere configurar workflow

### gh-pages (Manual)
✅ Control total sobre cuándo desplegar  
✅ Más simple de entender  
✅ No requiere configurar Actions  
❌ Debes ejecutar el comando manualmente  
❌ Instala una dependencia adicional

## 📝 Script completo para package.json

```json
{
  "name": "hawal-landing",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "homepage": "https://tu-usuario.github.io/hawal-landing",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "eslint .",
    "preview": "vite preview",
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

## 🎯 Workflow Recomendado

1. **Desarrolla localmente**: `npm run dev`
2. **Prueba el build**: `npm run build && npm run preview`
3. **Sube a GitHub**: `git push`
4. **Despliega**: `npm run deploy` (si usas gh-pages) o espera GitHub Actions

---

Elige el método que mejor se adapte a tu flujo de trabajo. GitHub Actions es recomendado para proyectos en equipo, mientras que gh-pages es bueno para proyectos personales donde prefieres control manual.
