# 🚀 Guía de Despliegue - SmartShield Banking

## Opciones de Despliegue

1. [Firebase Hosting](#firebase-hosting) ⭐ Recomendado
2. [Vercel](#vercel)
3. [Netlify](#netlify)
4. [AWS S3 + CloudFront](#aws-s3--cloudfront)
5. [Servidor Propio](#servidor-propio)

---

## Firebase Hosting

### Ventajas:
- ✅ Integración perfecta con Firebase Auth y Firestore
- ✅ CDN global automático
- ✅ SSL gratuito
- ✅ Despliegue con un comando
- ✅ Rollback fácil

### Pasos:

#### 1. Instalar Firebase CLI
```bash
npm install -g firebase-tools
```

#### 2. Login en Firebase
```bash
firebase login
```

#### 3. Inicializar Firebase Hosting
```bash
firebase init hosting
```

Responde:
- **What do you want to use as your public directory?** `dist`
- **Configure as a single-page app?** `Yes`
- **Set up automatic builds and deploys with GitHub?** `No` (o `Yes` si quieres CI/CD)

#### 4. Configurar firebase.json
```json
{
  "hosting": {
    "public": "dist",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ],
    "headers": [
      {
        "source": "**/*.@(jpg|jpeg|gif|png|svg|webp)",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "max-age=31536000"
          }
        ]
      },
      {
        "source": "**/*.@(js|css)",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "max-age=31536000"
          }
        ]
      }
    ]
  }
}
```

#### 5. Build y Deploy
```bash
# Build
npm run build

# Deploy
firebase deploy --only hosting
```

#### 6. Ver tu sitio
```
https://tu-proyecto.web.app
https://tu-proyecto.firebaseapp.com
```

### Configurar Dominio Personalizado

1. Ve a Firebase Console > Hosting
2. Clic en "Add custom domain"
3. Sigue las instrucciones para configurar DNS
4. Firebase configurará SSL automáticamente

---

## Vercel

### Ventajas:
- ✅ Deploy automático desde Git
- ✅ Preview deployments
- ✅ Edge Network global
- ✅ SSL automático
- ✅ Configuración zero-config para Vite

### Pasos:

#### Opción 1: Deploy desde CLI

```bash
# Instalar Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel
```

#### Opción 2: Deploy desde GitHub

1. Ve a [vercel.com](https://vercel.com)
2. Clic en "New Project"
3. Importa tu repositorio de GitHub
4. Vercel detectará Vite automáticamente
5. Configura variables de entorno:
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`
   - `VITE_GOOGLE_MAPS_API_KEY`
   - `VITE_API_URL`
6. Clic en "Deploy"

### Configuración vercel.json (opcional)

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

---

## Netlify

### Ventajas:
- ✅ Deploy desde Git
- ✅ Branch previews
- ✅ Forms y Functions
- ✅ SSL automático
- ✅ Redirects y headers

### Pasos:

#### Opción 1: Deploy desde CLI

```bash
# Instalar Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Build
npm run build

# Deploy
netlify deploy --prod --dir=dist
```

#### Opción 2: Deploy desde GitHub

1. Ve a [netlify.com](https://netlify.com)
2. Clic en "New site from Git"
3. Conecta tu repositorio
4. Configuración:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
5. Variables de entorno (igual que Vercel)
6. Clic en "Deploy site"

### Configuración netlify.toml

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[[headers]]
  for = "/*.js"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "/*.css"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
```

---

## AWS S3 + CloudFront

### Ventajas:
- ✅ Escalabilidad infinita
- ✅ Control total
- ✅ Integración con otros servicios AWS
- ✅ CDN global

### Pasos:

#### 1. Crear Bucket S3

```bash
aws s3 mb s3://smartshield-banking
```

#### 2. Configurar Bucket para Hosting

```bash
aws s3 website s3://smartshield-banking \
  --index-document index.html \
  --error-document index.html
```

#### 3. Configurar Política del Bucket

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::smartshield-banking/*"
    }
  ]
}
```

#### 4. Build y Upload

```bash
# Build
npm run build

# Upload
aws s3 sync dist/ s3://smartshield-banking --delete
```

#### 5. Configurar CloudFront

1. Crear distribución CloudFront
2. Origin: Tu bucket S3
3. Default Root Object: `index.html`
4. Error Pages: 404 → /index.html (200)
5. SSL Certificate: Request o import

#### 6. Script de Deploy

```bash
#!/bin/bash
# deploy.sh

echo "Building..."
npm run build

echo "Uploading to S3..."
aws s3 sync dist/ s3://smartshield-banking --delete

echo "Invalidating CloudFront cache..."
aws cloudfront create-invalidation \
  --distribution-id YOUR_DISTRIBUTION_ID \
  --paths "/*"

echo "Deploy complete!"
```

---

## Servidor Propio

### Requisitos:
- Node.js 18+
- Nginx o Apache
- SSL Certificate (Let's Encrypt)

### Opción 1: Servir archivos estáticos con Nginx

#### 1. Build
```bash
npm run build
```

#### 2. Copiar archivos al servidor
```bash
scp -r dist/* user@server:/var/www/smartshield
```

#### 3. Configurar Nginx

```nginx
server {
    listen 80;
    server_name smartshield.com www.smartshield.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name smartshield.com www.smartshield.com;

    ssl_certificate /etc/letsencrypt/live/smartshield.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/smartshield.com/privkey.pem;

    root /var/www/smartshield;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
```

#### 4. Reiniciar Nginx
```bash
sudo nginx -t
sudo systemctl restart nginx
```

### Opción 2: Servir con Node.js (Express)

#### 1. Crear servidor

```javascript
// server.js
const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

#### 2. Instalar dependencias
```bash
npm install express
```

#### 3. Iniciar servidor
```bash
node server.js
```

---

## Variables de Entorno en Producción

### ⚠️ IMPORTANTE: Nunca subas el archivo `.env` a Git

### Firebase Hosting
Las variables se incluyen en el build. Asegúrate de hacer build con las variables correctas.

### Vercel
1. Ve a Project Settings > Environment Variables
2. Agrega cada variable
3. Selecciona: Production, Preview, Development

### Netlify
1. Ve a Site settings > Build & deploy > Environment
2. Agrega cada variable

### AWS/Servidor Propio
Las variables se incluyen en el build. Considera usar AWS Secrets Manager o similar para el backend.

---

## Checklist Pre-Deploy

### Código:
- [ ] Todas las funcionalidades probadas
- [ ] No hay console.logs innecesarios
- [ ] No hay TODOs pendientes críticos
- [ ] Código limpio y comentado

### Configuración:
- [ ] Variables de entorno configuradas
- [ ] Firebase configurado correctamente
- [ ] Google Maps API Key con restricciones
- [ ] Backend URL apunta a producción
- [ ] CORS configurado en backend

### Seguridad:
- [ ] API Keys restringidas
- [ ] Firestore rules configuradas
- [ ] HTTPS habilitado
- [ ] Headers de seguridad configurados

### Performance:
- [ ] Build optimizado (`npm run build`)
- [ ] Imágenes optimizadas
- [ ] Lazy loading implementado
- [ ] Cache configurado

### SEO:
- [ ] Meta tags configurados
- [ ] Favicon agregado
- [ ] robots.txt (si aplica)
- [ ] sitemap.xml (si aplica)

---

## Monitoreo Post-Deploy

### Firebase Hosting
```bash
# Ver logs
firebase hosting:channel:list

# Ver analytics
firebase hosting:channel:open
```

### Vercel
- Dashboard automático con analytics
- Logs en tiempo real
- Performance metrics

### Netlify
- Analytics dashboard
- Deploy logs
- Form submissions

### Herramientas Recomendadas:
- **Google Analytics** - Tráfico y comportamiento
- **Sentry** - Error tracking
- **LogRocket** - Session replay
- **Lighthouse** - Performance audits

---

## Rollback

### Firebase
```bash
# Ver deploys anteriores
firebase hosting:channel:list

# Rollback
firebase hosting:rollback
```

### Vercel
1. Ve a Deployments
2. Encuentra el deploy anterior
3. Clic en "Promote to Production"

### Netlify
1. Ve a Deploys
2. Encuentra el deploy anterior
3. Clic en "Publish deploy"

---

## CI/CD Automático

### GitHub Actions (Firebase)

```yaml
# .github/workflows/deploy.yml
name: Deploy to Firebase Hosting

on:
  push:
    branches:
      - main

jobs:
  build_and_deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build
        run: npm run build
        env:
          VITE_FIREBASE_API_KEY: ${{ secrets.VITE_FIREBASE_API_KEY }}
          VITE_FIREBASE_AUTH_DOMAIN: ${{ secrets.VITE_FIREBASE_AUTH_DOMAIN }}
          # ... otras variables
      
      - name: Deploy to Firebase
        uses: FirebaseExtended/action-hosting-deploy@v0
        with:
          repoToken: '${{ secrets.GITHUB_TOKEN }}'
          firebaseServiceAccount: '${{ secrets.FIREBASE_SERVICE_ACCOUNT }}'
          channelId: live
          projectId: your-project-id
```

### GitHub Actions (Vercel)

```yaml
# .github/workflows/deploy.yml
name: Deploy to Vercel

on:
  push:
    branches:
      - main

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
```

---

## Troubleshooting

### Error: "Failed to load resource"
- Verifica que las rutas sean relativas
- Revisa la configuración de base URL en Vite

### Error: "Firebase not initialized"
- Verifica variables de entorno
- Asegúrate de que el build incluya las variables

### Error: "Google Maps not loading"
- Verifica API Key
- Revisa restricciones de la API Key
- Confirma que las APIs estén habilitadas

### Error: "CORS"
- Configura CORS en el backend
- Verifica que la URL del backend sea correcta

### Página en blanco
- Revisa la consola del navegador
- Verifica que el build se haya completado
- Confirma que las rutas estén configuradas correctamente

---

## Costos Estimados

### Firebase Hosting (Spark - Free)
- ✅ 10 GB almacenamiento
- ✅ 360 MB/día transferencia
- ✅ SSL incluido
- **Costo**: $0/mes

### Vercel (Hobby - Free)
- ✅ 100 GB bandwidth
- ✅ Unlimited sites
- ✅ SSL incluido
- **Costo**: $0/mes

### Netlify (Starter - Free)
- ✅ 100 GB bandwidth
- ✅ Unlimited sites
- ✅ SSL incluido
- **Costo**: $0/mes

### AWS S3 + CloudFront
- Storage: ~$0.023/GB
- Transfer: ~$0.085/GB
- CloudFront: ~$0.085/GB
- **Costo estimado**: $5-20/mes

---

## Recomendación Final

Para SmartShield Banking, recomiendo:

1. **Desarrollo**: Firebase Hosting (integración perfecta)
2. **Producción pequeña**: Vercel o Netlify (fácil y gratis)
3. **Producción grande**: AWS (escalabilidad)

**Mejor opción para empezar**: 🔥 **Firebase Hosting**

---

¿Listo para desplegar? Sigue la guía de Firebase Hosting y tendrás tu app en línea en 5 minutos. 🚀
