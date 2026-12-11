# Portfolio — Raúl Lozano

Sitio estático bilingüe (ES/EN) con proyectos, premios, investigación, trayectoria y certificaciones. Hecho con [Astro](https://astro.build), sin frameworks de UI ni trackers.

## Desarrollo

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # genera dist/
```

## Dónde se edita cada cosa

| Contenido | Archivo |
| --- | --- |
| Perfil, cifras del hero, experiencia, educación | `src/data/profile.ts` |
| Premios, investigación, certificaciones, habilidades | `src/data/achievements.ts` |
| Proyectos (fichas, demos, galería) | `src/data/projects.ts` |
| Textos de la interfaz en ambos idiomas | `src/i18n/index.ts` |
| Capturas y videos | `public/media/<proyecto>/` |

Cada texto visible es un objeto `{ es, en }`. Un proyecto con `featured: true` aparece como tarjeta grande con su demo; el resto va en la lista filtrable. Con `confidential: true` la ficha muestra el aviso de proyecto anónimo.

### Tipos de demo

- `video`: MP4 corto, en marco de navegador, teléfono o sin marco. Se reproduce solo cuando está en pantalla.
- `slides`: varias capturas con fundido cruzado.
- `terminal`: líneas que aparecen una a una.
- `flow`: pregunta → pasos de agentes → respuesta.

## Herramientas

- `tools/capture-pliego.mjs`: graba la demo de Pliego desde su web pública (Playwright + screencast de Chrome).
- `tools/og.mjs`: regenera `public/og.png` con el sitio corriendo en local.

## Despliegue

`.github/workflows/deploy.yml` publica en GitHub Pages en cada push a `main` (activar Pages → *GitHub Actions* en el repo). `SITE` y `BASE` se toman de la configuración de Pages, así funciona tanto en `usuario.github.io/portfolio` como con dominio propio.
