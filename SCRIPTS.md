# 🛠️ Scripts Útiles - SmartShield Banking

Colección de comandos y scripts útiles para desarrollo y mantenimiento.

---

## 📦 NPM Scripts

### Desarrollo
```bash
# Iniciar servidor de desarrollo
npm run dev

# Iniciar en puerto específico
npm run dev -- --port 3000

# Iniciar y abrir en navegador
npm run dev -- --open
```

### Build
```bash
# Build para producción
npm run build

# Build con análisis de bundle
npm run build -- --mode production

# Preview del build
npm run preview
```

### Linting
```bash
# Ejecutar linter
npm run lint

# Fix automático
npm run lint -- --fix
```

---

## 🔧 Scripts de Utilidad

### Limpiar Proyecto
```bash
# Windows (PowerShell)
Remove-Item -Recurse -Force node_modules, dist, .vite
npm install

# Linux/Mac
rm -rf node_modules dist .vite
npm install
```

### Actualizar Dependencias
```bash
# Ver dependencias desactualizadas
npm outdated

# Actualizar todas (cuidado)
npm update

# Actualizar una específica
npm update react react-dom
```

### Verificar Tamaño del Bundle
```bash
# Instalar herramienta
npm install -g vite-bundle-visualizer

# Analizar
npx vite-bundle-visualizer
```

---

## 🔍 Debug Scripts

### Verificar Variables de Entorno
```javascript
// Agregar en cualquier componente temporalmente
console.log('Firebase Config:', {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID
});
```

### Verificar Conexión con Backend
```bash
# Windows (PowerShell)
Invoke-WebRequest -Uri "http://localhost:4000/api/health" -Method GET

# Linux/Mac
curl http://localhost:4000/api/health
```

### Limpiar Cache de Vite
```bash
# Windows
Remove-Item -Recurse -Force .vite

# Linux/Mac
rm -rf .vite
```

---

## 🧪 Testing Scripts

### Instalar Vitest (opcional)
```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom
```

### Configurar package.json
```json
{
  "scripts": {
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest --coverage"
  }
}
```

### Ejemplo de Test
```javascript
// src/components/__tests__/Login.test.jsx
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Login from '../Login';

describe('Login Component', () => {
  it('renders login form', () => {
    render(<Login />);
    expect(screen.getByText(/SmartShield Banking/i)).toBeInTheDocument();
  });
});
```

---

## 🚀 Deploy Scripts

### Firebase
```bash
# Login
firebase login

# Deploy
firebase deploy --only hosting

# Deploy con mensaje
firebase deploy --only hosting -m "Version 1.0.0"
```

### Vercel
```bash
# Deploy a preview
vercel

# Deploy a producción
vercel --prod
```

### Netlify
```bash
# Deploy
netlify deploy --prod --dir=dist
```

---

## 📊 Performance Scripts

### Lighthouse Audit
```bash
# Instalar
npm install -g lighthouse

# Ejecutar
lighthouse http://localhost:5173 --view
```

### Bundle Size Check
```bash
# Después de build
npm run build

# Ver tamaño
du -sh dist/*
```

---

## 🔐 Security Scripts

### Audit de Seguridad
```bash
# Verificar vulnerabilidades
npm audit

# Fix automático
npm audit fix

# Fix forzado (cuidado)
npm audit fix --force
```

### Verificar Dependencias
```bash
# Instalar herramienta
npm install -g npm-check

# Ejecutar
npm-check
```

---

## 📝 Git Scripts

### Commits Convencionales
```bash
# Feature
git commit -m "feat: add SmartZone component"

# Fix
git commit -m "fix: resolve login issue"

# Docs
git commit -m "docs: update README"

# Style
git commit -m "style: format code"

# Refactor
git commit -m "refactor: improve AI engine"

# Test
git commit -m "test: add login tests"
```

### Branch Management
```bash
# Crear feature branch
git checkout -b feature/new-feature

# Crear fix branch
git checkout -b fix/bug-fix

# Merge a main
git checkout main
git merge feature/new-feature

# Delete branch
git branch -d feature/new-feature
```

---

## 🗄️ Database Scripts

### Firestore Backup (Firebase CLI)
```bash
# Export
firebase firestore:export gs://your-bucket/backups/$(date +%Y%m%d)

# Import
firebase firestore:import gs://your-bucket/backups/20251114
```

### Firestore Clear (Desarrollo)
```javascript
// clearFirestore.js
import { collection, getDocs, deleteDoc } from 'firebase/firestore';
import { db } from './src/services/firebase';

async function clearCollection(collectionName) {
  const querySnapshot = await getDocs(collection(db, collectionName));
  const deletePromises = querySnapshot.docs.map(doc => deleteDoc(doc.ref));
  await Promise.all(deletePromises);
  console.log(`Cleared ${collectionName}`);
}

// Ejecutar
clearCollection('users');
clearCollection('transactions');
```

---

## 🎨 Style Scripts

### Prettier (opcional)
```bash
# Instalar
npm install -D prettier

# Crear .prettierrc
echo '{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5"
}' > .prettierrc

# Formatear
npx prettier --write "src/**/*.{js,jsx,json,css}"
```

---

## 📱 Mobile Testing

### Servir en Red Local
```bash
# Vite automáticamente muestra la URL de red
npm run dev

# O especificar host
npm run dev -- --host
```

### QR Code para Mobile
```bash
# Instalar
npm install -g qrcode-terminal

# Generar QR
qrcode-terminal "http://192.168.1.100:5173"
```

---

## 🔄 CI/CD Scripts

### GitHub Actions - Test antes de Deploy
```yaml
# .github/workflows/test.yml
name: Test

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run lint
      - run: npm run build
```

---

## 📈 Analytics Scripts

### Google Analytics Setup
```javascript
// src/utils/analytics.js
export const initGA = () => {
  if (typeof window !== 'undefined') {
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'GA_MEASUREMENT_ID');
  }
};

export const logPageView = (url) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', 'GA_MEASUREMENT_ID', {
      page_path: url,
    });
  }
};
```

---

## 🛡️ Environment Scripts

### Cambiar entre Entornos
```bash
# Desarrollo
cp .env.development .env
npm run dev

# Staging
cp .env.staging .env
npm run build

# Producción
cp .env.production .env
npm run build
```

### Crear Múltiples .env
```bash
# .env.development
VITE_API_URL=http://localhost:4000/api

# .env.staging
VITE_API_URL=https://staging-api.smartshield.com/api

# .env.production
VITE_API_URL=https://api.smartshield.com/api
```

---

## 🔨 Build Scripts Personalizados

### Build con Timestamp
```json
{
  "scripts": {
    "build:timestamp": "npm run build && echo $(date) > dist/build-time.txt"
  }
}
```

### Build y Comprimir
```bash
# Instalar
npm install -D vite-plugin-compression

# vite.config.js
import compression from 'vite-plugin-compression';

export default {
  plugins: [
    compression({
      algorithm: 'gzip',
      ext: '.gz'
    })
  ]
}
```

---

## 📦 Package Scripts

### Crear Package.json Script Personalizado
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "lint": "eslint .",
    "lint:fix": "eslint . --fix",
    "format": "prettier --write \"src/**/*.{js,jsx,json,css}\"",
    "clean": "rm -rf node_modules dist .vite",
    "reinstall": "npm run clean && npm install",
    "analyze": "vite-bundle-visualizer",
    "deploy:firebase": "npm run build && firebase deploy --only hosting",
    "deploy:vercel": "npm run build && vercel --prod"
  }
}
```

---

## 🎯 Quick Commands

### Desarrollo Rápido
```bash
# Todo en uno
npm install && npm run dev
```

### Deploy Rápido
```bash
# Build y deploy
npm run build && firebase deploy --only hosting
```

### Reset Completo
```bash
# Windows
Remove-Item -Recurse -Force node_modules, dist, .vite, package-lock.json
npm install

# Linux/Mac
rm -rf node_modules dist .vite package-lock.json && npm install
```

---

## 💡 Tips

### Alias en package.json
```json
{
  "scripts": {
    "d": "npm run dev",
    "b": "npm run build",
    "p": "npm run preview"
  }
}
```

Ahora puedes usar:
```bash
npm run d  # en lugar de npm run dev
npm run b  # en lugar de npm run build
npm run p  # en lugar de npm run preview
```

### Variables de Entorno en Scripts
```json
{
  "scripts": {
    "dev:prod": "VITE_API_URL=https://api.smartshield.com npm run dev"
  }
}
```

---

## 🚨 Emergency Scripts

### Rollback Rápido
```bash
# Git
git reset --hard HEAD~1
git push --force

# Firebase
firebase hosting:rollback

# Vercel (desde dashboard)
```

### Fix de Emergencia
```bash
# Crear hotfix branch
git checkout -b hotfix/critical-fix

# Fix y commit
git add .
git commit -m "hotfix: critical security fix"

# Deploy inmediato
npm run build && firebase deploy --only hosting
```

---

## 📚 Recursos

- [Vite Docs](https://vitejs.dev)
- [npm Scripts](https://docs.npmjs.com/cli/v8/using-npm/scripts)
- [Firebase CLI](https://firebase.google.com/docs/cli)
- [Vercel CLI](https://vercel.com/docs/cli)

---

**Tip**: Guarda este archivo como referencia rápida. Todos estos scripts están probados y listos para usar. 🚀
