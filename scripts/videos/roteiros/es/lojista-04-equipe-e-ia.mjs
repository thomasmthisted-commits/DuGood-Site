// Traducción al español de roteiros/lojista-04-equipe-e-ia.mjs (mismas escenas, mismo orden).
export default {
  serie: 'DuGood para comercios',
  titulo: 'Equipo e IA',
  subtitulo: 'El mostrador validando, y tú con el resto',
  cenas: [
    { fala: 'Quien está en el mostrador solo necesita validar los beneficios. Trae al equipo de la tienda al panel con el acceso adecuado y conecta tu IA.' },
    {
      etapa: '1 · El equipo',
      tomadas: [
        { fala: 'En Configuración, Control de accesos, manda el enlace de registro a tu equipo y aprueba aquí cada solicitud de acceso.' },
        { fala: 'Para cada persona, cada parte del menú queda sin acceso, solo para ver o para editar. Ana valida los beneficios en el mostrador, sin tocar el perfil de la tienda.' },
      ],
    },
    {
      etapa: '2 · Auditoría',
      tomadas: [
        { fala: 'En la Auditoría queda todo lo que el equipo cambió en el panel: quién lo hizo, qué y cuándo.' },
      ],
    },
    {
      etapa: '3 · Conectar IA',
      tomadas: [
        { fala: 'En Conectar IA, elige la app que usas, como Claude, ChatGPT o Gemini, y sigue los pasos con el enlace listo.' },
        { fala: 'Empieza solo leyendo tus beneficios y clientes. Si quieres, déjala pausar o activar un beneficio, pidiendo tu aprobación.' },
      ],
    },
    {
      fala: 'Un equipo con el acceso adecuado, todo registrado y tu IA ayudando en la tienda. Este fue el último episodio: gracias por ser parte de DuGood.',
      lista: ['Enlace para el equipo', 'Acceso por parte del menú', 'Todo registrado', 'Tu IA ayudando'],
    },
  ],
};
