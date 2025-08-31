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
  Leaderboard as LeaderboardIcon,
  CheckCircle as CheckIcon,
  Schedule as ScheduleIcon,
  School as SchoolIcon,
  Group as GroupIcon,
  Assignment as AssignmentIcon
} from '@mui/icons-material';

const LeadershipPage = () => {
  const modules = [
    "Leadership Fundamentals in AI",
    "Strategic Thinking and Planning",
    "Team Management and Collaboration",
    "Communication and Presentation Skills",
    "Project Management in AI Context",
    "Innovation and Change Management",
    "Ethical Leadership in Technology",
    "Mentorship and Coaching"
  ];

  const benefits = [
    "Develop essential leadership skills",
    "Mentorship from industry leaders",
    "Networking opportunities",
    "Project management experience",
    "Resume enhancement",
    "Career advancement preparation"
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <LeaderboardIcon sx={{ fontSize: 60, color: '#041E42', mb: 2 }} />
        <Typography variant="h3" component="h1" sx={{ color: '#041E42', mb: 2, fontWeight: 'bold' }}>
          Leadership Academy
        </Typography>
        <Chip 
          label="Leadership Development" 
          color="secondary" 
          size="large"
          sx={{ mb: 2 }}
        />
        <Typography variant="h6" color="text.secondary" sx={{ mb: 3 }}>
          Cultivate the next generation of AI leaders
        </Typography>
      </Box>

      <Grid container spacing={4}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 4, mb: 4 }}>
            <Typography variant="h4" component="h2" sx={{ color: '#041E42', mb: 3 }}>
              About the Academy
            </Typography>
            <Typography variant="body1" sx={{ mb: 3 }}>
              The Leadership Academy is an annual program designed to develop the next generation of 
              AI leaders at Penn State. This comprehensive leadership development initiative focuses 
              on cultivating essential leadership skills within the context of AI innovation and 
              technology advancement.
            </Typography>
            <Typography variant="body1" sx={{ mb: 3 }}>
              Through workshops, mentorship programs, and hands-on leadership experiences, participants 
              will develop the skills needed to lead teams, manage projects, and drive innovation in 
              the rapidly evolving field of artificial intelligence.
            </Typography>
          </Paper>

          <Paper sx={{ p: 4, mb: 4 }}>
            <Typography variant="h4" component="h2" sx={{ color: '#041E42', mb: 3 }}>
              Program Modules
            </Typography>
            <Grid container spacing={2}>
              {modules.map((module, index) => (
                <Grid item xs={12} sm={6} key={index}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <AssignmentIcon sx={{ mr: 2, color: '#041E42' }} />
                    <Typography variant="body1">
                      {module}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Paper>

          <Paper sx={{ p: 4 }}>
            <Typography variant="h4" component="h2" sx={{ color: '#041E42', mb: 3 }}>
              Leadership Projects
            </Typography>
            <Typography variant="body1" sx={{ mb: 3 }}>
              Academy participants will lead real projects that demonstrate their leadership 
              capabilities and contribute to the AI community at Penn State.
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Box sx={{ p: 3, backgroundColor: '#f8fafc', borderRadius: 2 }}>
                  <Typography variant="h6" sx={{ color: '#041E42', mb: 2 }}>
                    Team Leadership
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Lead a team of students in AI project development
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box sx={{ p: 3, backgroundColor: '#f8fafc', borderRadius: 2 }}>
                  <Typography variant="h6" sx={{ color: '#041E42', mb: 2 }}>
                    Community Outreach
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Organize events and workshops for the AI community
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, mb: 4 }}>
            <Typography variant="h5" component="h3" sx={{ color: '#041E42', mb: 3 }}>
              Program Details
            </Typography>
            <List>
              <ListItem>
                <ListItemIcon>
                  <ScheduleIcon sx={{ color: '#041E42' }} />
                </ListItemIcon>
                <ListItemText 
                  primary="Duration" 
                  secondary="Academic year"
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <SchoolIcon sx={{ color: '#041E42' }} />
                </ListItemIcon>
                <ListItemText 
                  primary="Requirements" 
                  secondary="Demonstrated interest in AI and leadership"
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <GroupIcon sx={{ color: '#041E42' }} />
                </ListItemIcon>
                <ListItemText 
                  primary="Cohort Size" 
                  secondary="15-20 students"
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
              Become an AI Leader
            </Typography>
            <Typography variant="body2" sx={{ mb: 3 }}>
              Develop the skills to lead in the AI revolution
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
              Apply Now
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default LeadershipPage;
