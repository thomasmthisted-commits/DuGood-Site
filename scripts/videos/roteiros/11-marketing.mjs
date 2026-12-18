// Episódio 11 da série "DuGood na prática": o Marketing da ONG (o resultado em doações, conectar Google e Meta, as
// redes sociais e o Calendário de publicação). A ONG do vídeo ainda não conectou as contas: as páginas mostram a prévia
// com dados de exemplo, como no app. Formato das cenas no roteiro 01.
export default {
  id: '11-marketing',
  serie: 'DuGood na prática',
  episodio: 11,
  titulo: 'Marketing',
  subtitulo: 'O resultado da divulgação e o calendário das redes',
  cenas: [
    {
      tipo: 'abertura',
      fala: 'Divulgar bem é saber o que traz doações. Veja os números da sua instituição e organize as suas redes num calendário só.',
    },
    {
      tipo: 'tela', cenario: 'marketing', url: '/OrganizationDashboard?view=marketing.visao', etapa: '1 · Os números',
      tomadas: [
        {
          destaque: { area: { x: 292, y: 136, w: 1104, h: 206 } }, zoom: 1.35,
          fala: 'Em Marketing, Números, o Resumo começa pelo que importa: quanto foi arrecadado, quantas pessoas doaram, quantas pela primeira vez e quantas voltaram a doar.',
        },
        {
          destaque: { area: { x: 292, y: 360, w: 544, h: 316 } }, zoom: 1.4,
          fala: 'E mostra de onde vieram as doações: de uma campanha, de um comunicado ou direto. Assim você vê o que funciona.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'marketing', url: '/OrganizationDashboard?view=config.conexoes', etapa: '2 · Conecte as contas',
      tomadas: [
        {
          destaque: { area: { x: 508, y: 84, w: 768, h: 396 } }, zoom: 1.35,
          fala: 'Em Configurações, Google e Meta, conecte o Google Analytics, a busca do Google e o Instagram e o Facebook. É um botão, a sua conta e Permitir.',
        },
        {
          destaque: { area: { x: 508, y: 498, w: 768, h: 194 } }, zoom: 1.4,
          fala: 'Uma agência cuida das suas redes? Ela pode conectar. A DuGood só lê os números, e só publica o que a sua equipe pedir.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'marketing', url: '/OrganizationDashboard?view=marketing.redes', etapa: '3 · As redes',
      tomadas: [
        {
          destaque: { area: { x: 292, y: 340, w: 1104, h: 300 } }, zoom: 1.3,
          fala: 'Conectado, aparecem os seguidores, o alcance, as interações e as publicações que mais engajaram. Até lá, a página mostra uma prévia com dados de exemplo.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'marketing', url: '/OrganizationDashboard?view=marketing.publicacoes', etapa: '4 · O calendário',
      tomadas: [
        {
          destaque: { area: { x: 292, y: 150, w: 1104, h: 590 } }, zoom: 1.25,
          fala: 'No Calendário de publicação, planeje os posts do mês: cada um com a rede, o formato, o dia e a situação, de ideia a publicado.',
        },
        {
          antes: [{ texto: 'Depoimento da mãe de um aluno', esperar: 2500 }],
          destaque: { area: { x: 872, y: 20, w: 556, h: 500 } }, zoom: 1.35,
          fala: 'Escreva o texto, suba as imagens e escolha para onde o link leva. Com a Meta conectada, o post sai no Instagram ou no Facebook daqui mesmo, até sozinho no dia e horário.',
        },
      ],
    },
    {
      tipo: 'fecho',
      lista: ['Doações por origem', 'Google e Meta conectados', 'Posts planejados', 'Publicação no horário'],
      proximo: 'Episódio 12 · Relatórios e prestação de contas',
      fala: 'Veja de onde vêm as doações, conecte as suas contas e planeje os posts. No próximo vídeo: relatórios e prestação de contas.',
    },
  ],
};
