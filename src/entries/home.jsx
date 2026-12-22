import '../lib/movimiento';
import { createRoot } from 'react-dom/client';
import HomePage from '../Pages/HomePage';
import '../assets/main.css';
import '../assets/recorrido.css';
import '../assets/ecosistema.css';

/* Sin StrictMode: las animaciones de scroll trabajan sobre el DOM ya dibujado
   y no deben inicializarse dos veces. */
createRoot(document.getElementById('root')).render(<HomePage />);