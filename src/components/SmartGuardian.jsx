// SmartGuardian Component - Coercion protection and emergency lockdown
import { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  Grid,
  TextField,
  Button,
  Switch,
  FormControlLabel,
  Alert,
  Snackbar,
  Card,
  CardContent,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import {
  Security,
  Lock,
  Email,
  Warning,
  CheckCircle
} from '@mui/icons-material';
import { smartGuardianAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const SmartGuardian = () => {
  const { user } = useAuth();
  const [config, setConfig] = useState({
    coercionPinEnabled: false,
    coercionPin: '',
    lockDownEnabled: false,
    emailVerificationEnabled: true,
    emergencyEmail: user?.email || ''
  });
  const [openPinDialog, setOpenPinDialog] = useState(false);
  const [openLockDialog, setOpenLockDialog] = useState(false);
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const handleActivateCoercionPin = async () => {
    if (newPin.length !== 4) {
      setSnackbar({ open: true, message: 'El PIN debe tener 4 dígitos', severity: 'warning' });
      return;
    }

    if (newPin !== confirmPin) {
      setSnackbar({ open: true, message: 'Los PINs no coinciden', severity: 'error' });
      return;
    }

    try {
      await smartGuardianAPI.activateCoercionPin(newPin);
      setConfig({ ...config, coercionPinEnabled: true, coercionPin: newPin });
      setOpenPinDialog(false);
      setNewPin('');
      setConfirmPin('');
      setSnackbar({ 
        open: true, 
        message: 'PIN de coacción activado exitosamente', 
        severity: 'success' 
      });
    } catch (error) {
      console.error('Error activating coercion PIN:', error);
      setSnackbar({ open: true, message: 'Error al activar PIN', severity: 'error' });
    }
  };

  const handleLockDown = async () => {
    try {
      await smartGuardianAPI.lockDown(user.uid);
      setConfig({ ...config, lockDownEnabled: true });
      setOpenLockDialog(false);
      setSnackbar({ 
        open: true, 
        message: 'Modo Lock-Down activado. Todas las tarjetas bloqueadas.', 
        severity: 'warning' 
      });
    } catch (error) {
      console.error('Error activating lock-down:', error);
      setSnackbar({ open: true, message: 'Error al activar Lock-Down', severity: 'error' });
    }
  };

  const handleSendVerificationEmail = async () => {
    try {
      await smartGuardianAPI.sendVerificationEmail(config.emergencyEmail);
      setSnackbar({ 
        open: true, 
        message: 'Correo de verificación enviado', 
        severity: 'success' 
      });
    } catch (error) {
      console.error('Error sending verification email:', error);
      setSnackbar({ open: true, message: 'Error al enviar correo', severity: 'error' });
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        SmartGuardian
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        Protección ante robo o coacción
      </Typography>

      <Grid container spacing={3}>
        {/* Coercion PIN */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Security sx={{ mr: 1, color: 'primary.main', fontSize: 40 }} />
                <Box>
                  <Typography variant="h6">PIN de Coacción</Typography>
                  <Typography variant="body2" color="text.secondary">
                    PIN especial para situaciones de emergencia
                  </Typography>
                </Box>
              </Box>

              <Alert severity="info" sx={{ mb: 2 }}>
                Si ingresas este PIN bajo coacción, se activará silenciosamente una alerta
                de seguridad sin que el atacante lo note.
              </Alert>

              {config.coercionPinEnabled ? (
                <Box>
                  <Alert severity="success" icon={<CheckCircle />}>
                    PIN de coacción activado: ****
                  </Alert>
                  <Button
                    fullWidth
                    variant="outlined"
                    sx={{ mt: 2 }}
                    onClick={() => setOpenPinDialog(true)}
                  >
                    Cambiar PIN
                  </Button>
                </Box>
              ) : (
                <Button
                  fullWidth
                  variant="contained"
                  onClick={() => setOpenPinDialog(true)}
                >
                  Activar PIN de Coacción
                </Button>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Lock-Down Mode */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Lock sx={{ mr: 1, color: 'error.main', fontSize: 40 }} />
                <Box>
                  <Typography variant="h6">Modo Lock-Down</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Bloqueo remoto de emergencia
                  </Typography>
                </Box>
              </Box>

              <Alert severity="warning" sx={{ mb: 2 }}>
                <strong>¡Atención!</strong> Esta acción bloqueará inmediatamente todas tus
                tarjetas. Solo úsala en caso de robo o pérdida.
              </Alert>

              {config.lockDownEnabled ? (
                <Alert severity="error" icon={<Warning />}>
                  Modo Lock-Down ACTIVO
                </Alert>
              ) : (
                <Button
                  fullWidth
                  variant="contained"
                  color="error"
                  onClick={() => setOpenLockDialog(true)}
                >
                  Activar Lock-Down
                </Button>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Email Verification */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Email sx={{ mr: 1, color: 'primary.main' }} />
              <Typography variant="h6">Verificación por Correo</Typography>
            </Box>

            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Correo de emergencia"
                  type="email"
                  value={config.emergencyEmail}
                  onChange={(e) => setConfig({ ...config, emergencyEmail: e.target.value })}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={config.emailVerificationEnabled}
                      onChange={(e) => setConfig({ 
                        ...config, 
                        emailVerificationEnabled: e.target.checked 
                      })}
                    />
                  }
                  label="Activar verificación"
                />
              </Grid>
              <Grid item xs={12} md={2}>
                <Button
                  fullWidth
                  variant="outlined"
                  onClick={handleSendVerificationEmail}
                  disabled={!config.emailVerificationEnabled}
                >
                  Enviar Test
                </Button>
              </Grid>
            </Grid>

            <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
              Recibirás un correo de verificación para transacciones sospechosas
            </Typography>
          </Paper>
        </Grid>

        {/* Security Tips */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3, bgcolor: 'info.light' }}>
            <Typography variant="h6" gutterBottom>
              Consejos de Seguridad
            </Typography>
            <Box component="ul" sx={{ pl: 2 }}>
              <Typography component="li" variant="body2" sx={{ mb: 1 }}>
                Memoriza tu PIN de coacción y nunca lo compartas con nadie
              </Typography>
              <Typography component="li" variant="body2" sx={{ mb: 1 }}>
                Mantén actualizado tu correo de emergencia
              </Typography>
              <Typography component="li" variant="body2" sx={{ mb: 1 }}>
                Usa el modo Lock-Down solo en emergencias reales
              </Typography>
              <Typography component="li" variant="body2">
                Revisa regularmente las alertas de seguridad
              </Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* PIN Dialog */}
      <Dialog open={openPinDialog} onClose={() => setOpenPinDialog(false)}>
        <DialogTitle>Configurar PIN de Coacción</DialogTitle>
        <DialogContent>
          <Alert severity="warning" sx={{ mb: 2 }}>
            Este PIN debe ser diferente a tu PIN normal
          </Alert>
          <TextField
            fullWidth
            label="Nuevo PIN (4 dígitos)"
            type="password"
            value={newPin}
            onChange={(e) => setNewPin(e.target.value.slice(0, 4))}
            margin="normal"
            inputProps={{ maxLength: 4, pattern: '[0-9]*' }}
          />
          <TextField
            fullWidth
            label="Confirmar PIN"
            type="password"
            value={confirmPin}
            onChange={(e) => setConfirmPin(e.target.value.slice(0, 4))}
            margin="normal"
            inputProps={{ maxLength: 4, pattern: '[0-9]*' }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenPinDialog(false)}>Cancelar</Button>
          <Button onClick={handleActivateCoercionPin} variant="contained">
            Activar
          </Button>
        </DialogActions>
      </Dialog>

      {/* Lock-Down Confirmation Dialog */}
      <Dialog open={openLockDialog} onClose={() => setOpenLockDialog(false)}>
        <DialogTitle>¿Activar Modo Lock-Down?</DialogTitle>
        <DialogContent>
          <Alert severity="error" sx={{ mb: 2 }}>
            <strong>¡ADVERTENCIA!</strong>
          </Alert>
          <Typography variant="body1" gutterBottom>
            Esta acción bloqueará inmediatamente todas tus tarjetas bancarias.
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Deberás contactar a tu banco para desbloquearlas.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenLockDialog(false)}>Cancelar</Button>
          <Button onClick={handleLockDown} variant="contained" color="error">
            Confirmar Lock-Down
          </Button>
        </DialogActions>
      </Dialog>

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

export default SmartGuardian;
