import React from 'react';
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Box,
  Chip
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

const OpportunityCard = ({ 
  title, 
  description, 
  type, 
  duration, 
  requirements, 
  benefits, 
  route,
  icon: Icon 
}) => {
  const navigate = useNavigate();

  const getTypeColor = (type) => {
    switch (type.toLowerCase()) {
      case 'certification':
        return '#4caf50';
      case 'internship':
        return '#2196f3';
      case 'competition':
        return '#ff9800';
      case 'leadership':
        return '#9c27b0';
      default:
        return '#666';
    }
  };

  return (
    <Card 
      sx={{ 
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 4
        }
      }}
    >
      <CardContent sx={{ flexGrow: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          {Icon && <Icon sx={{ mr: 1, color: '#041E42' }} />}
          <Typography variant="h6" component="h2" sx={{ color: '#041E42' }}>
            {title}
          </Typography>
        </Box>
        
        <Chip 
          label={type} 
          size="small" 
          sx={{ 
            mb: 2,
            backgroundColor: getTypeColor(type),
            color: 'white',
            fontWeight: 'bold'
          }} 
        />
        
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {description}
        </Typography>
        
        {duration && (
          <Box sx={{ mb: 1 }}>
            <Typography variant="caption" color="text.secondary">
              <strong>Duration:</strong> {duration}
            </Typography>
          </Box>
        )}
        
        {requirements && (
          <Box sx={{ mb: 1 }}>
            <Typography variant="caption" color="text.secondary">
              <strong>Requirements:</strong> {requirements}
            </Typography>
          </Box>
        )}
        
        {benefits && (
          <Box>
            <Typography variant="caption" color="text.secondary">
              <strong>Benefits:</strong> {benefits}
            </Typography>
          </Box>
        )}
      </CardContent>
      
      <CardActions>
        <Button 
          size="small" 
          onClick={() => navigate(route)}
          sx={{ 
            color: '#041E42',
            '&:hover': {
              backgroundColor: '#e3f2fd'
            }
          }}
        >
          Learn More
        </Button>
      </CardActions>
    </Card>
  );
};

export default OpportunityCard;
