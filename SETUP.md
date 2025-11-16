# Guía de Configuración - SmartShield Banking Frontend

## 📋 Requisitos Previos

- Node.js 18+ instalado
- npm o yarn
- Cuenta de Firebase
- API Key de Google Maps
- Backend de SmartShield corriendo

## 🔥 Configuración de Firebase

### 1. Crear Proyecto en Firebase

1. Ve a [Firebase Console](https://console.firebase.google.com)
2. Clic en "Agregar proyecto"
3. Nombre: `smartshield-banking`
4. Sigue los pasos del asistente

### 2. Habilitar Authentication

1. En el menú lateral, ve a **Authentication**
2. Clic en "Comenzar"
3. Habilita **Email/Password** como proveedor
4. Guarda los cambios

### 3. Crear Firestore Database

1. En el menú lateral, ve a **Firestore Database**
2. Clic en "Crear base de datos"
3. Selecciona modo **Producción** o **Prueba**
4. Elige una ubicación cercana

### 4. Configurar Reglas de Firestore

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Usuarios
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Tarjetas
    match /cards/{cardId} {
      allow read, write: if request.auth != null;
    }
    
    // Reglas SmartZone
    match /smartzone_rules/{ruleId} {
      allow read, write: if request.auth != null;
    }
    
    // Transacciones
    match /transactions/{transactionId} {
      allow read, write: if request.auth != null;
    }
  }
}
```

### 5. Obtener Credenciales

1. Ve a **Configuración del proyecto** (ícono de engranaje)
2. En la sección "Tus apps", selecciona **Web** (</>)
3. Registra la app con nombre: `SmartShield Web`
4. Copia las credenciales del objeto `firebaseConfig`

## 🗺️ Configuración de Google Maps

### 1. Crear Proyecto en Google Cloud

1. Ve a [Google Cloud Console](https://console.cloud.google.com)
2. Crea un nuevo proyecto o selecciona uno existente
3. Nombre: `smartshield-maps`

### 2. Habilitar APIs

1. Ve a **APIs y servicios** > **Biblioteca**
2. Busca y habilita:
   - **Maps JavaScript API**
   - **Places API**
   - **Geocoding API**

### 3. Crear API Key

1. Ve a **APIs y servicios** > **Credenciales**
2. Clic en **Crear credenciales** > **Clave de API**
3. Copia la API Key generada

### 4. Restringir API Key (Recomendado)

1. Clic en la API Key creada
2. En **Restricciones de aplicación**:
   - Selecciona "Referentes HTTP"
   - Agrega: `http://localhost:5173/*` y tu dominio de producción
3. En **Restricciones de API**:
   - Selecciona "Restringir clave"
   - Marca las 3 APIs habilitadas
4. Guarda cambios

## ⚙️ Configuración del Proyecto

### 1. Clonar e Instalar

```bash
cd smartshield-frontend
npm install
```

### 2. Configurar Variables de Entorno

Copia el archivo de ejemplo:
```bash
cp .env.example .env
```

Edita `.env` con tus credenciales:

```env
# Firebase
VITE_FIREBASE_API_KEY=tu_api_key_de_firebase
VITE_FIREBASE_AUTH_DOMAIN=tu-proyecto.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=tu-proyecto-id
VITE_FIREBASE_STORAGE_BUCKET=tu-proyecto.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abc123

# Google Maps
VITE_GOOGLE_MAPS_API_KEY=tu_api_key_de_google_maps

# Backend
VITE_API_URL=http://localhost:4000/api
```

### 3. Verificar Backend

Asegúrate de que el backend esté corriendo:
```bash
cd ../smartshield-backend
npm start
```

Debe estar disponible en `http://localhost:4000`

### 4. Iniciar Frontend

```bash
cd ../smartshield-frontend
npm run dev
```

La aplicación estará en `http://localhost:5173`

## ✅ Verificación

### 1. Probar Registro

1. Abre `http://localhost:5173`
2. Clic en "Regístrate aquí"
3. Completa el formulario
4. Verifica que se cree el usuario en Firebase Console

### 2. Probar Login

1. Inicia sesión con las credenciales creadas
2. Deberías ver el Dashboard

### 3. Probar SmartZone

1. Ve a la sección SmartZone
2. Verifica que el mapa se cargue correctamente
3. Intenta agregar una zona segura

### 4. Probar Simulador

1. Ve al Simulador
2. Configura una transacción
3. Verifica que el análisis de IA funcione

## 🐛 Solución de Problemas

### Error: "Firebase: Error (auth/invalid-api-key)"
- Verifica que la API Key de Firebase sea correcta
- Asegúrate de que no haya espacios extra en el `.env`

### Error: "Google Maps JavaScript API error"
- Verifica que la API Key de Google Maps sea correcta
- Confirma que las APIs estén habilitadas en Google Cloud
- Revisa las restricciones de la API Key

### Error: "Network Error" al hacer login
- Verifica que el backend esté corriendo
- Confirma que `VITE_API_URL` apunte a la URL correcta
- Revisa la consola del backend para errores

### El mapa no se muestra
- Abre la consola del navegador (F12)
- Busca errores relacionados con Google Maps
- Verifica que la API Key tenga permisos para Maps JavaScript API

### Error: "Module not found"
- Ejecuta `npm install` nuevamente
- Borra `node_modules` y `package-lock.json`, luego reinstala

## 📦 Build para Producción

```bash
# Crear build optimizado
npm run build

# Preview del build
npm run preview
```

Los archivos estarán en la carpeta `dist/`

## 🚀 Despliegue

### Opción 1: Firebase Hosting

```bash
# Instalar Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Inicializar
firebase init hosting

# Desplegar
firebase deploy
```

### Opción 2: Vercel

```bash
# Instalar Vercel CLI
npm install -g vercel

# Desplegar
vercel
```

### Opción 3: Netlify

1. Conecta tu repositorio en [Netlify](https://netlify.com)
2. Configura:
   - Build command: `npm run build`
   - Publish directory: `dist`
3. Agrega las variables de entorno en Netlify

## 🔒 Seguridad

### Variables de Entorno en Producción

**NUNCA** subas el archivo `.env` a Git. En producción:

1. **Firebase Hosting**: Usa Firebase Functions para variables sensibles
2. **Vercel**: Agrega variables en Settings > Environment Variables
3. **Netlify**: Agrega variables en Site settings > Environment variables

### Reglas de Firestore

Actualiza las reglas para producción:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read: if request.auth != null && request.auth.uid == userId;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    
    match /cards/{cardId} {
      allow read: if request.auth != null && 
                     resource.data.userId == request.auth.uid;
      allow create: if request.auth != null && 
                       request.resource.data.userId == request.auth.uid;
      allow update, delete: if request.auth != null && 
                               resource.data.userId == request.auth.uid;
    }
  }
}
```

## 📞 Soporte

Si encuentras problemas:

1. Revisa la consola del navegador (F12)
2. Verifica los logs del backend
3. Consulta la documentación de Firebase y Google Maps
4. Revisa que todas las dependencias estén instaladas

## ✨ Próximos Pasos

Una vez configurado:

1. Personaliza los colores en `App.jsx` (theme)
2. Agrega tu logo en `public/`
3. Configura notificaciones push con Firebase Cloud Messaging
4. Implementa analytics con Firebase Analytics
5. Agrega tests con Vitest

¡Listo! Tu frontend de SmartShield Banking está configurado y funcionando. 🎉
