import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import SchoolIcon from '@mui/icons-material/School';

const Navbar = () => {
  return (
    <AppBar position="static" sx={{ backgroundColor: '#041E42' }}>
      <Toolbar>
        <SchoolIcon sx={{ mr: 2 }} />
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Nittany AI Student Society
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button 
            color="inherit" 
            component={RouterLink} 
            to="/"
          >
            Home
          </Button>
          <Button 
            color="inherit" 
            component={RouterLink} 
            to="/bootcamp"
          >
            ML Bootcamp
          </Button>
          <Button 
            color="inherit" 
            component={RouterLink} 
            to="/leadership"
          >
            Leadership Academy
          </Button>
          <Button 
            color="inherit" 
            component={RouterLink} 
            to="/challenge"
          >
            AI Challenge
          </Button>
          <Button 
            color="inherit" 
            component={RouterLink} 
            to="/advance"
          >
            AI Advance
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
