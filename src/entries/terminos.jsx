import '../lib/movimiento';
import { createRoot } from 'react-dom/client';
import TermsPage from '../Pages/TermsPage';
import '../assets/main.css';
import '../assets/legal.css';

/* Sin StrictMode: las animaciones de scroll trabajan sobre el DOM ya dibujado
   y no deben inicializarse dos veces. */
createRoot(document.getElementById('root')).render(<TermsPage />);