// Security Alerts Component - Display security notifications
import { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip,
  IconButton,
  Collapse,
  Alert
} from '@mui/material';
import {
  Warning,
  CheckCircle,
  Error,
  Info,
  ExpandMore,
  ExpandLess,
  Close
} from '@mui/icons-material';

const SecurityAlerts = ({ alerts = [] }) => {
  const [expanded, setExpanded] = useState(true);
  const [localAlerts, setLocalAlerts] = useState(alerts);

  useEffect(() => {
    setLocalAlerts(alerts);
  }, [alerts]);

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'critical':
        return <Error color="error" />;
      case 'high':
        return <Warning color="error" />;
      case 'medium':
        return <Warning color="warning" />;
      case 'low':
        return <Info color="info" />;
      case 'success':
        return <CheckCircle color="success" />;
      default:
        return <Info />;
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical':
      case 'high':
        return 'error';
      case 'medium':
        return 'warning';
      case 'low':
        return 'info';
      case 'success':
        return 'success';
      default:
        return 'default';
    }
  };

  const handleDismiss = (alertId) => {
    setLocalAlerts(localAlerts.filter(alert => alert.id !== alertId));
  };

  const getTimeAgo = (timestamp) => {
    const now = new Date();
    const alertTime = new Date(timestamp);
    const diffMs = now - alertTime;
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'Ahora';
    if (diffMins < 60) return `Hace ${diffMins} min`;
    
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `Hace ${diffHours} h`;
    
    const diffDays = Math.floor(diffHours / 24);
    return `Hace ${diffDays} días`;
  };

  if (localAlerts.length === 0) {
    return (
      <Paper sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <CheckCircle sx={{ mr: 1, color: 'success.main' }} />
          <Typography variant="h6">Alertas de Seguridad</Typography>
        </Box>
        <Alert severity="success">
          No hay alertas de seguridad. Todo está funcionando correctamente.
        </Alert>
      </Paper>
    );
  }

  return (
    <Paper sx={{ p: 3 }}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 2,
          cursor: 'pointer'
        }}
        onClick={() => setExpanded(!expanded)}
      >
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Warning sx={{ mr: 1, color: 'warning.main' }} />
          <Typography variant="h6">
            Alertas de Seguridad ({localAlerts.length})
          </Typography>
        </Box>
        <IconButton size="small">
          {expanded ? <ExpandLess /> : <ExpandMore />}
        </IconButton>
      </Box>

      <Collapse in={expanded}>
        <List>
          {localAlerts.map((alert) => (
            <ListItem
              key={alert.id}
              sx={{
                border: '1px solid',
                borderColor: `${getSeverityColor(alert.severity)}.light`,
                borderRadius: 1,
                mb: 1,
                bgcolor: `${getSeverityColor(alert.severity)}.lighter`
              }}
              secondaryAction={
                <IconButton
                  edge="end"
                  size="small"
                  onClick={() => handleDismiss(alert.id)}
                >
                  <Close fontSize="small" />
                </IconButton>
              }
            >
              <ListItemIcon>
                {getSeverityIcon(alert.severity)}
              </ListItemIcon>
              <ListItemText
                primary={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography variant="body1" sx={{ fontWeight: 500 }}>
                      {alert.title}
                    </Typography>
                    <Chip
                      label={getTimeAgo(alert.timestamp)}
                      size="small"
                      variant="outlined"
                    />
                  </Box>
                }
                secondary={
                  <Typography variant="body2" color="text.secondary">
                    {alert.message}
                  </Typography>
                }
              />
            </ListItem>
          ))}
        </List>
      </Collapse>
    </Paper>
  );
};

// Hook para generar alertas de ejemplo
export const useSecurityAlerts = () => {
  const [alerts, setAlerts] = useState([]);

  const addAlert = (alert) => {
    const newAlert = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      ...alert
    };
    setAlerts(prev => [newAlert, ...prev]);
  };

  const generateSampleAlerts = () => {
    const sampleAlerts = [
      {
        id: 1,
        severity: 'high',
        title: 'Transacción fuera de zona segura',
        message: 'Se detectó una transacción de $1,500 fuera de tus zonas configuradas.',
        timestamp: new Date(Date.now() - 300000).toISOString() // 5 min ago
      },
      {
        id: 2,
        severity: 'medium',
        title: 'Transacción fuera de horario',
        message: 'Intento de compra a las 02:30 AM, fuera del horario permitido.',
        timestamp: new Date(Date.now() - 7200000).toISOString() // 2 hours ago
      },
      {
        id: 3,
        severity: 'low',
        title: 'Nueva regla activada',
        message: 'Se activó correctamente la zona segura "Casa".',
        timestamp: new Date(Date.now() - 86400000).toISOString() // 1 day ago
      }
    ];
    setAlerts(sampleAlerts);
  };

  const clearAlerts = () => {
    setAlerts([]);
  };

  return {
    alerts,
    addAlert,
    generateSampleAlerts,
    clearAlerts
  };
};

export default SecurityAlerts;
