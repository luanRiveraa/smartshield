// SmartShield Score Component - Visual representation of security score
import { Paper, Typography, Box } from '@mui/material';
import { Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const SmartShieldScore = ({ score = 100 }) => {
  const getScoreColor = (score) => {
    if (score >= 80) return '#4caf50'; // Verde
    if (score >= 60) return '#ff9800'; // Naranja
    if (score >= 40) return '#ff5722'; // Rojo claro
    return '#f44336'; // Rojo
  };

  const getScoreLabel = (score) => {
    if (score >= 80) return 'Excelente';
    if (score >= 60) return 'Bueno';
    if (score >= 40) return 'Regular';
    return 'Crítico';
  };

  const data = {
    datasets: [
      {
        data: [score, 100 - score],
        backgroundColor: [getScoreColor(score), '#e0e0e0'],
        borderWidth: 0
      }
    ]
  };

  const options = {
    cutout: '75%',
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        enabled: false
      }
    },
    maintainAspectRatio: true
  };

  return (
    <Paper sx={{ p: 3, height: '100%' }}>
      <Typography variant="h6" gutterBottom>
        SmartShield Score
      </Typography>
      
      <Box sx={{ position: 'relative', width: '100%', maxWidth: 250, mx: 'auto', my: 3 }}>
        <Doughnut data={data} options={options} />
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            textAlign: 'center'
          }}
        >
          <Typography variant="h3" sx={{ color: getScoreColor(score), fontWeight: 'bold' }}>
            {score}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            de 100
          </Typography>
        </Box>
      </Box>

      <Box sx={{ textAlign: 'center' }}>
        <Typography variant="h6" sx={{ color: getScoreColor(score), mb: 1 }}>
          {getScoreLabel(score)}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Tu nivel de protección actual
        </Typography>
      </Box>

      <Box sx={{ mt: 3 }}>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          Factores que afectan tu score:
        </Typography>
        <Box sx={{ mt: 1 }}>
          <ScoreFactor label="Zonas seguras configuradas" value={score >= 80} />
          <ScoreFactor label="Horarios definidos" value={score >= 60} />
          <ScoreFactor label="Tipos de comercio permitidos" value={score >= 70} />
          <ScoreFactor label="SmartGuardian activo" value={score >= 90} />
        </Box>
      </Box>
    </Paper>
  );
};

const ScoreFactor = ({ label, value }) => (
  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
    <Box
      sx={{
        width: 8,
        height: 8,
        borderRadius: '50%',
        bgcolor: value ? 'success.main' : 'grey.400',
        mr: 1
      }}
    />
    <Typography variant="body2">{label}</Typography>
  </Box>
);

export default SmartShieldScore;
