# Diseño de Eskolaria

La fuente de verdad del diseño es el código: [`src/assets/main.css`](../src/assets/main.css) (portada) y [`src/assets/dia.css`](../src/assets/dia.css) ("Un día con Eskolaria"). Las dos hojas usan los mismos tokens con los mismos nombres. Si cambias un color o una medida, cámbialo en las dos.

## Archivo de Figma (desactualizado)

Archivo: https://www.figma.com/design/CNrB4NMhTOlaBldza0g0aH

> **Ojo:** el archivo de Figma y `landing-desktop.png` muestran el **diseño anterior**: tema oscuro, títulos en Bricolage Grotesque, el reloj "ahora mismo" y otras variables (`red-2`, `black`, `graphite`, `mist`, `paper`). El sitio actual es claro, usa solo Inter y tiene otras secciones. Toma el Figma como historial, no como referencia para construir.

![Diseño anterior de la landing (escritorio)](landing-desktop.png)

## Tokens actuales

Están definidos en el `:root` de cada hoja.

| Token | Valor | Uso |
|---|---|---|
| `--red` | `#FF0742` | Acento y llamadas a la acción |
| `--red-soft` | `#FFE3EB` | Rosa suave: botones secundarios, íconos, tarjetas destacadas |
| `--ink` | `#003746` | Petróleo: texto principal y fondos oscuros |
| `--ink-2` | `#3A3A3A` | Texto secundario |
| `--muted` | `#8A8A90` | Texto terciario, etiquetas |
| `--on-dark` | `#B8B8BE` | Texto secundario sobre petróleo |
| `--line` | `#E6E6E4` | Bordes |
| `--bone` | `#F2F2F0` | Superficies grises |
| `--white` | `#FFFFFF` | Fondo |
| `--green` | `#2EC08B` | Estados de éxito (pagado, en línea) |
| `--glow` | `0 0 4px 0 #FFE3EB` | Brillo de botones |
| `--ease` | `cubic-bezier(.2,.8,.2,1)` | Curva de todas las transiciones |
| `--max` | `1200px` | Ancho máximo del contenido |

## Tipografía

El sitio usa una sola familia, **Inter** (`--body`), que se carga desde Google Fonts en `index.html` y `dia.html`. Los títulos van en pesos ligeros con interletrado cerrado:

- Títulos de sección: peso 350, `letter-spacing: -.025em`.
- Bloque grande de la portada (`.mega`): peso 300.
- Cuerpo: peso 400. Botones y etiquetas: peso 500 a 600.

## Formas

- Botones, etiquetas y chips en forma de píldora (radio completo).
- Tarjetas con borde `--line` sobre fondo blanco o `--bone`.
- Las animaciones de scroll las aplica `src/lib/scrollFx.js`, que solo agrega clases. Con "reducir movimiento" activado no hay animaciones.

## Páginas y secciones

**Portada (`index.html`)**, en este orden: encabezado, portada (capturas reales del sistema y de la app), "Una escuela. Un sistema.", cifras, nosotros, portales, beneficios para familias, Eskolaria App, descarga la app, pagos y facturación, CRM, índice de módulos, cifras de la app, opiniones, paquetes, preguntas frecuentes, misión, contacto y pie de página.

**Un día con Eskolaria (`dia.html`)**: encabezado, línea del tiempo del día (de la entrada a la cena), llamada a pedir una demostración y pie de página.

## Archivos de esta carpeta

- `landing-desktop.png`: exportación del frame de Figma a 1x. Es el diseño anterior.
