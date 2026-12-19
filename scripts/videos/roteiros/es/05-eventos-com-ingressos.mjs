// Spanish translation of roteiros/05-eventos-com-ingressos.mjs (same scenes, same order).
export default {
  serie: 'DuGood en la práctica',
  titulo: 'Eventos con entradas',
  subtitulo: 'Arma el evento en cinco pasos y recibe a los inscritos con código QR',
  cenas: [
    { fala: 'Una cena, una carrera, un bazar: en DuGood, la entrada ya es la donación. Vamos a armar un evento de principio a fin.' },
    { etapa: '1 · Nuevo evento', tomadas: [
      { fala: 'En Eventos, haz clic en Nuevo evento. El borrador se abre al instante y el armado va en cinco pasos cortos.' },
    ] },
    { etapa: '2 · Armado en pasos', tomadas: [
      { fala: 'Primero, el evento: nombre, descripción, fecha, lugar y la foto. La fecha y la dirección también van en la entrada.' },
      { fala: 'Después, las entradas. Usa lotes: un lote promocional para quien se inscribe temprano, que cambia solo cuando se agota o en la fecha que elijas.' },
      { fala: 'En la inscripción, el nombre y el teléfono siempre se piden. Pide solo lo que el evento realmente necesita: cuantos menos campos, más gente termina.' },
      { fala: 'En la recaudación, la meta, quién paga la tarifa de la tarjeta o del Pix y los medios aceptados. DuGood no le cobra comisión a la institución.' },
      { fala: 'En la revisión, revisa cada paso, mira cómo queda la página y envíalo para aprobación. El equipo de DuGood avisa cuando el evento sale al aire.' },
    ] },
    { etapa: '3 · La inscripción', tomadas: [
      { fala: 'Al aire, la página del evento muestra la fecha, el lugar y el plazo. La persona se inscribe desde el celular, incluso sin cuenta en DuGood.' },
      { fala: 'Elige las entradas, completa los datos de cada inscrito y paga. La entrada con código QR llega por correo.' },
    ] },
    { etapa: '4 · Inscritos y portería', tomadas: [
      { fala: 'En la página del evento sigues lo recaudado, los inscritos y cuántos ya hicieron check-in.' },
      { fala: 'La lista de inscritos sale en hoja de cálculo o en PDF para la portería. El día del evento, el equipo escanea el código QR de cada entrada en Escanear entradas.' },
    ] },
    { fala: 'Lotes para quien se inscribe temprano, solo los datos que importan, la tarifa y los medios acordados y la portería con código QR. En el próximo video: comunicados para toda la base.', lista: ['Lotes para quien llega temprano', 'Solo los datos que importan', 'Tarifa y medios de pago', 'Portería con código QR'], proximo: 'Episodio 6 · Comunicados' },
  ],
  // Textos da tela e o que se digita
  textos: {
    // o passo do assistente (no menu, Captação tem o mesmo nome)
    "Arrecadação": { "seletor": "text=\"Recaudación\" >> nth=1" },
    "inscrever-se": "para inscribirte"
  },
};
