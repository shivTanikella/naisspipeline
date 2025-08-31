import React from 'react';
import {
  Container,
  Typography,
  Grid,
  Box,
  Paper,
  Button
} from '@mui/material';
import {
  School as SchoolIcon,
  Code as CodeIcon,
  Leaderboard as LeaderboardIcon,
  Work as WorkIcon,
  EmojiEvents as ChallengeIcon
} from '@mui/icons-material';
import OpportunityCard from '../components/OpportunityCard';

const HomePage = () => {
  const opportunities = [
    {
      title: "Machine Learning Bootcamp",
      description: "A comprehensive certification program that prepares students to use AI in traditional business and startup settings. Learn practical machine learning skills through hands-on projects.",
      type: "Certification",
      duration: "8-12 weeks",
      requirements: "Basic programming knowledge",
      benefits: "Industry-recognized certification, hands-on projects, networking opportunities",
      route: "/bootcamp",
      icon: CodeIcon
    },
    {
      title: "Leadership Academy",
      description: "An annual leadership development program designed to cultivate the next generation of AI leaders. Develop essential leadership skills in the context of AI innovation.",
      type: "Leadership",
      duration: "Academic year",
      requirements: "Demonstrated interest in AI and leadership",
      benefits: "Leadership skills, mentorship, networking, project management experience",
      route: "/leadership",
      icon: LeaderboardIcon
    },
    {
      title: "Nittany AI Challenge",
      description: "A competitive program where students work on real-world AI problems through hands-on problem-solving, technical presentations, and pitch competitions.",
      type: "Competition",
      duration: "Semester-long",
      requirements: "Team formation, AI/ML interest",
      benefits: "Real-world experience, prizes, industry connections, presentation skills",
      route: "/challenge",
      icon: ChallengeIcon
    },
    {
      title: "Nittany AI Advance",
      description: "Internship opportunities that allow students to engage in out-of-classroom learning with industry partners and real-world applications.",
      type: "Internship",
      duration: "Summer/Fall/Spring",
      requirements: "Strong academic performance, relevant coursework",
      benefits: "Industry experience, professional development, potential job opportunities",
      route: "/advance",
      icon: WorkIcon
    }
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Hero Section */}
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <SchoolIcon sx={{ fontSize: 60, color: '#041E42', mb: 2 }} />
        <Typography variant="h3" component="h1" sx={{ color: '#041E42', mb: 2, fontWeight: 'bold' }}>
          Nittany AI Student Society
        </Typography>
        <Typography variant="h5" color="text.secondary" sx={{ mb: 3 }}>
          Shaping tomorrow's tech leaders through the real-world application of AI innovation
        </Typography>
        <Typography variant="body1" sx={{ maxWidth: 800, mx: 'auto', mb: 4 }}>
          We are a community of Penn State students from technical and non-technical backgrounds 
          who share a passion for innovation in AI and machine learning. Our society partners with 
          the Nittany AI Alliance to create opportunities for members to develop technology and 
          leadership skills.
        </Typography>
        <Button 
          variant="contained" 
          size="large"
          sx={{ 
            backgroundColor: '#041E42',
            '&:hover': { backgroundColor: '#1e3a8a' }
          }}
        >
          Join Our Community
        </Button>
      </Box>

      {/* Programs Overview */}
      <Box sx={{ mb: 6 }}>
        <Typography variant="h4" component="h2" sx={{ color: '#041E42', mb: 3, textAlign: 'center' }}>
          Our Programs & Opportunities
        </Typography>
        <Typography variant="body1" sx={{ textAlign: 'center', mb: 4, color: 'text.secondary' }}>
          Discover the various ways you can get involved and develop your skills in AI and leadership
        </Typography>
        
        <Grid container spacing={3}>
          {opportunities.map((opportunity, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <OpportunityCard {...opportunity} />
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Upcoming Events */}
      <Paper sx={{ p: 4, mb: 6, backgroundColor: '#f8fafc' }}>
        <Typography variant="h4" component="h2" sx={{ color: '#041E42', mb: 3 }}>
          Upcoming Events
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Box sx={{ p: 2, backgroundColor: 'white', borderRadius: 2 }}>
              <Typography variant="h6" sx={{ color: '#041E42', mb: 1 }}>
                IST Connections
              </Typography>
              <Typography variant="body2" color="text.secondary">
                August 27, 2025 • 10:00 AM - 2:00 PM
              </Typography>
              <Typography variant="body2" color="text.secondary">
                2nd Floor, Westgate Building
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box sx={{ p: 2, backgroundColor: 'white', borderRadius: 2 }}>
              <Typography variant="h6" sx={{ color: '#041E42', mb: 1 }}>
                Student Involvement Fair
              </Typography>
              <Typography variant="body2" color="text.secondary">
                September 3, 2025 • 12:00 PM - 6:00 PM
              </Typography>
              <Typography variant="body2" color="text.secondary">
                HUB Lawn
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box sx={{ p: 2, backgroundColor: 'white', borderRadius: 2 }}>
              <Typography variant="h6" sx={{ color: '#041E42', mb: 1 }}>
                AI Challenge Kick-off
              </Typography>
              <Typography variant="body2" color="text.secondary">
                September 4, 2025 • 6:00 PM - 8:00 PM
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Eric J. Barron Innovation Hub – Room 603
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* Contact Information */}
      <Paper sx={{ p: 4, backgroundColor: '#041E42', color: 'white' }}>
        <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
          Get in Touch
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Nittany AI Alliance
            </Typography>
            <Typography variant="body1" sx={{ mb: 1 }}>
              209A Eric J. Barron Innovation Hub
            </Typography>
            <Typography variant="body1" sx={{ mb: 1 }}>
              123 S. Burrowes Street
            </Typography>
            <Typography variant="body1" sx={{ mb: 1 }}>
              State College, PA 16801
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Contact Information
            </Typography>
            <Typography variant="body1" sx={{ mb: 1 }}>
              Phone: 814-867-4893
            </Typography>
            <Typography variant="body1" sx={{ mb: 1 }}>
              Email: nittanyai@psu.edu
            </Typography>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
};

export default HomePage;
