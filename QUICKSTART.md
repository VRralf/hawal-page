# 🚀 Quick Start Guide - Publicar en GitHub Pages

## Pasos Rápidos (5 minutos)

### 1️⃣ Crear Repositorio en GitHub

```bash
# Ve a https://github.com/new
# Nombre: hawal-landing (o el que prefieras)
# Tipo: Public
# NO inicialices con README
```

### 2️⃣ Ajustar vite.config.ts

Abre `vite.config.ts` y actualiza la línea 7:

```typescript
base: '/TU-NOMBRE-DE-REPO/', // Ejemplo: '/hawal-landing/'
```

### 3️⃣ Subir el código a GitHub

```bash
# Inicializar git
git init
git add .
git commit -m "Initial commit"

# Conectar con GitHub (reemplaza YOUR-USERNAME y REPO-NAME)
git remote add origin https://github.com/YOUR-USERNAME/REPO-NAME.git
git branch -M main
git push -u origin main
```

### 4️⃣ Habilitar GitHub Pages

1. Ve a tu repositorio en GitHub
2. Click en **Settings** (Configuración)
3. En el menú lateral: **Pages**
4. En **Source**: Selecciona **"GitHub Actions"**
5. ¡Listo! El despliegue se ejecutará automáticamente

### 5️⃣ Verificar el Despliegue

1. Ve a la pestaña **Actions** en tu repositorio
2. Espera a que el workflow termine (✓ verde)
3. Tu sitio estará en: `https://YOUR-USERNAME.github.io/REPO-NAME/`

---

## 🎉 ¡Eso es todo!

Tu tienda online ya está en vivo. Para futuras actualizaciones:

```bash
git add .
git commit -m "Descripción de cambios"
git push
```

El sitio se actualizará automáticamente en 2-3 minutos.

---

## 📚 Más Información

- **Guía completa**: Ver [DEPLOYMENT.md](./DEPLOYMENT.md)
- **Despliegue manual**: Ver [DEPLOYMENT_MANUAL.md](./DEPLOYMENT_MANUAL.md)
- **Problemas comunes**: Ver sección en DEPLOYMENT.md

## 🔗 URLs Importantes

- **Repositorio**: `https://github.com/YOUR-USERNAME/REPO-NAME`
- **Actions**: `https://github.com/YOUR-USERNAME/REPO-NAME/actions`
- **Sitio en vivo**: `https://YOUR-USERNAME.github.io/REPO-NAME/`

## ✅ Checklist Rápido

- [ ] Repositorio creado en GitHub
- [ ] `base` actualizado en `vite.config.ts`
- [ ] Código subido con `git push`
- [ ] GitHub Pages configurado como "GitHub Actions"
- [ ] Workflow ejecutado exitosamente
- [ ] Sitio accesible en la URL

---

**💡 Tip**: Guarda esta guía como referencia rápida para futuros proyectos.
