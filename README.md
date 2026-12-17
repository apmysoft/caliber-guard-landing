# Caliber Guard · web

Web pública de [Caliber Guard](https://caliberguard.com), la app Android para coleccionistas de relojes. Está hecha con Astro y Tailwind CSS y se publica en Cloudflare Pages con cada push a `main`.

## Comandos

| Comando           | Qué hace                                    |
| :---------------- | :------------------------------------------ |
| `npm install`     | Instala las dependencias                    |
| `npm run dev`     | Servidor local en `http://localhost:4321`   |
| `npm run build`   | Genera la web estática en `dist/`           |
| `npm run preview` | Sirve `dist/` en local para revisarla       |

## Dónde se cambia cada cosa

| Qué                                          | Dónde                                   |
| :------------------------------------------- | :-------------------------------------- |
| Precios de Premium, valoración de Play, URL de Play y del hilo del foro | `src/config.ts` |
| Funciones de cada plan                       | `src/components/Plans.astro`            |
| Páginas por función (`/funciones/…`)         | `src/pages/funciones/`, plantilla en `src/layouts/FeaturePage.astro` y lista en `src/content/features.ts` |
| Preguntas frecuentes (página y datos estructurados) | `src/content/faq.ts`             |
| Novedades de cada versión (`/novedades/` y las tres últimas en la portada) | `src/content/changelog.json`, página en `src/pages/novedades.astro` |
| «Próximamente»                               | `src/components/Roadmap.astro`          |
| Título, descripción y datos estructurados de la portada | `src/pages/index.astro`      |
| Metadatos comunes, analítica y eventos       | `src/layouts/Layout.astro`              |
| Imagen para compartir en redes               | `public/og-image.jpg` (1200×630)        |
| Capturas de la app en la web                 | `src/assets/screens/` (1080 px de ancho, sin barras del sistema) |
| Capturas para Google Play                    | `store/google-play/` (no se publican en la web) |

Los precios y la valoración se escriben a mano: si cambian en Google Play, hay que actualizarlos en `src/config.ts`.

## Analítica

Google Analytics solo se carga si el visitante acepta las cookies. Eventos propios:

- `click_download_android`: clic en un enlace a Google Play, con la posición del botón (`hero`, `header`, `mini_cta`, `plans_free`, `plans_premium`, `novedades` y `feature_<página>` en las páginas por función).
- `click_forum_hdr`: clic en el hilo de Hablemos de Relojes (`hero`, `story`, `changelog`, `novedades`, `footer`).
- `cta_ios_click`: apertura de la lista de espera de iPhone. `cta_ios_form_submit`: solicitud aceptada por APMY Contact Hub; el alta se completa cuando la persona la confirma desde el correo, y eso no se mide aquí.

Los enlaces a Google Play se generan con `playUrl(posición)` (`src/config.ts`), que añade un `referrer` con `utm_source=caliberguard.com`, `utm_medium=web`, `utm_campaign=landing` y `utm_content=<posición>`. Las instalaciones aparecen en Play Console, en Adquisición de usuarios.

## Novedades de cada versión

Al publicar una versión de la app, añade su entrada en `src/content/changelog.json`: `version`, `date`, `isoDate` (sin ella sale en «Lo siguiente»), `description` (una línea para la portada) y `puntos`. Los puntos pueden reutilizar los textos de `assets/novedades.json` de la app, y llevan `funcion` cuando hay una página de esa función.

La app enlaza a la página de novedades con un ancla por versión:

```
https://caliberguard.com/novedades/?utm_source=app&utm_medium=novedades&utm_campaign=v1-3-2#v1-3-2
```

El ancla es la versión con guiones (`versionAnchor` en `src/content/changelog.ts`). No cambies su formato: las versiones publicadas de la app la llevan dentro.

## Hoja de ruta

El trabajo pendiente está en [`ROADMAP.md`](ROADMAP.md).
