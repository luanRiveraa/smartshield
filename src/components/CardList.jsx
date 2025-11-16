// Card List Component - Display user's cards
import { useState } from 'react';
import {
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  IconButton,
  Chip,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField
} from '@mui/material';
import {
  CreditCard,
  Add,
  Edit,
  Delete,
  Lock,
  LockOpen
} from '@mui/icons-material';
import { cardsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const CardList = ({ cards, onUpdate }) => {
  const { user } = useAuth();
  const [openDialog, setOpenDialog] = useState(false);
  const [newCard, setNewCard] = useState({
    cardNumber: '',
    cardHolder: '',
    expiryDate: '',
    cardType: 'credit'
  });

  const handleAddCard = async () => {
    try {
      await cardsAPI.addCard({
        ...newCard,
        userId: user.uid,
        isActive: true
      });
      setOpenDialog(false);
      setNewCard({
        cardNumber: '',
        cardHolder: '',
        expiryDate: '',
        cardType: 'credit'
      });
      onUpdate();
    } catch (error) {
      console.error('Error adding card:', error);
    }
  };

  const handleToggleCard = async (cardId, currentStatus) => {
    try {
      await cardsAPI.updateCard(cardId, { isActive: !currentStatus });
      onUpdate();
    } catch (error) {
      console.error('Error toggling card:', error);
    }
  };

  const maskCardNumber = (number) => {
    if (!number) return '****';
    return `**** **** **** ${number.slice(-4)}`;
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6">Mis Tarjetas</Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => setOpenDialog(true)}
        >
          Agregar Tarjeta
        </Button>
      </Box>

      {cards.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 4 }}>
          <CreditCard sx={{ fontSize: 60, color: 'grey.400', mb: 2 }} />
          <Typography variant="body1" color="text.secondary">
            No tienes tarjetas registradas
          </Typography>
          <Button
            variant="outlined"
            startIcon={<Add />}
            onClick={() => setOpenDialog(true)}
            sx={{ mt: 2 }}
          >
            Agregar tu primera tarjeta
          </Button>
        </Box>
      ) : (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {cards.map((card) => (
            <Card
              key={card.id}
              sx={{
                background: card.isActive
                  ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                  : 'linear-gradient(135deg, #bbb 0%, #888 100%)',
                color: 'white'
              }}
            >
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <Box>
                    <Typography variant="h6" sx={{ mb: 1 }}>
                      {maskCardNumber(card.cardNumber)}
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 0.5 }}>
                      {card.cardHolder || 'Titular'}
                    </Typography>
                    <Typography variant="caption">
                      Vence: {card.expiryDate || 'MM/YY'}
                    </Typography>
                  </Box>
                  <Box>
                    <Chip
                      label={card.cardType === 'credit' ? 'Crédito' : 'Débito'}
                      size="small"
                      sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', mb: 1 }}
                    />
                    <Box>
                      <IconButton
                        size="small"
                        sx={{ color: 'white' }}
                        onClick={() => handleToggleCard(card.id, card.isActive)}
                      >
                        {card.isActive ? <Lock /> : <LockOpen />}
                      </IconButton>
                    </Box>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}

      {/* Add Card Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Agregar Nueva Tarjeta</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Número de tarjeta"
            value={newCard.cardNumber}
            onChange={(e) => setNewCard({ ...newCard, cardNumber: e.target.value })}
            margin="normal"
            placeholder="1234 5678 9012 3456"
          />
          <TextField
            fullWidth
            label="Titular"
            value={newCard.cardHolder}
            onChange={(e) => setNewCard({ ...newCard, cardHolder: e.target.value })}
            margin="normal"
          />
          <TextField
            fullWidth
            label="Fecha de vencimiento"
            value={newCard.expiryDate}
            onChange={(e) => setNewCard({ ...newCard, expiryDate: e.target.value })}
            margin="normal"
            placeholder="MM/YY"
          />
          <TextField
            fullWidth
            select
            label="Tipo de tarjeta"
            value={newCard.cardType}
            onChange={(e) => setNewCard({ ...newCard, cardType: e.target.value })}
            margin="normal"
            SelectProps={{ native: true }}
          >
            <option value="credit">Crédito</option>
            <option value="debit">Débito</option>
          </TextField>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancelar</Button>
          <Button onClick={handleAddCard} variant="contained">
            Agregar
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
};

export default CardList;
