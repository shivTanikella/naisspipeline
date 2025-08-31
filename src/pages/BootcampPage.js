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
  Code as CodeIcon,
  CheckCircle as CheckIcon,
  Schedule as ScheduleIcon,
  School as SchoolIcon,
  Group as GroupIcon,
  Assignment as AssignmentIcon
} from '@mui/icons-material';

const BootcampPage = () => {
  const curriculum = [
    "Introduction to Machine Learning Fundamentals",
    "Python Programming for Data Science",
    "Data Preprocessing and Feature Engineering",
    "Supervised Learning Algorithms",
    "Unsupervised Learning and Clustering",
    "Deep Learning with Neural Networks",
    "Model Evaluation and Validation",
    "Real-world Project Implementation"
  ];

  const benefits = [
    "Industry-recognized certification",
    "Hands-on project experience",
    "Networking with AI professionals",
    "Portfolio development",
    "Career guidance and mentorship",
    "Access to exclusive resources"
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <CodeIcon sx={{ fontSize: 60, color: '#041E42', mb: 2 }} />
        <Typography variant="h3" component="h1" sx={{ color: '#041E42', mb: 2, fontWeight: 'bold' }}>
          Machine Learning Bootcamp
        </Typography>
        <Chip 
          label="Certification Program" 
          color="success" 
          size="large"
          sx={{ mb: 2 }}
        />
        <Typography variant="h6" color="text.secondary" sx={{ mb: 3 }}>
          Master the fundamentals of machine learning and AI through hands-on projects
        </Typography>
      </Box>

      <Grid container spacing={4}>
        {/* Main Content */}
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 4, mb: 4 }}>
            <Typography variant="h4" component="h2" sx={{ color: '#041E42', mb: 3 }}>
              About the Program
            </Typography>
            <Typography variant="body1" sx={{ mb: 3 }}>
              The Machine Learning Bootcamp is a comprehensive certification program designed to prepare 
              Penn State students for the rapidly evolving field of artificial intelligence. This intensive 
              program combines theoretical knowledge with practical application, ensuring participants 
              develop the skills needed to use AI in traditional business and startup settings.
            </Typography>
            <Typography variant="body1" sx={{ mb: 3 }}>
              Through a combination of lectures, hands-on workshops, and real-world projects, students 
              will gain proficiency in machine learning algorithms, data preprocessing, model development, 
              and deployment strategies. The program is designed for students from both technical and 
              non-technical backgrounds who are passionate about AI innovation.
            </Typography>
          </Paper>

          {/* Curriculum */}
          <Paper sx={{ p: 4, mb: 4 }}>
            <Typography variant="h4" component="h2" sx={{ color: '#041E42', mb: 3 }}>
              Curriculum
            </Typography>
            <Grid container spacing={2}>
              {curriculum.map((topic, index) => (
                <Grid item xs={12} sm={6} key={index}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <AssignmentIcon sx={{ mr: 2, color: '#041E42' }} />
                    <Typography variant="body1">
                      {topic}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Paper>

          {/* Projects */}
          <Paper sx={{ p: 4 }}>
            <Typography variant="h4" component="h2" sx={{ color: '#041E42', mb: 3 }}>
              Hands-on Projects
            </Typography>
            <Typography variant="body1" sx={{ mb: 3 }}>
              Throughout the bootcamp, students will work on real-world projects that demonstrate 
              their understanding of machine learning concepts and their ability to apply them 
              to practical problems.
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Box sx={{ p: 3, backgroundColor: '#f8fafc', borderRadius: 2 }}>
                  <Typography variant="h6" sx={{ color: '#041E42', mb: 2 }}>
                    Predictive Analytics Project
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Build and deploy a machine learning model for business prediction
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box sx={{ p: 3, backgroundColor: '#f8fafc', borderRadius: 2 }}>
                  <Typography variant="h6" sx={{ color: '#041E42', mb: 2 }}>
                    Computer Vision Application
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Develop an image classification system using deep learning
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* Sidebar */}
        <Grid item xs={12} md={4}>
          {/* Program Details */}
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
                  secondary="8-12 weeks"
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <SchoolIcon sx={{ color: '#041E42' }} />
                </ListItemIcon>
                <ListItemText 
                  primary="Prerequisites" 
                  secondary="Basic programming knowledge"
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <GroupIcon sx={{ color: '#041E42' }} />
                </ListItemIcon>
                <ListItemText 
                  primary="Class Size" 
                  secondary="20-30 students"
                />
              </ListItem>
            </List>
          </Paper>

          {/* Benefits */}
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

          {/* CTA */}
          <Paper sx={{ p: 3, backgroundColor: '#041E42', color: 'white' }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Ready to Start Your AI Journey?
            </Typography>
            <Typography variant="body2" sx={{ mb: 3 }}>
              Join the next cohort and transform your career with AI skills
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

export default BootcampPage;
