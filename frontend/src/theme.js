// src/theme.js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#42A5F5',  // Example color, customize this
    },
    secondary: {
      main: '#FF4081',  // Example color, customize this
    },
  },
  spacing: 4,  // Customize spacing (optional)
});

export default theme;
