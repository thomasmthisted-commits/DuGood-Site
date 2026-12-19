// Traducción al español de roteiros/16-sua-equipe.mjs (mismas escenas, mismo orden).
export default {
  serie: 'DuGood en la práctica',
  titulo: 'Tu equipo en el panel',
  subtitulo: 'Cada persona con el acceso adecuado, y todo registrado',
  cenas: [
    {
      fala: '¿Creció el equipo? Trae a cada persona al panel con el acceso adecuado, activa el código por correo y mira quién hizo qué.',
    },
    {
      etapa: '1 · Invita',
      tomadas: [
        { fala: 'En Configuración, Control de accesos, copia el enlace de registro y envíalo a quien vaya a usar el panel. La persona entra por el enlace y pide acceso.' },
        { fala: 'El pedido aparece aquí, para que lo apruebes o lo rechaces.' },
      ],
    },
    {
      etapa: '2 · Quién ve qué',
      tomadas: [
        { fala: 'Para cada persona, cada parte del menú queda sin acceso, solo para ver o para editar. Joana recauda y cuida a los donantes, pero no ve las finanzas.' },
        { fala: 'Quien solo se ocupa de los eventos ve solo los eventos. El administrador es uno solo, ve esta pantalla y puede pasarle la administración a otra persona.' },
      ],
    },
    {
      etapa: '3 · Seguridad y avisos',
      tomadas: [
        { fala: 'En Seguridad, activa el código por correo al entrar y, si quieres, exígelo a todo el equipo.' },
      ],
    },
    {
      etapa: '3 · Seguridad y avisos',
      tomadas: [
        { fala: 'En Notificaciones, elige cuándo recibir los avisos de donaciones e inscripciones: cada vez, en un resumen diario, semanal o mensual, o nunca.' },
      ],
    },
    {
      etapa: '4 · Auditoría',
      tomadas: [
        { fala: 'En la Auditoría queda todo lo que el equipo cambió en el panel: quién lo hizo, qué y cuándo, incluso lo que hizo la IA y quién lo permitió.' },
      ],
    },
    {
      lista: ['Enlace para el equipo', 'Acceso por parte del menú', 'Código por correo', 'Todo registrado'],
      fala: 'Enlace para el equipo, acceso por parte del menú, código por correo y todo registrado. Con esto, terminas la serie DuGood en la práctica. ¡Buen trabajo y buenas donaciones!',
    },
  ],
};
