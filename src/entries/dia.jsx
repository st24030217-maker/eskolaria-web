import '../lib/movimiento';
import { createRoot } from 'react-dom/client';
import DiaPage from '../Pages/DiaPage';
import '../assets/main.css';
import '../assets/dia.css';

/* Sin StrictMode: las animaciones de scroll trabajan sobre el DOM ya dibujado
   y no deben inicializarse dos veces. */
createRoot(document.getElementById('root')).render(<DiaPage />);