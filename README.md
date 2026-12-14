# Eskolaria · sitio web

Landing de Eskolaria hecha con **React + Vite**, la misma base que Eskolaria-Landing.

## Correr en local

```bash
npm install
npm run dev      # http://localhost:5173
```

Otros comandos:

- `npm run build`: genera el sitio listo para publicar en `dist/`.
- `npm run preview`: sirve `dist/` para revisarlo antes de publicar.
- `npm run lint`: revisa el código.

## Páginas

Es un sitio de varias páginas. Cada HTML de la raíz tiene su propia entrada de React, así que las direcciones no cambian:

| Dirección | Página | Archivo |
|---|---|---|
| `/` | Portada | `src/Pages/HomePage.jsx` |
| `/dia.html` | Un día con Eskolaria | `src/Pages/DiaPage.jsx` |
| `/privacidad.html` | Aviso de privacidad | `src/Pages/PrivacyPage.jsx` |
| `/terminos.html` | Términos y condiciones | `src/Pages/TermsPage.jsx` |

## Dónde está cada cosa

```
public/assets/      imágenes, logos y capturas (se sirven tal cual en /assets/...)
src/Components/     secciones de cada página (Home/ y Dia/)
src/Data/           contenido editable: paquetes, preguntas, opiniones, módulos, notificaciones
src/Layout/         marco de las páginas legales
src/lib/            animaciones de scroll, encabezado, menú
src/assets/         estilos de cada página
```

Para cambiar un precio, una pregunta frecuente o una opinión, edita el archivo de `src/Data/`. No hace falta tocar el HTML.

## Animaciones de scroll

Cada página declara sus animaciones en una lista `FX` (por ejemplo, en `HomePage.jsx`) con el formato `[selector, efecto, retraso, tramo]`. Los efectos (`rise`, `l`, `r`, `flip`, `pop`, ...) están en el CSS y el motor está en `src/lib/scrollFx.js`. Cada bloque termina de aparecer cuando llega a la mitad de la pantalla. Para que aparezca antes o después, cambia `RANGE` en ese archivo.
