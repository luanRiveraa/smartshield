# API Frontend Documentation - SmartShield Banking

## 📚 Índice

1. [Context API](#context-api)
2. [Services](#services)
3. [AI Engine](#ai-engine)
4. [Components](#components)
5. [Hooks Personalizados](#hooks-personalizados)
6. [Utilidades](#utilidades)

---

## Context API

### AuthContext

Maneja el estado global de autenticación.

#### Uso:
```javascript
import { useAuth } from '../context/AuthContext';

function MyComponent() {
  const { user, login, logout, register } = useAuth();
  
  // user contiene: { uid, email, name, phone, smartShieldScore, cards }
}
```

#### Métodos disponibles:

**`register(email, password, userData)`**
- Registra un nuevo usuario
- Retorna: `{ success: boolean, error?: string }`

**`login(email, password)`**
- Inicia sesión
- Retorna: `{ success: boolean, error?: string }`

**`logout()`**
- Cierra sesión
- Retorna: `{ success: boolean, error?: string }`

**`updateUserData(newData)`**
- Actualiza datos del usuario
- Retorna: `{ success: boolean, error?: string }`

---

## Services

### Firebase Service (`services/firebase.js`)

Configuración de Firebase.

```javascript
import { auth, db } from '../services/firebase';

// auth - Firebase Authentication
// db - Firestore Database
```

### API Service (`services/api.js`)

Cliente HTTP para comunicación con backend.

#### Auth API:
```javascript
import { authAPI } from '../services/api';

await authAPI.login({ email, password });
await authAPI.register(userData);
await authAPI.logout();
```

#### SmartZone API:
```javascript
import { smartZoneAPI } from '../services/api';

await smartZoneAPI.getRules(userId);
await smartZoneAPI.saveRules(rules);
await smartZoneAPI.updateRules(ruleId, rules);
await smartZoneAPI.deleteRule(ruleId);
```

#### SmartGuardian API:
```javascript
import { smartGuardianAPI } from '../services/api';

await smartGuardianAPI.verify(data);
await smartGuardianAPI.activateCoercionPin(pin);
await smartGuardianAPI.lockDown(cardId);
await smartGuardianAPI.sendVerificationEmail(email);
```

#### Transaction API:
```javascript
import { transactionAPI } from '../services/api';

await transactionAPI.simulate(transactionData);
await transactionAPI.getHistory(userId);
await transactionAPI.getAnalytics(userId);
```

#### Cards API:
```javascript
import { cardsAPI } from '../services/api';

await cardsAPI.getCards(userId);
await cardsAPI.addCard(cardData);
await cardsAPI.updateCard(cardId, cardData);
await cardsAPI.deleteCard(cardId);
```

---

## AI Engine

### AIEngine (`services/aiEngine.js`)

Motor de inteligencia artificial con TensorFlow.js.

#### Métodos principales:

**`initialize()`**
```javascript
import aiEngine from '../services/aiEngine';

await aiEngine.initialize();
```

**`calculateSmartShieldScore(transaction, rules)`**
```javascript
const result = aiEngine.calculateSmartShieldScore(
  {
    amount: 500,
    merchantType: 'Supermercados',
    location: { lat: 19.4326, lng: -99.1332 },
    timestamp: new Date().toISOString()
  },
  {
    safeZones: [...],
    allowedHours: { start: '08:00', end: '22:00' },
    allowedMerchantTypes: ['Supermercados'],
    maxAmount: 5000
  }
);

// result = {
//   score: 85,
//   penalties: [{ factor: 'string', penalty: number }],
//   riskLevel: 'low' | 'medium' | 'high' | 'critical'
// }
```

**`predictFraud(transactionData, historicalData)`**
```javascript
const prediction = await aiEngine.predictFraud(
  transactionData,
  historicalTransactions
);

// prediction = {
//   isFraud: boolean,
//   probability: number,
//   confidence: number
// }
```

#### Factores de Score:

| Factor | Peso | Descripción |
|--------|------|-------------|
| Ubicación | 30 pts | Dentro/fuera de zona segura |
| Horario | 20 pts | Dentro/fuera de horario permitido |
| Tipo de comercio | 25 pts | Comercio permitido/no permitido |
| Monto | 15 pts | Dentro/fuera del límite |
| Patrón de comportamiento | 10 pts | Análisis de IA |

---

## Components

### Layout Components

**`Layout.jsx`**
- Layout principal con navegación
- Drawer lateral responsive
- AppBar con menú de usuario

**`Dashboard.jsx`**
- Panel principal
- Estadísticas de tarjetas
- SmartShield Score
- Transacciones recientes
- Alertas de seguridad

### Authentication Components

**`Login.jsx`**
- Formulario de inicio de sesión
- Validación de credenciales
- Redirección automática

**`Register.jsx`**
- Formulario de registro
- Validación de datos
- Creación de usuario en Firebase

### Feature Components

**`SmartZone.jsx`**
- Configuración de zonas seguras
- Mapa interactivo de Google Maps
- Horarios permitidos
- Tipos de comercio
- Límites de monto

**`SmartGuardian.jsx`**
- PIN de coacción
- Modo Lock-Down
- Verificación por email
- Consejos de seguridad

**`TransactionSimulator.jsx`**
- Simulador de transacciones
- Análisis en tiempo real con IA
- Visualización de score
- Factores de riesgo

**`CardList.jsx`**
- Lista de tarjetas del usuario
- Agregar/editar/eliminar tarjetas
- Activar/desactivar tarjetas

**`SmartShieldScore.jsx`**
- Visualización del score de seguridad
- Gráfico de dona (Chart.js)
- Indicadores de factores

**`SecurityAlerts.jsx`**
- Alertas de seguridad
- Notificaciones expandibles
- Niveles de severidad

---

## Hooks Personalizados

### useSecurityAlerts

Hook para manejar alertas de seguridad.

```javascript
import { useSecurityAlerts } from '../components/SecurityAlerts';

function MyComponent() {
  const { alerts, addAlert, generateSampleAlerts, clearAlerts } = useSecurityAlerts();
  
  // Agregar alerta
  addAlert({
    severity: 'high',
    title: 'Título',
    message: 'Mensaje de la alerta'
  });
  
  // Generar alertas de ejemplo
  generateSampleAlerts();
  
  // Limpiar alertas
  clearAlerts();
}
```

---

## Utilidades

### Constants (`utils/constants.js`)

Constantes globales del sistema.

```javascript
import {
  MERCHANT_TYPES,
  RISK_LEVELS,
  SCORE_THRESHOLDS,
  DEFAULT_MAP_CENTER,
  TRANSACTION_STATUS
} from '../utils/constants';
```

### Helpers (`utils/helpers.js`)

Funciones de utilidad.

#### Formateo:
```javascript
import {
  formatCurrency,
  formatDate,
  formatPhoneNumber,
  maskCardNumber
} from '../utils/helpers';

formatCurrency(1500); // "$1,500.00"
formatDate(new Date()); // "14 de noviembre de 2025, 10:30"
maskCardNumber('1234567890123456'); // "**** **** **** 3456"
```

#### Validación:
```javascript
import {
  isValidEmail,
  isValidCardNumber
} from '../utils/helpers';

isValidEmail('test@example.com'); // true
isValidCardNumber('4532015112830366'); // true (Luhn algorithm)
```

#### Cálculos:
```javascript
import {
  calculateDistance,
  getScoreColor,
  getScoreLabel
} from '../utils/helpers';

calculateDistance(19.4326, -99.1332, 19.4400, -99.1300); // km
getScoreColor(85); // '#4caf50'
getScoreLabel(85); // 'Excelente'
```

#### Utilidades:
```javascript
import {
  getTimeAgo,
  truncateText,
  generateId,
  deepClone,
  debounce,
  copyToClipboard,
  downloadJSON
} from '../utils/helpers';

getTimeAgo(new Date(Date.now() - 300000)); // "Hace 5 min"
truncateText('Texto largo...', 10); // "Texto larg..."
generateId(); // "lk3j4h5g6h7j8k9"
```

---

## Flujo de Datos

### Autenticación:
```
Usuario → Login Component → AuthContext → Firebase Auth → Backend API → Firestore
```

### SmartZone:
```
Usuario → SmartZone Component → smartZoneAPI → Backend → Firestore
                                ↓
                          Google Maps API
```

### Simulación de Transacción:
```
Usuario → TransactionSimulator → aiEngine (TensorFlow.js) → Score
                                      ↓
                              transactionAPI → Backend
```

### Dashboard:
```
Dashboard Component → cardsAPI + transactionAPI → Backend → Firestore
        ↓
   SmartShieldScore + CardList + SecurityAlerts
```

---

## Manejo de Errores

Todos los servicios retornan objetos con estructura:

```javascript
{
  success: boolean,
  data?: any,
  error?: string
}
```

Ejemplo de uso:
```javascript
const result = await authAPI.login(credentials);

if (result.success) {
  // Éxito
  console.log(result.data);
} else {
  // Error
  console.error(result.error);
}
```

---

## Estados de Carga

Todos los componentes principales manejan estados de carga:

```javascript
const [loading, setLoading] = useState(false);

if (loading) {
  return <CircularProgress />;
}
```

---

## Tipos de Datos

### User:
```typescript
{
  uid: string;
  email: string;
  name?: string;
  phone?: string;
  smartShieldScore: number;
  cards: Card[];
  createdAt: string;
}
```

### Card:
```typescript
{
  id: string;
  userId: string;
  cardNumber: string;
  cardHolder: string;
  expiryDate: string;
  cardType: 'credit' | 'debit';
  isActive: boolean;
}
```

### Transaction:
```typescript
{
  id: string;
  userId: string;
  cardId: string;
  amount: number;
  merchantType: string;
  merchantName: string;
  location: { lat: number; lng: number };
  timestamp: string;
  status: 'approved' | 'rejected' | 'pending' | 'blocked';
  score: number;
}
```

### SmartZone Rules:
```typescript
{
  userId: string;
  enabled: boolean;
  safeZones: Array<{
    id: string;
    name: string;
    center: { lat: number; lng: number };
    radius: number;
  }>;
  allowedHours: {
    start: string; // "HH:mm"
    end: string;   // "HH:mm"
  };
  allowedMerchantTypes: string[];
  maxAmount: number;
}
```

---

## Testing

Para probar componentes:

```javascript
// Ejemplo de test con React Testing Library
import { render, screen } from '@testing-library/react';
import Dashboard from './Dashboard';

test('renders dashboard', () => {
  render(<Dashboard />);
  expect(screen.getByText(/Dashboard/i)).toBeInTheDocument();
});
```

---

## Performance

### Optimizaciones implementadas:

1. **Lazy Loading**: Componentes cargados bajo demanda
2. **Memoization**: React.memo en componentes pesados
3. **Debouncing**: En búsquedas y filtros
4. **Code Splitting**: Rutas separadas
5. **Image Optimization**: Imágenes optimizadas

---

## Seguridad

### Medidas implementadas:

1. **Autenticación**: Firebase Auth con tokens JWT
2. **Rutas Protegidas**: ProtectedRoute component
3. **Validación**: Client-side y server-side
4. **HTTPS**: Requerido en producción
5. **Environment Variables**: Credenciales en .env
6. **Firestore Rules**: Acceso controlado por usuario

---

## Próximas Mejoras

- [ ] Notificaciones push con Firebase Cloud Messaging
- [ ] Modo offline con Service Workers
- [ ] Tests unitarios y de integración
- [ ] Internacionalización (i18n)
- [ ] Tema oscuro
- [ ] Exportación de reportes PDF
- [ ] Biometría para autenticación
- [ ] Chat de soporte en vivo

---

Para más información, consulta:
- [README.md](./README.md)
- [SETUP.md](./SETUP.md)
- [QUICKSTART.md](./QUICKSTART.md)
