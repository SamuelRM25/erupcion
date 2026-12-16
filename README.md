# 🌋 ERUPCIÓN · App del campamento

> *Lo que llevas dentro no puede quedarse oculto.*

App web para el campamento ERUPCIÓN: control de puntos y equipos, juegos con marcador en vivo, trivia bíblica, ceremonia de selección de equipos ("La Voz del Monte") con narrador, y presentaciones animadas del marcador y del sistema de puntos.

Todo está en un solo archivo (`index.html`), sin dependencias ni servidor. **Funciona sin internet**: los datos se guardan en el navegador (`localStorage`) y la versión publicada se instala como app (PWA).

## 📱 Control desde el teléfono

Controla todo lo que dice la voz (ceremonia, presentaciones, mensajes, texto libre y el botón de detener) desde tu teléfono.

- **Sin internet (en el campamento):** doble clic en `Iniciar ERUPCION.command` (necesita Node.js una sola vez: `brew install node`). Se abre la app en `http://localhost:8080`. En la pestaña **🎙 Voz** aparece un **código QR**: escanéalo con el teléfono. El teléfono debe estar en la misma red Wi-Fi que la laptop (o la laptop conectada al hotspot del teléfono).
- **Con internet:** abre la app desde Render; el QR apunta a la misma dirección.
- La conexión usa un **código de sala** de 4 dígitos para que nadie más pueda controlarla.

> Los datos se guardan por dirección: la app abierta como archivo, en `localhost` y en Render tienen datos separados. Para pasarlos usa **Ajustes → Exportar / Importar respaldo**.

## 📺 Pantalla externa (el asistente)

La esfera puede vivir siempre encendida en el proyector o en una segunda pantalla:

1. En la app, botón **📺 Pantalla externa** (arriba a la derecha).
2. Se abre una ventana aparte: arrástrala a la pantalla del proyector (en Chrome/Edge con permiso de *gestión de ventanas* se envía sola) y **haz clic en ella** para encender imagen y sonido. `F` o doble clic = pantalla completa.
3. En reposo, la esfera respira, mira a los lados, lanza ondas, cambia de color y dice frases al azar (se puede desactivar en la pestaña **Voz**).
4. Todo lo que se lance desde la app principal (ceremonia, presentar marcadores, sistema de puntos, mensajes, texto libre) se muestra y se escucha en esa pantalla. Los resultados se guardan en la app principal.

## Estructura

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La app completa (incluye los audios del narrador). |
| `sw.js` | Service worker: guarda la app para usarla sin conexión. |
| `manifest.webmanifest` + `icons/` | Permite instalarla en celular o computadora. |
| `server.js` | Servidor mínimo sin dependencias: sirve la app y conecta el teléfono con la laptop. |
| `Iniciar ERUPCION.command` | Doble clic en la Mac para iniciar el servidor sin internet. |
| `render.yaml` | Configuración para publicarla en Render como servicio web Node (plan gratuito). |

## Publicar en Render

1. En [Render](https://dashboard.render.com) → **New → Blueprint**.
2. Conecta este repositorio (`erupcion`). Render lee `render.yaml` y crea el servicio web (Node, plan gratuito).
3. Cada `git push` a `main` vuelve a publicar automáticamente.

## Usar sin internet en el campamento

1. Abre la URL de Render **una vez con internet** en el dispositivo que vas a usar.
2. Instálala: en Chrome/Edge, el ícono de instalar en la barra de direcciones; en iPhone, *Compartir → Agregar a inicio*.
3. Desde ahí funciona sin conexión.

> Los datos (puntos, equipos, juegos) viven en cada navegador. Para pasarlos de un dispositivo a otro usa **Ajustes → Exportar respaldo / Importar respaldo**.

## Actualizar la app

Cuando cambies `index.html`, sube también el número de `VERSION` en `sw.js` (por ejemplo `erupcion-v2`) para que los dispositivos instalados descarguen la nueva versión.
