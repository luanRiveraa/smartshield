// SmartZone Component - Location, time and merchant type security rules
import { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  Grid,
  TextField,
  Button,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Switch,
  FormControlLabel,
  Alert,
  Snackbar
} from '@mui/material';
import { LocationOn, Schedule, Store, Save } from '@mui/icons-material';
import { GoogleMap, LoadScript, Circle, Marker } from '@react-google-maps/api';
import { smartZoneAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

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

const SmartZone = () => {
  const { user } = useAuth();
  const [rules, setRules] = useState({
    enabled: true,
    safeZones: [],
    allowedHours: { start: '08:00', end: '22:00' },
    allowedMerchantTypes: [],
    maxAmount: 5000
  });
  const [currentZone, setCurrentZone] = useState({
    name: '',
    center: { lat: 19.4326, lng: -99.1332 }, // Ciudad de México por defecto
    radius: 5000 // 5km en metros
  });
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  useEffect(() => {
    loadRules();
  }, [user]);

  const loadRules = async () => {
    try {
      const response = await smartZoneAPI.getRules(user.uid);
      if (response.data) {
        setRules(response.data);
      }
    } catch (error) {
      console.error('Error loading rules:', error);
    }
  };

  const handleAddZone = () => {
    if (!currentZone.name) {
      setSnackbar({ open: true, message: 'Ingresa un nombre para la zona', severity: 'warning' });
      return;
    }

    setRules({
      ...rules,
      safeZones: [...rules.safeZones, { ...currentZone, id: Date.now() }]
    });

    setCurrentZone({
      name: '',
      center: { lat: 19.4326, lng: -99.1332 },
      radius: 5000
    });
  };

  const handleRemoveZone = (zoneId) => {
    setRules({
      ...rules,
      safeZones: rules.safeZones.filter(z => z.id !== zoneId)
    });
  };

  const handleToggleMerchantType = (type) => {
    const isSelected = rules.allowedMerchantTypes.includes(type);
    setRules({
      ...rules,
      allowedMerchantTypes: isSelected
        ? rules.allowedMerchantTypes.filter(t => t !== type)
        : [...rules.allowedMerchantTypes, type]
    });
  };

  const handleSaveRules = async () => {
    try {
      await smartZoneAPI.saveRules({
        ...rules,
        userId: user.uid
      });
      setSnackbar({ open: true, message: 'Reglas guardadas exitosamente', severity: 'success' });
    } catch (error) {
      console.error('Error saving rules:', error);
      setSnackbar({ open: true, message: 'Error al guardar reglas', severity: 'error' });
    }
  };

  const mapContainerStyle = {
    width: '100%',
    height: '400px'
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        SmartZone Security
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        Configura zonas seguras, horarios y tipos de comercios permitidos
      </Typography>

      <Grid container spacing={3}>
        {/* Enable/Disable SmartZone */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <FormControlLabel
              control={
                <Switch
                  checked={rules.enabled}
                  onChange={(e) => setRules({ ...rules, enabled: e.target.checked })}
                />
              }
              label="Activar SmartZone Security"
            />
          </Paper>
        </Grid>

        {/* Safe Zones Configuration */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <LocationOn sx={{ mr: 1, color: 'primary.main' }} />
              <Typography variant="h6">Zonas Seguras</Typography>
            </Box>

            <LoadScript googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ''}>
              <GoogleMap
                mapContainerStyle={mapContainerStyle}
                center={currentZone.center}
                zoom={12}
                onClick={(e) => {
                  setCurrentZone({
                    ...currentZone,
                    center: { lat: e.latLng.lat(), lng: e.latLng.lng() }
                  });
                }}
              >
                <Circle
                  center={currentZone.center}
                  radius={currentZone.radius}
                  options={{
                    fillColor: '#2196f3',
                    fillOpacity: 0.2,
                    strokeColor: '#2196f3',
                    strokeWeight: 2
                  }}
                />
                <Marker position={currentZone.center} />
                
                {rules.safeZones.map((zone) => (
                  <Circle
                    key={zone.id}
                    center={zone.center}
                    radius={zone.radius}
                    options={{
                      fillColor: '#4caf50',
                      fillOpacity: 0.2,
                      strokeColor: '#4caf50',
                      strokeWeight: 2
                    }}
                  />
                ))}
              </GoogleMap>
            </LoadScript>

            <Box sx={{ mt: 2 }}>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Nombre de la zona"
                    value={currentZone.name}
                    onChange={(e) => setCurrentZone({ ...currentZone, name: e.target.value })}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    label="Radio (metros)"
                    type="number"
                    value={currentZone.radius}
                    onChange={(e) => setCurrentZone({ ...currentZone, radius: Number(e.target.value) })}
                  />
                </Grid>
                <Grid item xs={12} md={2}>
                  <Button
                    fullWidth
                    variant="contained"
                    onClick={handleAddZone}
                    sx={{ height: '56px' }}
                  >
                    Agregar
                  </Button>
                </Grid>
              </Grid>

              <Box sx={{ mt: 2, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {rules.safeZones.map((zone) => (
                  <Chip
                    key={zone.id}
                    label={`${zone.name} (${zone.radius}m)`}
                    onDelete={() => handleRemoveZone(zone.id)}
                    color="primary"
                  />
                ))}
              </Box>
            </Box>
          </Paper>
        </Grid>

        {/* Allowed Hours */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Schedule sx={{ mr: 1, color: 'primary.main' }} />
              <Typography variant="h6">Horarios Permitidos</Typography>
            </Box>

            <Grid container spacing={2}>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="Hora inicio"
                  type="time"
                  value={rules.allowedHours.start}
                  onChange={(e) => setRules({
                    ...rules,
                    allowedHours: { ...rules.allowedHours, start: e.target.value }
                  })}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="Hora fin"
                  type="time"
                  value={rules.allowedHours.end}
                  onChange={(e) => setRules({
                    ...rules,
                    allowedHours: { ...rules.allowedHours, end: e.target.value }
                  })}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* Max Amount */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Monto Máximo
            </Typography>
            <TextField
              fullWidth
              label="Monto máximo por transacción"
              type="number"
              value={rules.maxAmount}
              onChange={(e) => setRules({ ...rules, maxAmount: Number(e.target.value) })}
              InputProps={{ startAdornment: '$' }}
            />
          </Paper>
        </Grid>

        {/* Merchant Types */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Store sx={{ mr: 1, color: 'primary.main' }} />
              <Typography variant="h6">Tipos de Comercios Permitidos</Typography>
            </Box>

            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {MERCHANT_TYPES.map((type) => (
                <Chip
                  key={type}
                  label={type}
                  onClick={() => handleToggleMerchantType(type)}
                  color={rules.allowedMerchantTypes.includes(type) ? 'primary' : 'default'}
                  variant={rules.allowedMerchantTypes.includes(type) ? 'filled' : 'outlined'}
                />
              ))}
            </Box>
          </Paper>
        </Grid>

        {/* Save Button */}
        <Grid item xs={12}>
          <Button
            fullWidth
            variant="contained"
            size="large"
            startIcon={<Save />}
            onClick={handleSaveRules}
          >
            Guardar Configuración
          </Button>
        </Grid>
      </Grid>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default SmartZone;
