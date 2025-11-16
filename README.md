# SmartShield Banking - Frontend

Sistema web de seguridad bancaria inteligente con React + Vite.

## 🚀 Características

### SmartZone Security
- **Zonas Seguras**: Configura áreas geográficas donde tus tarjetas pueden ser usadas
- **Horarios Permitidos**: Define ventanas de tiempo para transacciones
- **Tipos de Comercio**: Selecciona qué categorías de comercios están permitidas
- **Límites de Monto**: Establece montos máximos por transacción

### SmartGuardian
- **PIN de Coacción**: PIN especial que activa alertas silenciosas en situaciones de emergencia
- **Modo Lock-Down**: Bloqueo remoto inmediato de todas las tarjetas
- **Verificación por Email**: Notificaciones de transacciones sospechosas

### Simulador de Transacciones
- Prueba cómo la IA evalúa diferentes transacciones
- Visualiza el SmartShield Score en tiempo real
- Análisis detallado de factores de riesgo

### SmartShield Score
- Puntuación de seguridad de 0 a 100
- Análisis con TensorFlow.js
- Visualización con gráficos interactivos

## 🛠️ Tecnologías

- **React 19** - Framework UI
- **Vite** - Build tool
- **Material UI** - Componentes de interfaz
- **Firebase** - Autenticación y base de datos
- **TensorFlow.js** - Motor de IA
- **Chart.js** - Gráficos
- **Google Maps API** - Mapas interactivos
- **React Router** - Navegación
- **Axios** - Cliente HTTP

## 📦 Instalación

1. **Instalar dependencias**:
```bash
npm install
```

2. **Configurar variables de entorno**:

Edita el archivo `.env` con tus credenciales:

```env
# Firebase Configuration
VITE_FIREBASE_API_KEY=tu_api_key
VITE_FIREBASE_AUTH_DOMAIN=tu_proyecto.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=tu_proyecto_id
VITE_FIREBASE_STORAGE_BUCKET=tu_proyecto.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=tu_sender_id
VITE_FIREBASE_APP_ID=tu_app_id

# Google Maps API
VITE_GOOGLE_MAPS_API_KEY=tu_google_maps_key

# Backend API
VITE_API_URL=http://localhost:4000/api
```

3. **Iniciar servidor de desarrollo**:
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## 🏗️ Estructura del Proyecto

```
src/
├── components/          # Componentes React
│   ├── Login.jsx       # Pantalla de inicio de sesión
│   ├── Register.jsx    # Registro de usuarios
│   ├── Dashboard.jsx   # Panel principal
│   ├── SmartZone.jsx   # Configuración de zonas seguras
│   ├── SmartGuardian.jsx # Protección ante coacción
│   ├── TransactionSimulator.jsx # Simulador
│   ├── CardList.jsx    # Lista de tarjetas
│   ├── SmartShieldScore.jsx # Visualización de score
│   └── Layout.jsx      # Layout principal
├── context/
│   └── AuthContext.jsx # Context de autenticación
├── services/
│   ├── firebase.js     # Configuración Firebase
│   ├── api.js          # Cliente API
│   └── aiEngine.js     # Motor de IA con TensorFlow
├── App.jsx             # Componente principal
├── main.jsx            # Punto de entrada
└── index.css           # Estilos globales
```

## 🔧 Scripts Disponibles

```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview

# Linting
npm run lint
```

## 🎨 Diseño

El diseño está inspirado en aplicaciones de banca digital moderna:

- **Colores**: Azul (#1976d2), Celeste (#0288d1), Blanco
- **Tipografía**: Roboto
- **Componentes**: Material UI con personalización
- **Responsive**: Adaptado para móvil, tablet y desktop

## 🔐 Autenticación

El sistema usa Firebase Authentication con:
- Registro con email y contraseña
- Login con validación
- Context API para estado global
- Rutas protegidas

## 🧠 Motor de IA

El `aiEngine.js` utiliza TensorFlow.js para:

1. **Calcular SmartShield Score** basado en:
   - Ubicación (30 puntos)
   - Horario (20 puntos)
   - Tipo de comercio (25 puntos)
   - Monto (15 puntos)
   - Patrón de comportamiento (10 puntos)

2. **Detectar fraudes** mediante:
   - Análisis de patrones
   - Comparación con historial
   - Predicción de riesgo

## 📡 Conexión con Backend

El frontend se comunica con el backend Express en `http://localhost:4000/api`:

### Endpoints utilizados:

**Autenticación**:
- `POST /auth/login`
- `POST /auth/register`
- `POST /auth/logout`

**SmartZone**:
- `GET /smartzone/rules/:userId`
- `POST /smartzone/rules`
- `PUT /smartzone/rules/:ruleId`
- `DELETE /smartzone/rules/:ruleId`

**SmartGuardian**:
- `POST /smartguardian/verify`
- `POST /smartguardian/coercion-pin`
- `POST /smartguardian/lockdown`
- `POST /smartguardian/verify-email`

**Transacciones**:
- `POST /transactions/simulate`
- `GET /transactions/history/:userId`
- `GET /transactions/analytics/:userId`

**Tarjetas**:
- `GET /cards/:userId`
- `POST /cards`
- `PUT /cards/:cardId`
- `DELETE /cards/:cardId`

## 🗺️ Google Maps

Para usar las funcionalidades de mapas:

1. Obtén una API Key de Google Cloud Console
2. Habilita las APIs:
   - Maps JavaScript API
   - Places API
   - Geocoding API
3. Configura la key en `.env`

## 📱 Funcionalidades por Pantalla

### Dashboard
- Resumen de tarjetas activas
- SmartShield Score visual
- Transacciones recientes
- Estadísticas de seguridad

### SmartZone
- Mapa interactivo para definir zonas
- Configuración de horarios
- Selección de tipos de comercio
- Límites de monto

### SmartGuardian
- Activación de PIN de coacción
- Botón de emergencia Lock-Down
- Configuración de email de verificación
- Consejos de seguridad

### Simulador
- Configuración de transacción de prueba
- Selección de ubicación en mapa
- Análisis en tiempo real con IA
- Visualización de factores de riesgo

## 🚨 Manejo de Errores

El sistema incluye:
- Validaciones en formularios
- Mensajes de error claros
- Snackbars para notificaciones
- Manejo de errores de red
- Estados de carga

## 🔄 Estado y Context

- **AuthContext**: Maneja autenticación y datos del usuario
- **React Hooks**: useState, useEffect para estado local
- **React Router**: Navegación y rutas protegidas

## 🎯 Próximos Pasos

Para poner en producción:

1. Configurar Firebase en producción
2. Obtener credenciales de Google Maps
3. Conectar con backend en servidor
4. Configurar dominio y SSL
5. Optimizar build para producción

## 📄 Licencia

Este proyecto es parte del sistema SmartShield Banking.

## 👥 Soporte

Para dudas o problemas, contacta al equipo de desarrollo.
