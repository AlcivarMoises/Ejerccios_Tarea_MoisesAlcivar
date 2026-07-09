# Cuento interactivo en React

Ejecuta el proyecto con:

```bash
npm install
npm run dev
```

## Donde van las imagenes

Pon las imagenes en `public/imagenes` con estos nombres:

- `img1.jpg`
- `img2.jpg`
- `img3.jpg`
- `img4.jpg`
- `img5.jpg`

Si usas PNG, cambia la ruta en `src/data/story.js`, por ejemplo:

```js
image: '/imagenes/img1.png'
```

## Donde se cambia la historia

Todo el cuento esta en `src/data/story.js`.

Cada escena tiene:

- `title`: titulo de la escena.
- `image`: imagen de fondo.
- `text`: texto de la historia.
- `areas`: recuadros rojos donde el usuario puede hacer clic.

Cada area usa porcentajes:

- `x`: posicion desde la izquierda.
- `y`: posicion desde arriba.
- `width`: ancho del recuadro.
- `height`: alto del recuadro.
- `nextScene`: escena a la que lleva.
