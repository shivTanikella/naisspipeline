import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

// Components
import Navbar from './components/Navbar';
import Chatbot from './components/Chatbot';

// Pages
import HomePage from './pages/HomePage';
import BootcampPage from './pages/BootcampPage';
import LeadershipPage from './pages/LeadershipPage';
import ChallengePage from './pages/ChallengePage';
import AdvancePage from './pages/AdvancePage';

// Create theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#041E42', // Penn State Blue
    },
    secondary: {
      main: '#9c27b0',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <div className="App">
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/bootcamp" element={<BootcampPage />} />
            <Route path="/leadership" element={<LeadershipPage />} />
            <Route path="/challenge" element={<ChallengePage />} />
            <Route path="/advance" element={<AdvancePage />} />
          </Routes>
          <Chatbot />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
