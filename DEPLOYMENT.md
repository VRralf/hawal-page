# 🚀 Guía de Despliegue en GitHub Pages

Esta guía te ayudará a publicar tu aplicación Hawal Store en GitHub Pages.

## 📋 Requisitos Previos

- Cuenta de GitHub
- Git instalado en tu computadora
- El proyecto debe estar en un repositorio de GitHub

## 🔧 Paso 1: Configurar el Repositorio

### 1.1 Crear un nuevo repositorio en GitHub

1. Ve a [GitHub](https://github.com)
2. Click en el botón "New repository" o "+" en la esquina superior derecha
3. Nombre del repositorio: `hawal-landing` (o el nombre que prefieras)
4. Descripción: "PWA E-commerce store built with React + Tailwind CSS v4"
5. Selecciona "Public"
6. **NO** inicialices con README (ya tienes uno)
7. Click "Create repository"

### 1.2 Conectar tu proyecto local con GitHub

Abre una terminal en la carpeta del proyecto y ejecuta:

```bash
# Inicializar git (si no lo has hecho)
git init

# Agregar todos los archivos
git add .

# Hacer el primer commit
git commit -m "Initial commit: Hawal Store PWA"

# Agregar el repositorio remoto (reemplaza YOUR-USERNAME con tu usuario)
git remote add origin https://github.com/YOUR-USERNAME/hawal-landing.git

# Cambiar a la rama main
git branch -M main

# Subir los archivos
git push -u origin main
```

## ⚙️ Paso 2: Configurar GitHub Pages

### 2.1 Habilitar GitHub Pages

1. Ve a tu repositorio en GitHub
2. Click en "Settings" (Configuración)
3. En el menú lateral izquierdo, busca "Pages"
4. En "Build and deployment":
   - **Source**: Selecciona "GitHub Actions"
   - (No necesitas configurar la rama, ya que usaremos GitHub Actions)

### 2.2 Ajustar la configuración base en vite.config.ts

**IMPORTANTE**: En el archivo `vite.config.ts`, asegúrate de que la línea `base` coincida con el nombre de tu repositorio:

```typescript
export default defineConfig({
  base: '/hawal-landing/', // Cambia 'hawal-landing' por el nombre de TU repositorio
  // ...
})
```

Si tu repositorio se llama diferente, por ejemplo `mi-tienda`, debe ser:
```typescript
base: '/mi-tienda/',
```

## 🚀 Paso 3: Desplegar

Una vez que hayas configurado todo:

1. **Haz push de tus cambios** (si modificaste el vite.config.ts):
   ```bash
   git add .
   git commit -m "Configure for GitHub Pages deployment"
   git push
   ```

2. **El despliegue es automático**:
   - Ve a la pestaña "Actions" en tu repositorio
   - Verás el workflow "Deploy static content to Pages" ejecutándose
   - Espera a que termine (ícono verde ✓)

3. **Accede a tu sitio**:
   - Tu aplicación estará disponible en:
   - `https://YOUR-USERNAME.github.io/hawal-landing/`
   - Reemplaza `YOUR-USERNAME` con tu usuario de GitHub
   - Reemplaza `hawal-landing` con el nombre de tu repositorio

## 🔄 Actualizaciones Futuras

Cada vez que hagas cambios en tu código:

```bash
# Agregar cambios
git add .

# Hacer commit
git commit -m "Descripción de los cambios"

# Subir a GitHub
git push
```

El sitio se actualizará automáticamente en unos minutos.

## 🛠️ Solución de Problemas

### Problema: "404 - Page not found"

**Solución 1**: Verifica que el `base` en `vite.config.ts` coincida con el nombre del repositorio:
```typescript
base: '/nombre-exacto-del-repo/',
```

**Solución 2**: Asegúrate de que GitHub Pages esté configurado como "GitHub Actions" en Settings → Pages.

### Problema: "Las rutas no funcionan al recargar la página"

Esto es normal en GitHub Pages porque solo sirve archivos estáticos. Para solucionarlo:

**Opción 1**: Usar Hash Router en lugar de Browser Router:
```typescript
import { HashRouter as Router } from 'react-router-dom';
```

**Opción 2**: Crear un archivo `404.html` que redirija al `index.html`.

### Problema: "Las imágenes no cargan"

Asegúrate de usar rutas relativas o la variable de entorno:
```typescript
// Correcto
<img src="/vite.svg" />

// O usar import
import logo from '/vite.svg'
<img src={logo} />
```

## 📱 PWA en GitHub Pages

Tu aplicación seguirá funcionando como PWA en GitHub Pages:
- Se puede instalar
- Funcionará offline (después de la primera visita)
- Tendrá su propio ícono en el dispositivo

## 🌐 Dominio Personalizado (Opcional)

Si quieres usar tu propio dominio:

1. Ve a Settings → Pages
2. En "Custom domain", ingresa tu dominio
3. Configura los DNS de tu dominio para apuntar a GitHub Pages
4. Habilita "Enforce HTTPS"

## 📊 Verificar el Despliegue

Para verificar que todo funciona:

1. **Actions Tab**: Todos los workflows deben tener ✓ verde
2. **Environments**: Deberías ver "github-pages" con un deployment activo
3. **Tu sitio**: Debe cargar correctamente en `https://YOUR-USERNAME.github.io/hawal-landing/`

## 📝 Comandos Útiles

```bash
# Ver el estado de git
git status

# Ver el historial de commits
git log --oneline

# Probar el build localmente antes de hacer push
npm run build
npm run preview

# Ver las URLs remotas configuradas
git remote -v
```

## ✅ Checklist de Despliegue

- [ ] Repositorio creado en GitHub
- [ ] Código subido con `git push`
- [ ] `base` configurado correctamente en `vite.config.ts`
- [ ] GitHub Pages habilitado con "GitHub Actions"
- [ ] Workflow de GitHub Actions ejecutándose correctamente
- [ ] Sitio accesible en la URL de GitHub Pages
- [ ] PWA funcionando (se puede instalar)
- [ ] Rutas de navegación funcionando
- [ ] Imágenes cargando correctamente

---

¡Listo! Tu tienda online debería estar funcionando en GitHub Pages. 🎉

Si tienes problemas, revisa la sección de "Solución de Problemas" o verifica los logs en la pestaña "Actions" de tu repositorio.
