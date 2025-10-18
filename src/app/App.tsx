import AppRouter from './routes/AppRouter'

import './styles/styles.css';

import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

const darkTheme = createTheme({
    palette: {
        mode: 'light'
    }
});

const App = () => {
    return (
        <ThemeProvider theme={darkTheme}>
            <CssBaseline />
            <AppRouter />
        </ThemeProvider>
    )
}

export default App