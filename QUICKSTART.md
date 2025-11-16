# 🚀 Inicio Rápido - SmartShield Banking

## Instalación en 5 minutos

### 1. Instalar dependencias
```bash
npm install
```

### 2. Configurar variables de entorno

Copia y edita el archivo `.env`:
```bash
cp .env.example .env
```

**Mínimo requerido para desarrollo local:**
```env
# Puedes usar estas credenciales de prueba o configurar las tuyas
VITE_FIREBASE_API_KEY=demo-key
VITE_FIREBASE_AUTH_DOMAIN=demo.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=demo-project
VITE_FIREBASE_STORAGE_BUCKET=demo.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123

VITE_GOOGLE_MAPS_API_KEY=demo-key
VITE_API_URL=http://localhost:4000/api
```

### 3. Iniciar el servidor

```bash
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173)

## 🎯 Flujo de Prueba

### 1. Registro
- Clic en "Regístrate aquí"
- Email: `test@smartshield.com`
- Contraseña: `test123456`
- Nombre: `Usuario de Prueba`

### 2. Explorar Dashboard
- Ver tarjetas registradas
- Revisar SmartShield Score
- Ver transacciones recientes

### 3. Configurar SmartZone
- Ir a "SmartZone" en el menú
- Agregar una zona segura en el mapa
- Configurar horarios (ej: 08:00 - 22:00)
- Seleccionar tipos de comercio permitidos
- Guardar configuración

### 4. Activar SmartGuardian
- Ir a "SmartGuardian"
- Activar PIN de coacción (ej: 9999)
- Configurar email de emergencia
- Probar verificación por email

### 5. Simular Transacción
- Ir a "Simulador"
- Configurar monto: $500
- Seleccionar tipo: Supermercados
- Elegir ubicación en el mapa
- Clic en "Simular Transacción"
- Ver análisis de IA y SmartShield Score

## 📱 Pantallas Disponibles

| Ruta | Descripción |
|------|-------------|
| `/login` | Inicio de sesión |
| `/register` | Registro de usuarios |
| `/dashboard` | Panel principal |
| `/smartzone` | Configuración de zonas seguras |
| `/smartguardian` | Protección ante coacción |
| `/simulator` | Simulador de transacciones |

## 🔧 Comandos Útiles

```bash
# Desarrollo
npm run dev

# Build
npm run build

# Preview del build
npm run preview

# Linting
npm run lint
```

## 🐛 Problemas Comunes

### El backend no responde
```bash
# Verifica que el backend esté corriendo
cd ../smartshield-backend
npm start
```

### Error de Firebase
- Configura credenciales reales de Firebase (ver SETUP.md)
- O usa el modo demo (algunas funciones limitadas)

### Mapa no se muestra
- Configura una API Key real de Google Maps
- O ignora el error (el resto funciona sin mapas)

## 📚 Documentación Completa

- [SETUP.md](./SETUP.md) - Configuración detallada
- [README.md](./README.md) - Documentación completa

## ✨ Características Principales

✅ Autenticación con Firebase  
✅ Dashboard interactivo  
✅ Configuración de zonas seguras con mapas  
✅ Horarios y tipos de comercio permitidos  
✅ PIN de coacción y modo Lock-Down  
✅ Simulador con IA (TensorFlow.js)  
✅ SmartShield Score visual  
✅ Diseño responsive  
✅ Material UI components  

## 🎨 Personalización Rápida

### Cambiar colores del tema

Edita `src/App.jsx`:
```javascript
const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2', // Cambia este color
    },
    secondary: {
      main: '#0288d1', // Y este
    }
  }
});
```

### Cambiar logo

Reemplaza el archivo en `public/vite.svg`

## 🚀 Siguiente Paso

Una vez que todo funcione localmente, sigue la guía [SETUP.md](./SETUP.md) para configurar Firebase y Google Maps con credenciales reales.

¡Disfruta SmartShield Banking! 🛡️
