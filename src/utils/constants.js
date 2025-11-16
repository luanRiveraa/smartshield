// Constants and configuration values

// Merchant Types
export const MERCHANT_TYPES = [
  'Supermercados',
  'Restaurantes',
  'Gasolineras',
  'Farmacias',
  'Tiendas de ropa',
  'Electrónica',
  'Entretenimiento',
  'Viajes',
  'Servicios',
  'Educación',
  'Salud',
  'Transporte',
  'Otros'
];

// Risk Levels
export const RISK_LEVELS = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  CRITICAL: 'critical'
};

// Risk Level Labels
export const RISK_LEVEL_LABELS = {
  [RISK_LEVELS.LOW]: 'Riesgo Bajo',
  [RISK_LEVELS.MEDIUM]: 'Riesgo Medio',
  [RISK_LEVELS.HIGH]: 'Riesgo Alto',
  [RISK_LEVELS.CRITICAL]: 'Riesgo Crítico'
};

// Risk Level Colors
export const RISK_LEVEL_COLORS = {
  [RISK_LEVELS.LOW]: 'success',
  [RISK_LEVELS.MEDIUM]: 'warning',
  [RISK_LEVELS.HIGH]: 'error',
  [RISK_LEVELS.CRITICAL]: 'error'
};

// Score Thresholds
export const SCORE_THRESHOLDS = {
  EXCELLENT: 80,
  GOOD: 60,
  FAIR: 40,
  POOR: 0
};

// Score Labels
export const SCORE_LABELS = {
  EXCELLENT: 'Excelente',
  GOOD: 'Bueno',
  FAIR: 'Regular',
  POOR: 'Crítico'
};

// Default Map Center (Ciudad de México)
export const DEFAULT_MAP_CENTER = {
  lat: 19.4326,
  lng: -99.1332
};

// Default Zone Radius (5km)
export const DEFAULT_ZONE_RADIUS = 5000;

// Default Allowed Hours
export const DEFAULT_ALLOWED_HOURS = {
  start: '08:00',
  end: '22:00'
};

// Transaction Status
export const TRANSACTION_STATUS = {
  APPROVED: 'approved',
  REJECTED: 'rejected',
  PENDING: 'pending',
  BLOCKED: 'blocked'
};

// Card Types
export const CARD_TYPES = {
  CREDIT: 'credit',
  DEBIT: 'debit'
};

// Alert Severities
export const ALERT_SEVERITIES = {
  CRITICAL: 'critical',
  HIGH: 'high',
  MEDIUM: 'medium',
  LOW: 'low',
  SUCCESS: 'success',
  INFO: 'info'
};

// Local Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'authToken',
  USER_PREFERENCES: 'userPreferences',
  THEME: 'theme'
};

// API Endpoints (relative to base URL)
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout'
  },
  SMARTZONE: {
    GET_RULES: '/smartzone/rules',
    SAVE_RULES: '/smartzone/rules',
    UPDATE_RULES: '/smartzone/rules',
    DELETE_RULE: '/smartzone/rules'
  },
  SMARTGUARDIAN: {
    VERIFY: '/smartguardian/verify',
    COERCION_PIN: '/smartguardian/coercion-pin',
    LOCKDOWN: '/smartguardian/lockdown',
    VERIFY_EMAIL: '/smartguardian/verify-email'
  },
  TRANSACTIONS: {
    SIMULATE: '/transactions/simulate',
    HISTORY: '/transactions/history',
    ANALYTICS: '/transactions/analytics'
  },
  CARDS: {
    GET: '/cards',
    ADD: '/cards',
    UPDATE: '/cards',
    DELETE: '/cards'
  }
};

// Validation Rules
export const VALIDATION = {
  PASSWORD_MIN_LENGTH: 6,
  PIN_LENGTH: 4,
  CARD_NUMBER_LENGTH: 16,
  MAX_AMOUNT: 999999,
  MIN_AMOUNT: 0
};

// Date Formats
export const DATE_FORMATS = {
  FULL: 'DD/MM/YYYY HH:mm:ss',
  DATE_ONLY: 'DD/MM/YYYY',
  TIME_ONLY: 'HH:mm',
  SHORT: 'DD/MM/YY'
};
