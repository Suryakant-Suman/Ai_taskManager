import React from 'react';
import { Container, Typography, Box, Paper, Avatar, Divider } from '@mui/material';
import Grid from '@mui/material/Grid';
import AssignmentIcon from '@mui/icons-material/Assignment';
import EventIcon from '@mui/icons-material/Event';
import NoteIcon from '@mui/icons-material/Note';

const DashboardPage: React.FC = () => {
  // Placeholder user name and stats
  const userName = 'User';
  const stats = {
    tasks: 5,
    events: 2,
    notes: 8,
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', py: 6 }}>
      <Container maxWidth="md">
        <Typography variant="h4" gutterBottom>
          Welcome back, {userName}!
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 4 }}>
          Here’s your productivity overview for today.
        </Typography>
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={4}>
            <Paper elevation={3} sx={{ p: 3, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Avatar sx={{ bgcolor: 'primary.main', mb: 1 }}>
                <AssignmentIcon />
              </Avatar>
              <Typography variant="h6">Tasks</Typography>
              <Typography variant="h4">{stats.tasks}</Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Paper elevation={3} sx={{ p: 3, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Avatar sx={{ bgcolor: 'secondary.main', mb: 1 }}>
                <EventIcon />
              </Avatar>
              <Typography variant="h6">Events</Typography>
              <Typography variant="h4">{stats.events}</Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Paper elevation={3} sx={{ p: 3, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Avatar sx={{ bgcolor: 'info.main', mb: 1 }}>
                <NoteIcon />
              </Avatar>
              <Typography variant="h6">Notes</Typography>
              <Typography variant="h4">{stats.notes}</Typography>
            </Paper>
          </Grid>
        </Grid>
        <Divider sx={{ mb: 4 }} />
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Paper elevation={1} sx={{ p: 3, minHeight: 200 }}>
              <Typography variant="h6" gutterBottom>Tasks</Typography>
              {/* TODO: List user's tasks here */}
              <Typography color="text.secondary">Your tasks will appear here.</Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} md={6}>
            <Paper elevation={1} sx={{ p: 3, minHeight: 200 }}>
              <Typography variant="h6" gutterBottom>Calendar</Typography>
              {/* TODO: Show user's calendar/events here */}
              <Typography color="text.secondary">Your events will appear here.</Typography>
            </Paper>
          </Grid>
          <Grid item xs={12}>
            <Paper elevation={1} sx={{ p: 3, minHeight: 120, mt: 2 }}>
              <Typography variant="h6" gutterBottom>Notes</Typography>
              {/* TODO: List user's notes here */}
              <Typography color="text.secondary">Your notes will appear here.</Typography>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default DashboardPage;
