// AI Engine - TensorFlow.js for SmartShield Score calculation
import * as tf from '@tensorflow/tfjs';

/**
 * SmartShield AI Engine
 * Calcula el score de seguridad basado en reglas y patrones de transacciones
 */
class AIEngine {
  constructor() {
    this.model = null;
    this.initialized = false;
  }

  /**
   * Inicializa el modelo de TensorFlow
   */
  async initialize() {
    if (this.initialized) return;
    
    try {
      await tf.ready();
      this.initialized = true;
      console.log('AI Engine initialized successfully');
    } catch (error) {
      console.error('Error initializing AI Engine:', error);
    }
  }

  /**
   * Calcula el SmartShield Score basado en múltiples factores
   * @param {Object} transaction - Datos de la transacción
   * @param {Object} rules - Reglas de SmartZone configuradas
   * @returns {number} Score de 0 a 100
   */
  calculateSmartShieldScore(transaction, rules) {
    let score = 100;
    const penalties = [];

    // Factor 1: Ubicación (30 puntos)
    if (rules.safeZones && rules.safeZones.length > 0) {
      const isInSafeZone = this.checkLocationInSafeZone(
        transaction.location,
        rules.safeZones
      );
      if (!isInSafeZone) {
        score -= 30;
        penalties.push({ factor: 'Ubicación fuera de zona segura', penalty: 30 });
      }
    }

    // Factor 2: Horario (20 puntos)
    if (rules.allowedHours) {
      const isInAllowedHours = this.checkTimeInAllowedHours(
        transaction.timestamp,
        rules.allowedHours
      );
      if (!isInAllowedHours) {
        score -= 20;
        penalties.push({ factor: 'Fuera de horario permitido', penalty: 20 });
      }
    }

    // Factor 3: Tipo de comercio (25 puntos)
    if (rules.allowedMerchantTypes && rules.allowedMerchantTypes.length > 0) {
      const isAllowedMerchant = rules.allowedMerchantTypes.includes(
        transaction.merchantType
      );
      if (!isAllowedMerchant) {
        score -= 25;
        penalties.push({ factor: 'Tipo de comercio no permitido', penalty: 25 });
      }
    }

    // Factor 4: Monto de transacción (15 puntos)
    if (rules.maxAmount && transaction.amount > rules.maxAmount) {
      score -= 15;
      penalties.push({ factor: 'Monto excede límite', penalty: 15 });
    }

    // Factor 5: Patrón de comportamiento (10 puntos)
    const behaviorScore = this.analyzeBehaviorPattern(transaction);
    score -= (10 - behaviorScore);
    if (behaviorScore < 10) {
      penalties.push({ 
        factor: 'Patrón de comportamiento inusual', 
        penalty: 10 - behaviorScore 
      });
    }

    return {
      score: Math.max(0, Math.min(100, score)),
      penalties,
      riskLevel: this.getRiskLevel(score)
    };
  }

  /**
   * Verifica si la ubicación está dentro de las zonas seguras
   */
  checkLocationInSafeZone(location, safeZones) {
    if (!location || !safeZones || safeZones.length === 0) return true;

    return safeZones.some(zone => {
      const distance = this.calculateDistance(
        location.lat,
        location.lng,
        zone.center.lat,
        zone.center.lng
      );
      return distance <= zone.radius;
    });
  }

  /**
   * Calcula la distancia entre dos puntos geográficos (Haversine formula)
   */
  calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Radio de la Tierra en km
    const dLat = this.deg2rad(lat2 - lat1);
    const dLon = this.deg2rad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.deg2rad(lat1)) *
        Math.cos(this.deg2rad(lat2)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  deg2rad(deg) {
    return deg * (Math.PI / 180);
  }

  /**
   * Verifica si la hora está dentro del horario permitido
   */
  checkTimeInAllowedHours(timestamp, allowedHours) {
    if (!allowedHours || !allowedHours.start || !allowedHours.end) return true;

    const date = new Date(timestamp);
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const currentTime = hours * 60 + minutes;

    const [startHour, startMin] = allowedHours.start.split(':').map(Number);
    const [endHour, endMin] = allowedHours.end.split(':').map(Number);
    const startTime = startHour * 60 + startMin;
    const endTime = endHour * 60 + endMin;

    return currentTime >= startTime && currentTime <= endTime;
  }

  /**
   * Analiza el patrón de comportamiento usando TensorFlow
   */
  analyzeBehaviorPattern(transaction) {
    // Simulación de análisis de patrón
    // En producción, esto usaría un modelo entrenado
    const factors = [
      transaction.amount / 10000, // Normalizar monto
      transaction.frequency || 0.5,
      transaction.velocity || 0.5
    ];

    const tensor = tf.tensor2d([factors]);
    const normalized = tf.sigmoid(tensor);
    const score = normalized.dataSync()[0] * 10;
    
    tensor.dispose();
    normalized.dispose();

    return score;
  }

  /**
   * Determina el nivel de riesgo basado en el score
   */
  getRiskLevel(score) {
    if (score >= 80) return 'low';
    if (score >= 60) return 'medium';
    if (score >= 40) return 'high';
    return 'critical';
  }

  /**
   * Predice si una transacción es fraudulenta
   */
  async predictFraud(transactionData, historicalData) {
    await this.initialize();

    // Características de la transacción
    const features = this.extractFeatures(transactionData, historicalData);
    
    // Crear tensor
    const inputTensor = tf.tensor2d([features]);
    
    // Simulación de predicción (en producción usaría modelo entrenado)
    const prediction = tf.sigmoid(inputTensor);
    const fraudProbability = prediction.dataSync()[0];
    
    // Limpiar memoria
    inputTensor.dispose();
    prediction.dispose();

    return {
      isFraud: fraudProbability > 0.7,
      probability: fraudProbability,
      confidence: Math.abs(fraudProbability - 0.5) * 2
    };
  }

  /**
   * Extrae características relevantes para el modelo
   */
  extractFeatures(transaction, historicalData) {
    const avgAmount = historicalData.length > 0
      ? historicalData.reduce((sum, t) => sum + t.amount, 0) / historicalData.length
      : transaction.amount;

    return [
      transaction.amount / 10000, // Monto normalizado
      transaction.amount / avgAmount, // Ratio con promedio
      transaction.hour / 24, // Hora normalizada
      transaction.dayOfWeek / 7, // Día de semana normalizado
      historicalData.length / 100, // Historial normalizado
      transaction.distance || 0, // Distancia desde ubicación usual
    ];
  }
}

// Exportar instancia única
const aiEngine = new AIEngine();
export default aiEngine;
