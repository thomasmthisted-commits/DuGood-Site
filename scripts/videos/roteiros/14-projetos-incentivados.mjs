// Episódio 14 da série "DuGood na prática": projetos incentivados (dados fiscais, o projeto, o andamento de cada doação
// até o recibo e a pasta dos recibos). Nunca prometer dedução: o benefício segue as regras de cada lei. Formato no roteiro 01.
export default {
  id: '14-projetos-incentivados',
  serie: 'DuGood na prática',
  episodio: 14,
  titulo: 'Projetos incentivados',
  subtitulo: 'Da doação ao recibo, cada passo à vista',
  cenas: [
    {
      tipo: 'abertura',
      fala: 'Tem um projeto aprovado numa lei de incentivo, como a do Esporte? Na DuGood, você capta as doações e acompanha cada recibo, do começo ao fim.',
    },
    {
      tipo: 'tela', cenario: 'incentivos', url: '/OrganizationDashboard?view=fiscal.dados', etapa: '1 · Dados fiscais',
      tomadas: [
        {
          destaque: { texto: 'Dados para recibos de incentivo fiscal', caixa: true }, zoom: 1.4,
          fala: 'Comece pelos dados fiscais, em Configurações. É uma vez só: eles vão para os projetos e para todos os recibos.',
        },
        {
          antes: [{ texto: 'Dados para recibos de incentivo fiscal', esperar: 2000 }],
          zoom: 1.1,
          fala: 'Razão social, quem responde pela instituição e o tipo jurídico: confirme uma vez e todos os recibos saem com esses dados.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'incentivos', url: '/OrganizationDashboard?view=fiscal.projetos', etapa: '2 · O projeto',
      tomadas: [
        {
          destaque: { botao: 'Nova causa incentivada' }, clique: true, zoom: 1.5,
          fala: 'Em Incentivos fiscais, Projetos incentivados, clique em Nova causa incentivada e informe a lei e o número do projeto aprovado. A DuGood confere antes de pôr no ar.',
        },
        {
          destaque: { texto: 'Projeto Esporte Cidadão', caixa: true }, zoom: 1.35,
          fala: 'No ar, o projeto mostra o arrecadado e a meta, e daqui você manda novidades para quem doou.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'incentivos', url: '/OrganizationDashboard?view=fiscal.doacoes', etapa: '3 · Cada doação',
      tomadas: [
        {
          destaque: { texto: 'Carla Mendes', caixa: true }, zoom: 1.25,
          fala: 'Em Doações incentivadas, cada doação segue quatro passos: a doação, a assinatura do termo de compromisso, o registro na plataforma da lei e o recibo.',
        },
        {
          destaque: { texto: 'Diego Rocha', caixa: true }, zoom: 1.1,
          fala: 'O botão sempre mostra o próximo passo. Aqui, os dados de quem doou já estão prontos para o registro; feito o registro, é só confirmar.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'incentivos', url: '/OrganizationDashboard?view=fiscal.recibos', etapa: '4 · Recibos',
      tomadas: [
        {
          destaque: { texto: 'Projeto Esporte Cidadão', caixa: true }, zoom: 1.3,
          fala: 'Em Recibos ficam os recibos certificados, por projeto, para ver e baixar quando precisar. O benefício fiscal de quem doa segue as regras de cada lei.',
        },
      ],
    },
    {
      tipo: 'fecho',
      lista: ['Dados fiscais uma vez só', 'Projeto conferido pela DuGood', 'Cada doação passo a passo', 'Recibos sempre à mão'],
      proximo: 'Episódio 15 · Quadros e agentes',
      fala: 'Dados fiscais uma vez só, cada doação passo a passo e os recibos sempre à mão. No próximo episódio: quadros e agentes de IA.',
    },
  ],
};
