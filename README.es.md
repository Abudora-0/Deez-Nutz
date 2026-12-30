# Deez Nutz

[English](README.md) | [اردو](README.ur.md) | [हिन्दी](README.hi.md) | [العربية](README.ar.md) | **Español**

<img src="docs/logo.svg" alt="Deez Nutz logo" width="620">

Una biblioteca de memes, GIF y stickers con herramienta de subtítulos. Sin cuenta y sin marcas de agua.

**En línea:** https://deez-nutzz.vercel.app

| Gallery | Search | Caption studio |
| --- | --- | --- |
| ![Gallery](docs/shot-gallery.webp) | ![Search](docs/shot-search.webp) | ![Caption studio](docs/shot-caption.webp) |

## Qué hay en la biblioteca

Todas las fuentes son gratuitas.

| Pestaña | De dónde viene | Clave necesaria |
|---|---|---|
| Templates | Plantillas en blanco de imgflip y memegen.link | No |
| GIFs | GIF en tendencia y por búsqueda de Giphy | Clave gratuita de Giphy |
| Stickers | Emotes de 7TV, emojis animados Noto de Google y stickers de Giphy | No (los de Giphy sí) |
| Fresh | Publicaciones con imagen de una lista fija de subreddits de memes, mediante meme-api.com | No |

Cada elemento cita su fuente. "Load more" sigue cargando páginas y, si una fuente falla, las demás siguen funcionando. Lo que envían los usuarios se filtra con las marcas de cada fuente y una lista de palabras bloqueadas, que no puede detectarlo todo.

## Funciones

- Búsqueda en las fuentes, limitada a la pestaña actual
- Pon texto a una plantilla, a cualquier imagen del sitio o a una tuya. Todo ocurre en tu navegador y no se sube nada
- Descarga el archivo, copia la imagen, copia un enlace o markdown, o comparte
- Selecciona varios elementos y descárgalos en un zip
- Favoritos guardados en tu dispositivo
- Presentación a pantalla completa: flechas para avanzar, espacio para reproducir, `D` para descargar, `Esc` para cerrar
- Pulsa `K` para abrir la paleta de comandos
- Destacado diario, colores de acento, uso con teclado y menos movimiento

## Hecho con

Next.js 16, React 19, TypeScript, Tailwind CSS 4, Motion, Radix UI y cmdk, alojado en Vercel.

## Ejecutarlo en local

```bash
git clone https://github.com/Abudora-0/Deez-Nutz.git
cd Deez-Nutz
npm install
npm run dev
```

Abre http://localhost:3000. La única variable, opcional, va en `.env.local`:

```
GIPHY_API_KEY=your_free_key_from_developers.giphy.com
```

La estructura del proyecto y el despliegue están en [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) (en inglés).

## Contenido y derechos

Los contenidos pertenecen a sus autores. Este proyecto no los aloja ni se los atribuye. Si algo infringe tus derechos, abre una incidencia y se atenderá pronto.

## Contribuir y seguridad

Lee [CONTRIBUTING.md](CONTRIBUTING.md) y el [código de conducta](CODE_OF_CONDUCT.md) antes de abrir un pull request. Informa de los problemas de seguridad en privado, como se explica en [SECURITY.md](SECURITY.md).

## Licencia

Todos los derechos reservados. El código es público para que se pueda leer, pero no puedes copiarlo, modificarlo, redistribuirlo ni venderlo sin permiso por escrito. Consulta [LICENSE](LICENSE).
