# 🌋 ERUPCIÓN · App del campamento

> *Lo que llevas dentro no puede quedarse oculto.*

App web para el campamento ERUPCIÓN: control de puntos y equipos, juegos con marcador en vivo, trivia bíblica, ceremonia de selección de equipos ("La Voz del Monte") con narrador, y presentaciones animadas del marcador y del sistema de puntos.

Todo está en un solo archivo (`index.html`), sin dependencias ni servidor. **Funciona sin internet**: los datos se guardan en el navegador (`localStorage`) y la versión publicada se instala como app (PWA).

## Estructura

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La app completa (incluye los audios del narrador). |
| `sw.js` | Service worker: guarda la app para usarla sin conexión. |
| `manifest.webmanifest` + `icons/` | Permite instalarla en celular o computadora. |
| `render.yaml` | Configuración para publicarla en Render como sitio estático. |

## Publicar en Render

1. En [Render](https://dashboard.render.com) → **New → Blueprint**.
2. Conecta este repositorio (`erupcion`). Render lee `render.yaml` y crea el sitio estático.
3. Cada `git push` a `main` vuelve a publicar automáticamente.

## Usar sin internet en el campamento

1. Abre la URL de Render **una vez con internet** en el dispositivo que vas a usar.
2. Instálala: en Chrome/Edge, el ícono de instalar en la barra de direcciones; en iPhone, *Compartir → Agregar a inicio*.
3. Desde ahí funciona sin conexión.

> Los datos (puntos, equipos, juegos) viven en cada navegador. Para pasarlos de un dispositivo a otro usa **Ajustes → Exportar respaldo / Importar respaldo**.

## Actualizar la app

Cuando cambies `index.html`, sube también el número de `VERSION` en `sw.js` (por ejemplo `erupcion-v2`) para que los dispositivos instalados descarguen la nueva versión.
