const story = {
  inicio: {
    title: 'El juego se vuelve real',
    image: '/imagenes/home.png',
    text: 'Mientras juegas en casa, una explosion aparece en la pantalla. De pronto, el control vibra y una nave cae cerca de la ciudad.',
    areas: [
      {
        label: 'Mirar la ventana',
        x: 45,
        y: 5,
        width: 35,
        height: 48,
        nextScene: 'espacio',
      },
      {
        label: 'Seguir jugando',
        x: 56,
        y: 44,
        width: 34,
        height: 42,
        nextScene: 'nave',
      },
    ],
  },
  espacio: {
    title: 'La nave perdida',
    image: '/imagenes/espacio.png',
    text: 'Sales disparado hacia el espacio. La nave flota delante de ti y la Tierra queda atras. Tienes que decidir si subes o regresas.',
    areas: [
      {
        label: 'Subir a la nave',
        x: 28,
        y: 8,
        width: 45,
        height: 34,
        nextScene: 'nave',
      },
      {
        label: 'Regresar a casa',
        x: 72,
        y: 42,
        width: 24,
        height: 45,
        nextScene: 'inicio',
      },
    ],
  },
  nave: {
    title: 'Dos puertas',
    image: '/imagenes/nave.png',
    text: 'Dentro de la nave hay dos puertas. Una dice HOME y parece segura. La otra dice BOSS y se escucha un ruido enorme al otro lado.',
    areas: [
      {
        label: 'Entrar por BOSS',
        x: 16,
        y: 14,
        width: 25,
        height: 60,
        nextScene: 'monstruo',
      },
      {
        label: 'Entrar por HOME',
        x: 56,
        y: 14,
        width: 26,
        height: 60,
        nextScene: 'inicio',
      },
    ],
  },
  monstruo: {
    title: 'El jefe tentacular',
    image: '/imagenes/monstruo.png',
    text: 'El monstruo aparece bloqueando el camino. Si eres valiente puedes enfrentarlo, pero tambien puedes escapar por donde viniste.',
    areas: [
      {
        label: 'Enfrentar al monstruo',
        x: 26,
        y: 10,
        width: 48,
        height: 65,
        nextScene: 'final',
      },
      {
        label: 'Escapar',
        x: 0,
        y: 0,
        width: 18,
        height: 35,
        nextScene: 'nave',
      },
    ],
  },
  final: {
    title: 'Victoria espacial',
    image: '/imagenes/espacio.png',
    text: 'Con una ultima jugada derrotas al monstruo y salvas la nave. Ahora el heroe puede volver a casa con una historia imposible de olvidar.',
    areas: [
      {
        label: 'Volver a empezar',
        x: 72,
        y: 42,
        width: 24,
        height: 45,
        nextScene: 'inicio',
      },
    ],
  },
};

export default story;
