/* Paquetes y precios. Para cambiar un precio o una función, edita solo este archivo. */
export const paquetes = [
  {
    nombre: 'Eskolaria Estándar',
    corto: 'Estándar',
    precio: 15,
    descripcion: 'La solución completa para gestionar tu institución con eficiencia y control total.',
    funciones: [
      'Admisiones', 'Reinscripciones', 'Becas', 'Cobranza', 'Comunicación', 'Control escolar',
      'Control de extracurriculares', 'Tienda en línea', 'Control de eventos', 'CRM básico',
      'Configuración general', 'Parámetros personalizables', 'Estadísticos',
    ],
  },
  {
    nombre: 'Eskolaria Pro',
    corto: 'Pro',
    precio: 25,
    destacado: true,
    descripcion: 'Potencia tu escuela con herramientas avanzadas de inteligencia artificial y seguimiento especializado.',
    funciones: ['Funciones Estándar +', 'Psicoped', 'CRM Pro', 'Evaluaciones 360', 'Pickup de alumnos', 'Integración con IA'],
  },
];
