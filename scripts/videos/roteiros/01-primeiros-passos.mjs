// Episódio 1 da série "DuGood na prática": os primeiros passos da ONG no painel.
// Cada cena "tela" tem tomadas: o print da tela real do app (dados fictícios), o que destacar, onde o cursor clica e a fala.
// Destaque: { texto } (o elemento com o texto), { botao } (botão pelo nome) ou { seletor }; "caixa: true" sobe até o
// cartão em volta do texto. "zoom" aproxima a câmera do destaque (1 = sem zoom).
export default {
  id: '01-primeiros-passos',
  serie: 'DuGood na prática',
  episodio: 1,
  titulo: 'Primeiros passos',
  subtitulo: 'Sua instituição pronta para receber doações',
  cenas: [
    {
      tipo: 'abertura',
      fala: 'Vamos deixar a sua instituição pronta para receber doações na DuGood. São poucos passos, e eu te mostro cada um.',
    },
    {
      tipo: 'tela', cenario: 'nova', url: '/OrganizationDashboard?view=geral', etapa: 'Visão geral',
      tomadas: [
        {
          destaque: { texto: 'Faltam 5 passos', caixa: true }, zoom: 1.25,
          fala: 'Assim que você entra no painel, a Visão geral mostra os primeiros passos. O próximo sempre aparece em destaque.',
        },
        {
          destaque: { botao: 'Completar' }, clique: true, zoom: 1.6,
          fala: 'Comece pelo perfil da instituição.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'pronta', url: '/OrganizationDashboard?view=instituicao.perfil', etapa: '1 · Perfil',
      tomadas: [
        {
          destaque: { area: { x: 540, y: 168, w: 420, h: 112 } }, zoom: 1.15,
          fala: 'O perfil é a página que o doador vê antes de doar. Use o logo em boa resolução e fotos reais dos projetos.',
        },
        {
          destaque: { area: { x: 530, y: 418, w: 860, h: 84 } }, zoom: 1.45,
          fala: 'Na descrição, conte em poucas linhas o que vocês fazem, para quem e onde. Números concretos passam confiança.',
        },
        {
          destaque: { texto: 'Ver perfil público' }, clique: true, zoom: 1.5,
          fala: 'Depois, confira em Ver perfil público como ficou.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'nova', url: '/OrganizationDashboard?view=financeiro.pagamentos', etapa: '2 · Recebimento',
      tomadas: [
        {
          destaque: { texto: 'Painel da Stripe', caixa: true }, clique: { botao: 'Concluir cadastro na Stripe' }, zoom: 1.35,
          fala: 'Em Recebimento, conecte a conta Stripe da instituição. É feito uma única vez, e é para lá que vão as doações.',
        },
        {
          destaque: { texto: 'Meios de pagamento aceitos', caixa: true, subir: 1 }, zoom: 1.1,
          fala: 'Aqui você também escolhe os meios de pagamento. A DuGood não cobra taxa: a instituição recebe cem por cento, e só a Stripe cobra a tarifa dela.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'nova', url: '/OrganizationDashboard?view=instituicao.documentos', etapa: '3 · Documentos',
      tomadas: [
        {
          destaque: { texto: 'Termo de Captação de Causa Comum', caixa: true }, clique: { botao: 'Assinar' }, zoom: 1.45,
          fala: 'Em Documentos, assine o Termo de Captação. É um termo único, que vale para todas as causas e eventos comuns.',
        },
        {
          destaque: { texto: 'Documentos da organização', caixa: true }, zoom: 1.2,
          fala: 'Logo abaixo, envie os documentos que ele pede. A validade das certidões entra sozinha, e com tudo em dia a análise fica mais rápida.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'vazia', url: '/OrganizationDashboard?view=causas', etapa: '4 · Primeira causa',
      tomadas: [
        {
          destaque: { botao: 'Nova causa' }, clique: true, zoom: 1.5,
          fala: 'Agora, a primeira causa. Clique em Nova causa.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'quase', url: '/OrganizationDashboard?view=causas&causa=rc1', etapa: '4 · Primeira causa',
      tomadas: [
        {
          destaque: { texto: 'Monte a sua causa', caixa: true }, zoom: 1.2,
          fala: 'O rascunho abre na hora, e você monta em três etapas: informações, configurações e publicação.',
        },
        {
          rolar: { texto: 'Nome e descrição', folga: 140 },
          destaque: { texto: 'Nome e descrição', caixa: true }, zoom: 1.3,
          fala: 'Use um título concreto, como reforço escolar para oitenta crianças. Conte o impacto em poucas linhas, com uma meta realista e fotos de verdade.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'enviada', url: '/OrganizationDashboard?view=causas&causa=rc1', etapa: '5 · Publicação',
      tomadas: [
        {
          destaque: { texto: 'Encerrada', caixa: true }, zoom: 1.35,
          fala: 'No fim, envie para aprovação. A causa fica em análise e, assim que a DuGood aprova, já vai ao ar. Aí é só divulgar o link.',
        },
      ],
    },
    {
      tipo: 'fecho',
      lista: ['Perfil completo', 'Recebimento conectado', 'Termo e documentos', 'Primeira causa no ar'],
      proximo: 'Episódio 2 · Uma causa que convence',
      fala: 'Pronto: perfil, recebimento, termo e a primeira causa. No próximo vídeo, como escrever uma causa que convence.',
    },
  ],
};
