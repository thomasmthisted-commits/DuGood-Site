// Episódio 16 da série "DuGood na prática": a equipe no painel (Controle de acessos por parte do menu, Segurança,
// Notificações e Auditoria). Último episódio da série. Formato no roteiro 01.
export default {
  id: '16-sua-equipe',
  serie: 'DuGood na prática',
  episodio: 16,
  titulo: 'Sua equipe no painel',
  subtitulo: 'Cada pessoa com o acesso certo, e tudo registrado',
  cenas: [
    {
      tipo: 'abertura',
      fala: 'A equipe cresceu? Traga cada pessoa para o painel com o acesso certo, ligue o código por e-mail e veja quem fez o quê.',
    },
    {
      tipo: 'tela', cenario: 'equipe', url: '/OrganizationDashboard?view=acessos', etapa: '1 · Convide',
      tomadas: [
        {
          destaque: { area: { x: 508, y: 84, w: 888, h: 180 } }, zoom: 1.35,
          fala: 'Em Configurações, Controle de acessos, copie o link de cadastro e mande para quem vai usar o painel. A pessoa entra pelo link e pede acesso.',
        },
        {
          destaque: { area: { x: 533, y: 440, w: 838, h: 68 } }, zoom: 1.4,
          fala: 'O pedido aparece aqui, para você aprovar ou recusar.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'equipe', url: '/OrganizationDashboard?view=acessos', etapa: '2 · Quem vê o quê',
      tomadas: [
        {
          destaque: { area: { x: 533, y: 516, w: 838, h: 262 } },
          fala: 'Para cada pessoa, cada parte do menu fica sem acesso, só para ver ou para editar. A Joana capta e cuida dos doadores, mas não vê o financeiro.',
          zoom: 1.3,
        },
        {
          destaque: { area: { x: 533, y: 380, w: 838, h: 520 } },
          fala: 'Quem só cuida dos eventos vê só os eventos. O administrador é um só, vê esta tela e pode passar a administração para outra pessoa.',
          zoom: 1.05,
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'equipe', url: '/OrganizationDashboard?view=config.seguranca', etapa: '3 · Segurança e avisos',
      tomadas: [
        {
          destaque: { texto: 'Exigir de toda a equipe', caixa: true }, zoom: 1.4,
          fala: 'Em Segurança, ligue o código por e-mail ao entrar e, se quiser, exija de toda a equipe.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'equipe', url: '/OrganizationDashboard?view=config.notificacoes', etapa: '3 · Segurança e avisos',
      tomadas: [
        {
          destaque: { area: { x: 508, y: 84, w: 672, h: 590 } }, zoom: 1.15,
          fala: 'Em Notificações, escolha quando receber os avisos de doações e inscrições: a cada vez, num resumo diário, semanal ou mensal, ou nunca.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'equipe', url: '/OrganizationDashboard?view=config.historico', etapa: '4 · Auditoria',
      tomadas: [
        {
          fala: 'Na Auditoria fica tudo o que a equipe mudou no painel: quem fez, o quê e quando, inclusive o que a IA fez e quem permitiu.',
          zoom: 1.15,
        },
      ],
    },
    {
      tipo: 'fecho',
      lista: ['Link para a equipe', 'Acesso por parte do menu', 'Código por e-mail', 'Tudo registrado'],
      fala: 'Link para a equipe, acesso por parte do menu, código por e-mail e tudo registrado. Com isso, você fecha a série DuGood na prática. Bom trabalho e boas doações!',
    },
  ],
};
