import React from 'react';
import {
  Container,
  Typography,
  Grid,
  Box,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Button,
  Chip
} from '@mui/material';
import {
  EmojiEvents as ChallengeIcon,
  CheckCircle as CheckIcon,
  Schedule as ScheduleIcon,
  School as SchoolIcon,
  Group as GroupIcon,
  Assignment as AssignmentIcon
} from '@mui/icons-material';

const ChallengePage = () => {
  const phases = [
    "Problem Definition and Team Formation",
    "Solution Development and Prototyping",
    "Technical Implementation",
    "Testing and Validation",
    "Final Presentation and Demo",
    "Judging and Awards"
  ];

  const benefits = [
    "Real-world problem-solving experience",
    "Industry connections and networking",
    "Cash prizes and recognition",
    "Portfolio development",
    "Presentation and communication skills",
    "Team collaboration experience"
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <ChallengeIcon sx={{ fontSize: 60, color: '#041E42', mb: 2 }} />
        <Typography variant="h3" component="h1" sx={{ color: '#041E42', mb: 2, fontWeight: 'bold' }}>
          Nittany AI Challenge
        </Typography>
        <Chip 
          label="Competition" 
          color="warning" 
          size="large"
          sx={{ mb: 2 }}
        />
        <Typography variant="h6" color="text.secondary" sx={{ mb: 3 }}>
          Solve real-world AI problems through innovation and collaboration
        </Typography>
      </Box>

      <Grid container spacing={4}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 4, mb: 4 }}>
            <Typography variant="h4" component="h2" sx={{ color: '#041E42', mb: 3 }}>
              About the Challenge
            </Typography>
            <Typography variant="body1" sx={{ mb: 3 }}>
              The Nittany AI Challenge is a semester-long competition that brings together students 
              from diverse backgrounds to tackle real-world AI problems. Teams work collaboratively 
              to develop innovative solutions through hands-on problem-solving, technical presentations, 
              and pitch competitions.
            </Typography>
            <Typography variant="body1" sx={{ mb: 3 }}>
              This competitive program provides students with the opportunity to apply their AI and 
              machine learning knowledge to solve actual industry challenges while developing essential 
              skills in project management, teamwork, and communication.
            </Typography>
          </Paper>

          <Paper sx={{ p: 4, mb: 4 }}>
            <Typography variant="h4" component="h2" sx={{ color: '#041E42', mb: 3 }}>
              Challenge Phases
            </Typography>
            <Grid container spacing={2}>
              {phases.map((phase, index) => (
                <Grid item xs={12} sm={6} key={index}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <AssignmentIcon sx={{ mr: 2, color: '#041E42' }} />
                    <Typography variant="body1">
                      {phase}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Paper>

          <Paper sx={{ p: 4 }}>
            <Typography variant="h4" component="h2" sx={{ color: '#041E42', mb: 3 }}>
              Challenge Categories
            </Typography>
            <Typography variant="body1" sx={{ mb: 3 }}>
              Teams can choose from various challenge categories that align with current industry needs 
              and emerging AI applications.
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Box sx={{ p: 3, backgroundColor: '#f8fafc', borderRadius: 2 }}>
                  <Typography variant="h6" sx={{ color: '#041E42', mb: 2 }}>
                    Healthcare AI
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Develop AI solutions for healthcare challenges
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box sx={{ p: 3, backgroundColor: '#f8fafc', borderRadius: 2 }}>
                  <Typography variant="h6" sx={{ color: '#041E42', mb: 2 }}>
                    Sustainability
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Create AI solutions for environmental challenges
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box sx={{ p: 3, backgroundColor: '#f8fafc', borderRadius: 2 }}>
                  <Typography variant="h6" sx={{ color: '#041E42', mb: 2 }}>
                    Education Technology
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Innovate AI applications for education
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box sx={{ p: 3, backgroundColor: '#f8fafc', borderRadius: 2 }}>
                  <Typography variant="h6" sx={{ color: '#041E42', mb: 2 }}>
                    Business Intelligence
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Develop AI solutions for business optimization
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, mb: 4 }}>
            <Typography variant="h5" component="h3" sx={{ color: '#041E42', mb: 3 }}>
              Challenge Details
            </Typography>
            <List>
              <ListItem>
                <ListItemIcon>
                  <ScheduleIcon sx={{ color: '#041E42' }} />
                </ListItemIcon>
                <ListItemText 
                  primary="Duration" 
                  secondary="Semester-long"
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <SchoolIcon sx={{ color: '#041E42' }} />
                </ListItemIcon>
                <ListItemText 
                  primary="Requirements" 
                  secondary="Team formation, AI/ML interest"
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <GroupIcon sx={{ color: '#041E42' }} />
                </ListItemIcon>
                <ListItemText 
                  primary="Team Size" 
                  secondary="3-5 students per team"
                />
              </ListItem>
            </List>
          </Paper>

          <Paper sx={{ p: 3, mb: 4 }}>
            <Typography variant="h5" component="h3" sx={{ color: '#041E42', mb: 3 }}>
              What You'll Gain
            </Typography>
            <List>
              {benefits.map((benefit, index) => (
                <ListItem key={index}>
                  <ListItemIcon>
                    <CheckIcon sx={{ color: '#4caf50' }} />
                  </ListItemIcon>
                  <ListItemText primary={benefit} />
                </ListItem>
              ))}
            </List>
          </Paper>

          <Paper sx={{ p: 3, backgroundColor: '#041E42', color: 'white' }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Ready to Compete?
            </Typography>
            <Typography variant="body2" sx={{ mb: 3 }}>
              Join the challenge and showcase your AI skills
            </Typography>
            <Button 
              variant="contained" 
              fullWidth
              sx={{ 
                backgroundColor: 'white',
                color: '#041E42',
                '&:hover': {
                  backgroundColor: '#f5f5f5'
                }
              }}
            >
              Register Now
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default ChallengePage;
