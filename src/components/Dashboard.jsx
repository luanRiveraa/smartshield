// Dashboard Component - Main user interface
import { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  CircularProgress,
  Chip
} from '@mui/material';
import {
  CreditCard,
  Security,
  LocationOn,
  Schedule
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { cardsAPI, transactionAPI } from '../services/api';
import SmartShieldScore from './SmartShieldScore';
import CardList from './CardList';
import SecurityAlerts, { useSecurityAlerts } from './SecurityAlerts';

const Dashboard = () => {
  const { user } = useAuth();
  const [cards, setCards] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalCards: 0,
    activeRules: 0,
    recentTransactions: 0,
    smartShieldScore: 100
  });
  const { alerts, generateSampleAlerts } = useSecurityAlerts();

  useEffect(() => {
    loadDashboardData();
    // Generar alertas de ejemplo (en producción vendrían del backend)
    generateSampleAlerts();
  }, [user]);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      
      // Cargar tarjetas
      const cardsResponse = await cardsAPI.getCards(user.uid);
      setCards(cardsResponse.data || []);

      // Cargar transacciones recientes
      const transactionsResponse = await transactionAPI.getHistory(user.uid);
      setTransactions(transactionsResponse.data || []);

      // Actualizar estadísticas
      setStats({
        totalCards: cardsResponse.data?.length || 0,
        activeRules: cardsResponse.data?.filter(c => c.rules?.enabled).length || 0,
        recentTransactions: transactionsResponse.data?.length || 0,
        smartShieldScore: user.smartShieldScore || 100
      });
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          Bienvenido, {user?.name || user?.email}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Panel de control de seguridad bancaria
        </Typography>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <CreditCard sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="h6">{stats.totalCards}</Typography>
              </Box>
              <Typography variant="body2" color="text.secondary">
                Tarjetas Activas
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <Security sx={{ mr: 1, color: 'success.main' }} />
                <Typography variant="h6">{stats.activeRules}</Typography>
              </Box>
              <Typography variant="body2" color="text.secondary">
                Reglas Activas
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <Schedule sx={{ mr: 1, color: 'info.main' }} />
                <Typography variant="h6">{stats.recentTransactions}</Typography>
              </Box>
              <Typography variant="body2" color="text.secondary">
                Transacciones Recientes
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <LocationOn sx={{ mr: 1, color: 'warning.main' }} />
                <Typography variant="h6">
                  {stats.smartShieldScore}
                </Typography>
              </Box>
              <Typography variant="body2" color="text.secondary">
                SmartShield Score
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Main Content */}
      <Grid container spacing={3}>
        {/* SmartShield Score */}
        <Grid item xs={12} md={4}>
          <SmartShieldScore score={stats.smartShieldScore} />
        </Grid>

        {/* Card List */}
        <Grid item xs={12} md={8}>
          <CardList cards={cards} onUpdate={loadDashboardData} />
        </Grid>

        {/* Security Alerts */}
        <Grid item xs={12}>
          <SecurityAlerts alerts={alerts} />
        </Grid>

        {/* Recent Transactions */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Transacciones Recientes
            </Typography>
            {transactions.length === 0 ? (
              <Typography variant="body2" color="text.secondary">
                No hay transacciones recientes
              </Typography>
            ) : (
              <Box>
                {transactions.slice(0, 5).map((transaction, index) => (
                  <Box
                    key={index}
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      py: 2,
                      borderBottom: index < 4 ? '1px solid #eee' : 'none'
                    }}
                  >
                    <Box>
                      <Typography variant="body1">
                        {transaction.merchantName || 'Comercio'}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {new Date(transaction.timestamp).toLocaleString()}
                      </Typography>
                    </Box>
                    <Box sx={{ textAlign: 'right' }}>
                      <Typography variant="h6">
                        ${transaction.amount.toFixed(2)}
                      </Typography>
                      <Chip
                        label={transaction.status || 'Aprobada'}
                        color={transaction.status === 'approved' ? 'success' : 'default'}
                        size="small"
                      />
                    </Box>
                  </Box>
                ))}
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Dashboard;
