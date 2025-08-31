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
  Work as WorkIcon,
  CheckCircle as CheckIcon,
  Schedule as ScheduleIcon,
  School as SchoolIcon,
  Group as GroupIcon,
  Assignment as AssignmentIcon
} from '@mui/icons-material';

const AdvancePage = () => {
  const internshipAreas = [
    "Machine Learning Engineering",
    "Data Science and Analytics",
    "AI Research and Development",
    "Product Management in AI",
    "AI Ethics and Governance",
    "Computer Vision Applications",
    "Natural Language Processing",
    "AI Infrastructure and DevOps"
  ];

  const benefits = [
    "Real industry experience",
    "Professional development",
    "Networking with AI professionals",
    "Potential job opportunities",
    "Resume enhancement",
    "Academic credit options"
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <WorkIcon sx={{ fontSize: 60, color: '#041E42', mb: 2 }} />
        <Typography variant="h3" component="h1" sx={{ color: '#041E42', mb: 2, fontWeight: 'bold' }}>
          Nittany AI Advance
        </Typography>
        <Chip 
          label="Internship Program" 
          color="primary" 
          size="large"
          sx={{ mb: 2 }}
        />
        <Typography variant="h6" color="text.secondary" sx={{ mb: 3 }}>
          Gain real-world experience through industry internships and professional development
        </Typography>
      </Box>

      <Grid container spacing={4}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 4, mb: 4 }}>
            <Typography variant="h4" component="h2" sx={{ color: '#041E42', mb: 3 }}>
              About Nittany AI Advance
            </Typography>
            <Typography variant="body1" sx={{ mb: 3 }}>
              Nittany AI Advance provides exceptional internship opportunities that allow students to 
              engage in out-of-classroom learning with industry partners and real-world applications. 
              This program bridges the gap between academic learning and professional practice in the 
              field of artificial intelligence.
            </Typography>
            <Typography variant="body1" sx={{ mb: 3 }}>
              Through partnerships with leading companies and organizations, students gain hands-on 
              experience working on cutting-edge AI projects, developing professional skills, and 
              building valuable industry connections that can lead to future career opportunities.
            </Typography>
          </Paper>

          <Paper sx={{ p: 4, mb: 4 }}>
            <Typography variant="h4" component="h2" sx={{ color: '#041E42', mb: 3 }}>
              Internship Areas
            </Typography>
            <Grid container spacing={2}>
              {internshipAreas.map((area, index) => (
                <Grid item xs={12} sm={6} key={index}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <AssignmentIcon sx={{ mr: 2, color: '#041E42' }} />
                    <Typography variant="body1">
                      {area}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Paper>

          <Paper sx={{ p: 4 }}>
            <Typography variant="h4" component="h2" sx={{ color: '#041E42', mb: 3 }}>
              Partner Organizations
            </Typography>
            <Typography variant="body1" sx={{ mb: 3 }}>
              Our program partners with leading companies and organizations in the AI industry to 
              provide diverse internship opportunities.
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Box sx={{ p: 3, backgroundColor: '#f8fafc', borderRadius: 2 }}>
                  <Typography variant="h6" sx={{ color: '#041E42', mb: 2 }}>
                    Technology Companies
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Work with leading tech companies on AI projects
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box sx={{ p: 3, backgroundColor: '#f8fafc', borderRadius: 2 }}>
                  <Typography variant="h6" sx={{ color: '#041E42', mb: 2 }}>
                    Research Institutions
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Contribute to cutting-edge AI research
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box sx={{ p: 3, backgroundColor: '#f8fafc', borderRadius: 2 }}>
                  <Typography variant="h6" sx={{ color: '#041E42', mb: 2 }}>
                    Healthcare Organizations
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Apply AI to healthcare challenges
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box sx={{ p: 3, backgroundColor: '#f8fafc', borderRadius: 2 }}>
                  <Typography variant="h6" sx={{ color: '#041E42', mb: 2 }}>
                    Financial Services
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Develop AI solutions for finance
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
                  secondary="Summer/Fall/Spring"
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <SchoolIcon sx={{ color: '#041E42' }} />
                </ListItemIcon>
                <ListItemText 
                  primary="Requirements" 
                  secondary="Strong academic performance, relevant coursework"
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <GroupIcon sx={{ color: '#041E42' }} />
                </ListItemIcon>
                <ListItemText 
                  primary="Positions" 
                  secondary="Limited competitive positions"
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
              Start Your Career
            </Typography>
            <Typography variant="body2" sx={{ mb: 3 }}>
              Apply for internship opportunities and gain industry experience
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

export default AdvancePage;
