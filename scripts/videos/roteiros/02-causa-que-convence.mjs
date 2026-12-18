// Episódio 2 da série "DuGood na prática": como montar uma causa que convence (título, história, fotos, meta,
// taxa de pagamento, como o doador vê e as atualizações para quem doou). Formato das cenas no roteiro 01.
export default {
  id: '02-causa-que-convence',
  serie: 'DuGood na prática',
  episodio: 2,
  titulo: 'Uma causa que convence',
  subtitulo: 'Título, história, fotos e meta que fazem a pessoa doar',
  cenas: [
    {
      tipo: 'abertura',
      fala: 'Uma boa causa faz a pessoa entender, em poucos segundos, o que muda com a doação dela. Vamos montar uma assim.',
    },
    {
      tipo: 'tela', cenario: 'pronta', url: '/OrganizationDashboard?view=causas&causa=c1', etapa: '1 · Título e história',
      tomadas: [
        {
          antes: [{ seletor: "[role=tab]:has-text('Informações')" }],
          destaque: { texto: 'Nome e descrição', caixa: true }, zoom: 1.4,
          fala: 'Na página da causa, a aba Informações guarda o que o doador lê. Comece pelo título: diga o que vai acontecer e para quem.',
        },
        {
          destaque: { texto: 'Nome e descrição', caixa: true }, clique: { texto: 'Editar' }, zoom: 1.4,
          fala: 'Reforço escolar para oitenta crianças diz muito mais do que ajude a educação. Na descrição, conte o problema, o que vocês vão fazer e o que a doação muda.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'pronta', url: '/OrganizationDashboard?view=causas&causa=c1', etapa: '2 · Fotos e meta',
      tomadas: [
        {
          antes: [{ seletor: "[role=tab]:has-text('Informações')" }],
          rolar: { texto: 'Fotos e vídeos', folga: 120 },
          destaque: { texto: 'Fotos e vídeos', caixa: true }, zoom: 1.35,
          fala: 'Use fotos reais, com gente e com o projeto acontecendo. A imagem principal aparece no topo da página e nos cartões.',
        },
        {
          rolar: { texto: 'Divulgação', folga: 160 },
          destaque: { texto: 'Divulgação', exato: true, caixa: true }, zoom: 1.4,
          fala: 'Em Divulgação, escolha a categoria e uma meta realista, com o ano. Uma meta possível dá vontade de ajudar a completar.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'pronta', url: '/OrganizationDashboard?view=causas&causa=c1', etapa: '3 · Taxa de pagamento',
      tomadas: [
        {
          antes: [{ seletor: "[role=tab]:has-text('Configurações')" }],
          rolar: { texto: 'Taxa de pagamento', folga: 160 },
          destaque: { texto: 'Taxa de pagamento', exato: true, caixa: true }, zoom: 1.35,
          fala: 'Na aba Configurações, a Taxa de pagamento define quem fica com a tarifa da Stripe: a instituição, o doador, ou o doador escolhe na hora de pagar.',
        },
      ],
    },
    {
      tipo: 'tela', tela: 'celular', perfil: 'doador', cenario: 'pronta', url: '/CauseDetail?id=c1', endereco: 'dugood.com.br', etapa: '4 · Como o doador vê',
      tomadas: [
        {
          destaque: { area: { x: 0, y: 0, w: 390, h: 400 } },
          fala: 'É assim que o doador vê: a foto, o título, quanto já foi arrecadado e quanto falta para a meta.',
        },
        {
          destaque: { botao: 'Doar Agora' }, clique: true,
          fala: 'Logo abaixo vem a sua história e o botão de doar. Com tudo claro, falta só um toque.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'pronta', url: '/OrganizationDashboard?view=causas&causa=c1', etapa: '5 · Atualizações',
      tomadas: [
        {
          destaque: { botao: 'Enviar atualização aos doadores' }, clique: true, zoom: 1.5,
          fala: 'Depois que a causa vai ao ar, conte o andamento para quem doou, em Enviar atualização aos doadores.',
        },
        {
          antes: [
            { botao: 'Enviar atualização aos doadores' },
            { digitar: { seletor: "input[placeholder^='Ex: Veja']", texto: '50 crianças já estão nas aulas de reforço!' }, esperar: 300 },
            { digitar: { seletor: "textarea[placeholder^='Conte aos doadores']", texto: 'Graças a vocês, a primeira turma começou nesta semana, com aulas de português e matemática e lanche todos os dias. Obrigado por fazer parte!' }, esperar: 600 },
          ],
          destaque: { seletor: "input[placeholder^='Ex: Veja']", caixa: true }, zoom: 1.15,
          fala: 'A mensagem chega por e-mail e no app. Quem vê o resultado da própria doação se sente parte do projeto.',
        },
      ],
    },
    {
      tipo: 'fecho',
      lista: ['Título concreto', 'História em três partes', 'Fotos reais e meta realista', 'Atualizações para quem doou'],
      proximo: 'Episódio 3 · Agradeça e cuide de quem doa',
      fala: 'Título concreto, história, fotos reais, meta possível e notícias para quem doou. No próximo vídeo: como agradecer e cuidar de quem doa.',
    },
  ],
};
