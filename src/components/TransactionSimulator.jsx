// Transaction Simulator - Test AI engine with simulated transactions
import { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  Grid,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Card,
  CardContent,
  Alert,
  Chip,
  LinearProgress
} from '@mui/material';
import {
  PlayArrow,
  LocationOn,
  Store,
  AttachMoney,
  Assessment
} from '@mui/icons-material';
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';
import { transactionAPI, smartZoneAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import aiEngine from '../services/aiEngine';

const MERCHANT_TYPES = [
  'Supermercados',
  'Restaurantes',
  'Gasolineras',
  'Farmacias',
  'Tiendas de ropa',
  'Electrónica',
  'Entretenimiento',
  'Viajes',
  'Servicios',
  'Otros'
];

const TransactionSimulator = () => {
  const { user } = useAuth();
  const [transaction, setTransaction] = useState({
    amount: 100,
    merchantType: 'Supermercados',
    merchantName: 'Comercio de prueba',
    location: { lat: 19.4326, lng: -99.1332 },
    timestamp: new Date().toISOString()
  });
  const [rules, setRules] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadRules();
    initializeAI();
  }, [user]);

  const loadRules = async () => {
    try {
      const response = await smartZoneAPI.getRules(user.uid);
      setRules(response.data);
    } catch (error) {
      console.error('Error loading rules:', error);
    }
  };

  const initializeAI = async () => {
    await aiEngine.initialize();
  };

  const handleSimulate = async () => {
    setLoading(true);
    setResult(null);

    try {
      // Calcular score con IA
      const aiResult = aiEngine.calculateSmartShieldScore(transaction, rules || {});

      // Enviar al backend para registro
      const response = await transactionAPI.simulate({
        ...transaction,
        userId: user.uid,
        score: aiResult.score
      });

      setResult({
        ...aiResult,
        approved: aiResult.score >= 60,
        backendResponse: response.data
      });
    } catch (error) {
      console.error('Error simulating transaction:', error);
      setResult({
        score: 0,
        penalties: [{ factor: 'Error en simulación', penalty: 100 }],
        riskLevel: 'critical',
        approved: false
      });
    } finally {
      setLoading(false);
    }
  };

  const mapContainerStyle = {
    width: '100%',
    height: '300px'
  };

  const getRiskColor = (level) => {
    switch (level) {
      case 'low': return 'success';
      case 'medium': return 'warning';
      case 'high': return 'error';
      case 'critical': return 'error';
      default: return 'default';
    }
  };

  const getRiskLabel = (level) => {
    switch (level) {
      case 'low': return 'Riesgo Bajo';
      case 'medium': return 'Riesgo Medio';
      case 'high': return 'Riesgo Alto';
      case 'critical': return 'Riesgo Crítico';
      default: return 'Desconocido';
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Simulador de Transacciones
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        Prueba cómo la IA evalúa diferentes transacciones
      </Typography>

      <Grid container spacing={3}>
        {/* Transaction Configuration */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Configurar Transacción
            </Typography>

            <TextField
              fullWidth
              label="Monto"
              type="number"
              value={transaction.amount}
              onChange={(e) => setTransaction({ ...transaction, amount: Number(e.target.value) })}
              margin="normal"
              InputProps={{
                startAdornment: '$'
              }}
            />

            <FormControl fullWidth margin="normal">
              <InputLabel>Tipo de Comercio</InputLabel>
              <Select
                value={transaction.merchantType}
                onChange={(e) => setTransaction({ ...transaction, merchantType: e.target.value })}
                label="Tipo de Comercio"
              >
                {MERCHANT_TYPES.map((type) => (
                  <MenuItem key={type} value={type}>
                    {type}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <TextField
              fullWidth
              label="Nombre del comercio"
              value={transaction.merchantName}
              onChange={(e) => setTransaction({ ...transaction, merchantName: e.target.value })}
              margin="normal"
            />

            <Box sx={{ mt: 2 }}>
              <Typography variant="body2" gutterBottom>
                Ubicación de la transacción
              </Typography>
              <LoadScript googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ''}>
                <GoogleMap
                  mapContainerStyle={mapContainerStyle}
                  center={transaction.location}
                  zoom={12}
                  onClick={(e) => {
                    setTransaction({
                      ...transaction,
                      location: { lat: e.latLng.lat(), lng: e.latLng.lng() }
                    });
                  }}
                >
                  <Marker position={transaction.location} />
                </GoogleMap>
              </LoadScript>
            </Box>

            <Button
              fullWidth
              variant="contained"
              size="large"
              startIcon={<PlayArrow />}
              onClick={handleSimulate}
              disabled={loading}
              sx={{ mt: 3 }}
            >
              {loading ? 'Simulando...' : 'Simular Transacción'}
            </Button>
          </Paper>
        </Grid>

        {/* Results */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Resultado de la Evaluación
            </Typography>

            {loading && (
              <Box sx={{ my: 3 }}>
                <Typography variant="body2" gutterBottom>
                  Analizando transacción con IA...
                </Typography>
                <LinearProgress />
              </Box>
            )}

            {result && (
              <Box>
                {/* Score Display */}
                <Card sx={{ mb: 2, bgcolor: result.approved ? 'success.light' : 'error.light' }}>
                  <CardContent>
                    <Box sx={{ textAlign: 'center' }}>
                      <Typography variant="h2" sx={{ fontWeight: 'bold' }}>
                        {result.score}
                      </Typography>
                      <Typography variant="body1">
                        SmartShield Score
                      </Typography>
                      <Chip
                        label={result.approved ? 'APROBADA' : 'RECHAZADA'}
                        color={result.approved ? 'success' : 'error'}
                        sx={{ mt: 1 }}
                      />
                    </Box>
                  </CardContent>
                </Card>

                {/* Risk Level */}
                <Alert severity={getRiskColor(result.riskLevel)} sx={{ mb: 2 }}>
                  <strong>{getRiskLabel(result.riskLevel)}</strong>
                </Alert>

                {/* Penalties */}
                {result.penalties && result.penalties.length > 0 && (
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      Factores de Riesgo Detectados:
                    </Typography>
                    {result.penalties.map((penalty, index) => (
                      <Box
                        key={index}
                        sx={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          py: 1,
                          borderBottom: '1px solid #eee'
                        }}
                      >
                        <Typography variant="body2">{penalty.factor}</Typography>
                        <Chip
                          label={`-${penalty.penalty} pts`}
                          size="small"
                          color="error"
                        />
                      </Box>
                    ))}
                  </Box>
                )}

                {/* Transaction Details */}
                <Box sx={{ mt: 3 }}>
                  <Typography variant="subtitle2" gutterBottom>
                    Detalles de la Transacción:
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <AttachMoney sx={{ mr: 1, fontSize: 20 }} />
                    <Typography variant="body2">
                      Monto: ${transaction.amount.toFixed(2)}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <Store sx={{ mr: 1, fontSize: 20 }} />
                    <Typography variant="body2">
                      Tipo: {transaction.merchantType}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <LocationOn sx={{ mr: 1, fontSize: 20 }} />
                    <Typography variant="body2">
                      Ubicación: {transaction.location.lat.toFixed(4)}, {transaction.location.lng.toFixed(4)}
                    </Typography>
                  </Box>
                </Box>

                {/* AI Analysis */}
                <Box sx={{ mt: 3, p: 2, bgcolor: 'info.light', borderRadius: 1 }}>
                  <Typography variant="subtitle2" gutterBottom>
                    <Assessment sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'middle' }} />
                    Análisis de IA
                  </Typography>
                  <Typography variant="body2">
                    {result.approved
                      ? 'La transacción cumple con las reglas de seguridad configuradas y presenta un nivel de riesgo aceptable.'
                      : 'La transacción ha sido rechazada debido a múltiples factores de riesgo detectados por el sistema de IA.'}
                  </Typography>
                </Box>
              </Box>
            )}

            {!result && !loading && (
              <Box sx={{ textAlign: 'center', py: 4 }}>
                <Assessment sx={{ fontSize: 60, color: 'grey.400', mb: 2 }} />
                <Typography variant="body1" color="text.secondary">
                  Configura una transacción y presiona "Simular" para ver el análisis de IA
                </Typography>
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default TransactionSimulator;
