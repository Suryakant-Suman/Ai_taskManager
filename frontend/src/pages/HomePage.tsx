
import React from 'react';
import { Container, Typography, Button, Box, Card, CardContent, Avatar } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import DashboardIcon from '@mui/icons-material/Dashboard';


const HomePage: React.FC = () => {
  const navigate = useNavigate();
  return (
    <Box sx={{ minHeight: '100vh', width: '100vw', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'background.default' }}>
      <Container maxWidth="sm" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Card elevation={6} sx={{ borderRadius: 4, p: 3, minWidth: 350, maxWidth: 500, mx: 'auto' }}>
          <CardContent>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
              <Avatar sx={{ bgcolor: 'primary.main', width: 64, height: 64, mb: 2 }}>
                <DashboardIcon fontSize="large" />
              </Avatar>
              <Typography variant="h4" gutterBottom align="center">
                Welcome to the AI Productivity Dashboard
              </Typography>
              <Typography align="center" color="text.secondary" sx={{ mb: 3 }}>
                Boost your productivity with smart task management, calendar, notes, and AI-powered features.
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, width: '100%', justifyContent: 'center' }}>
                <Button variant="contained" color="primary" size="large" onClick={() => navigate('/login')}>
                  Login
                </Button>
                <Button variant="outlined" color="primary" size="large" onClick={() => navigate('/register')}>
                  Register
                </Button>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default HomePage;
