// Traducción al español de roteiros/13-conectar-ia.mjs (mismas escenas, mismo orden).
export default {
  serie: 'DuGood en la práctica',
  titulo: 'Conectar IA',
  subtitulo: 'Tu IA conociendo tu institución, contigo al mando',
  cenas: [
    {
      fala: '¿Ya usas Claude, ChatGPT o Gemini? Conecta tu IA a DuGood y pregunta sobre tus donaciones, los donantes y los eventos, contigo al mando.',
    },
    {
      etapa: '1 · Conecta',
      tomadas: [
        { fala: 'En Configuración, Conectar IA, haz clic en Conectar IA.' },
        { fala: 'Elige la app que usas: Claude, ChatGPT, Gemini, Cursor u otra. DuGood muestra sus pasos, con el enlace listo para pegar.' },
        { fala: 'Pega el enlace de DuGood en la app, entra con tu cuenta y haz clic en Permitir. La conexión nace solo leyendo, siempre dentro de lo que tú puedes ver en el panel.' },
      ],
    },
    {
      etapa: '2 · Las reglas',
      tomadas: [
        { fala: 'En Lo que la IA puede hacer, elige para cada parte del panel: leer, editar con permiso o editar sin pedir. Si quieres, deja que el equipo se conecte con las mismas reglas.' },
      ],
    },
    {
      etapa: '3 · Tú apruebas',
      tomadas: [
        { fala: 'Con editar con permiso, la IA hace un pedido, como crear una tarea, y solo se realiza cuando alguien del equipo lo aprueba aquí.' },
        { fala: 'Cada conexión aparece en el panel, con su último uso, y se puede desconectar en cualquier momento. La IA nunca envía mensajes a un donante por su cuenta.' },
      ],
    },
    {
      lista: ['Elige tu app', 'Empieza solo leyendo', 'Reglas por parte del panel', 'Tú apruebas los cambios'],
      proximo: 'Episodio 14 · Proyectos incentivados',
      fala: 'Elige tu app, empieza solo leyendo, ajusta las reglas y aprueba los cambios. En el próximo episodio: los proyectos incentivados.',
    },
  ],
};
