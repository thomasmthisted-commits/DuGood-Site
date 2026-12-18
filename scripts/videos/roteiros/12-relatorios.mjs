// Episódio 12 da série "DuGood na prática": relatórios e prestação de contas (as doações recebidas, o extrato da conta
// Stripe, o relatório mensal em PDF e a base de doadores em planilha). Formato das cenas no roteiro 01.
export default {
  id: '12-relatorios',
  serie: 'DuGood na prática',
  episodio: 12,
  titulo: 'Relatórios e prestação de contas',
  subtitulo: 'Mostre com clareza o que entrou e para onde foi',
  cenas: [
    {
      tipo: 'abertura',
      fala: 'Prestar contas com clareza faz quem doa voltar. Veja onde estão as doações, o extrato, o relatório do mês e a planilha dos doadores.',
    },
    {
      tipo: 'tela', cenario: 'pronta', url: '/OrganizationDashboard?view=doacoes', etapa: '1 · As doações',
      tomadas: [
        {
          destaque: { area: { x: 292, y: 196, w: 1104, h: 96 } }, zoom: 1.4,
          fala: 'Em Captação, Doações, está tudo o que a instituição recebeu: causas, eventos, doações direto à ONG, projetos incentivados e leilões.',
        },
        {
          destaque: { area: { x: 292, y: 324, w: 1104, h: 122 } }, zoom: 1.45,
          fala: 'Filtre pela origem, por única ou mensal e pelo período, e exporte a planilha para a sua contabilidade.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'pronta', url: '/OrganizationDashboard?view=financeiro.extrato', etapa: '2 · O extrato',
      tomadas: [
        {
          destaque: { area: { x: 292, y: 96, w: 1104, h: 226 } }, zoom: 1.35,
          fala: 'Em Financeiro, Extrato, veja o saldo da sua conta Stripe, o que ainda está para liberar e os próximos repasses para o banco.',
        },
        {
          destaque: { area: { x: 292, y: 400, w: 1104, h: 120 } }, zoom: 1.4,
          fala: 'Logo abaixo, as entradas, as tarifas da Stripe, o líquido recebido e os repasses. A DuGood não cobra taxa: só a Stripe cobra as tarifas dela.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'pronta', url: '/OrganizationDashboard?view=relatorios', etapa: '3 · O relatório do mês',
      tomadas: [
        {
          destaque: { area: { x: 292, y: 236, w: 672, h: 114 } }, zoom: 1.5,
          fala: 'Em Relatórios mensais, escolha o mês e gere o PDF com o resumo: quanto a instituição captou, de onde veio e em quais causas e eventos. Ele sai em português, inglês ou espanhol.',
        },
        {
          destaque: { area: { x: 292, y: 360, w: 672, h: 364 } }, zoom: 1.4,
          fala: 'Todo mês encerrado fica guardado no histórico. É o documento para o conselho, os parceiros e quem apoia a instituição.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'pronta', url: '/OrganizationDashboard?view=doadores.lista&aba=base', etapa: '4 · A base de doadores',
      tomadas: [
        {
          destaque: { botao: 'Planilha (CSV)' }, zoom: 1.7,
          fala: 'E em Doadores, baixe a planilha com quem doou, quanto e quando. Assim você agradece, presta contas e planeja a próxima campanha.',
        },
      ],
    },
    {
      tipo: 'fecho',
      lista: ['Todas as doações', 'Extrato e repasses', 'Relatório do mês em PDF', 'Planilha dos doadores'],
      proximo: 'Episódio 13 · Conectar IA',
      fala: 'As doações, o extrato, o relatório do mês e a planilha: a prestação de contas pronta. No próximo vídeo: conectar a inteligência artificial à sua instituição.',
    },
  ],
};
