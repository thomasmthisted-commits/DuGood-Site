// Traducción al español de roteiros/organizador-04-inscritos-e-portaria.mjs (mismas escenas, mismo orden).
export default {
  serie: 'DuGood para organizadores',
  titulo: 'Inscritos y control de acceso',
  subtitulo: 'La lista, los avisos y la entrada con código QR',
  cenas: [
    { fala: 'El evento está en línea y llegan las inscripciones. Veamos cómo seguir todo y recibir al público el día del evento.' },
    {
      etapa: '1 · Los inscritos',
      tomadas: [
        { fala: 'En la página del evento sigues lo recaudado, los inscritos y cuántos ya hicieron check-in.' },
        { fala: 'La lista muestra a cada inscrito, con su equipo y si ya llegó. Busca, filtra y descárgala en hoja de cálculo o en PDF para la entrada.' },
        { fala: '¿Quieres incluir a alguien a mano, como una cortesía? Agrega el inscrito: con el correo, recibe la entrada con código QR.' },
      ],
    },
    {
      etapa: '2 · Avisos y equipo',
      tomadas: [
        { fala: 'Para avisar a todos, como el horario de largada o el retiro del kit, usa Enviar actualización a los inscritos, por correo y notificación en la app.' },
        { fala: 'En la pestaña Staff, manda el enlace a tu equipo de la entrada. Tú apruebas quién entra, y cada uno solo ve la lista y confirma las llegadas.' },
      ],
    },
    {
      etapa: '3 · El control de acceso',
      tomadas: [
        { fala: 'El día del evento, abre Escanear entradas en el celular y apunta al código QR. Cada entrada vale una vez: la app avisa si ya se usó o si fue cancelada.' },
      ],
    },
    {
      fala: 'La lista siempre actualizada, cortesías a mano, avisos para todos y la entrada con código QR. En el próximo video: sorteos y subasta en vivo.',
      lista: ['Lista siempre actualizada', 'Cortesías a mano', 'Avisos para todos', 'Entrada con código QR'],
      proximo: 'Episodio 5 · Sorteos y subasta en vivo',
    },
  ],
};
