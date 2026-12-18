// Episódio 4 da série "DuGood na prática": a doação mensal (a receita mensal recorrente, a lista das mensais e os
// cancelamentos, como o doador escolhe doar todo mês e as mensagens automáticas da mensal). Formato das cenas no roteiro 01.
export default {
  id: '04-doacao-mensal',
  serie: 'DuGood na prática',
  episodio: 4,
  titulo: 'Doação mensal',
  subtitulo: 'A receita que se repete todo mês e como cuidar dela',
  cenas: [
    {
      tipo: 'abertura',
      fala: 'Quem doa todo mês dá previsibilidade para a sua instituição. Vamos ver como acompanhar e fazer crescer as doações mensais.',
    },
    {
      tipo: 'tela', cenario: 'pronta', url: '/OrganizationDashboard?view=doadores.lista', etapa: '1 · O número que importa',
      tomadas: [
        {
          destaque: { area: { x: 306, y: 186, w: 372, h: 86 } }, zoom: 1.6,
          fala: 'Em Doadores, o primeiro número da faixa verde é a receita mensal recorrente: a soma das doações mensais ativas. É ele que vocês querem ver crescer.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'pronta', url: '/OrganizationDashboard?view=doacoes&aba=mensais', etapa: '2 · Quem doa todo mês',
      tomadas: [
        {
          destaque: { area: { x: 290, y: 204, w: 1110, h: 82 } }, zoom: 1.3,
          fala: 'Em Doações, a aba Doações mensais mostra quantas pessoas doam todo mês, o total esperado por mês e a previsão para doze meses.',
        },
        {
          destaque: { area: { x: 290, y: 296, w: 1110, h: 380 } }, clique: { texto: 'Cancelamentos' }, zoom: 1.2,
          fala: 'Logo abaixo, cada doador mensal, desde quando doa, quantas cobranças já passaram e quanto já doou. Em Cancelamentos, veja quem parou.',
        },
      ],
    },
    {
      tipo: 'tela', tela: 'celular', perfil: 'doador', cenario: 'pronta', url: '/OrganizationProfile/org1?doar=1', endereco: 'dugood.com.br', etapa: '3 · Como o doador escolhe',
      tomadas: [
        {
          antes: [{ texto: 'R$50', exato: true, esperar: 600 }],
          destaque: { texto: 'Doar todo mês', caixa: true }, clique: { texto: 'Doar todo mês' }, zoom: 1.25,
          fala: 'Na página da instituição, quem doa escolhe o valor e pode marcar Doar todo mês. A cobrança é mensal, no cartão.',
        },
        {
          antes: [{ texto: 'Doar todo mês', esperar: 1200 }],
          destaque: { texto: 'Doar todo mês', caixa: true }, zoom: 1.25,
          fala: 'Peça um valor que caiba no mês da pessoa. Uma doação pequena que se repete vale mais do que uma grande que não volta.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'pronta', url: '/OrganizationDashboard?view=relacionamento&crm=reguas', etapa: '4 · Cuide de cada mensal',
      tomadas: [
        {
          antes: [{ seletor: '[role=switch]', nth: 3 }, { seletor: '[role=switch]', nth: 5 }, { seletor: '[role=switch]', nth: 2, esperar: 2500 }],
          destaque: { area: { x: 288, y: 190, w: 1112, h: 450 } }, zoom: 1.2,
          fala: 'Em Mensagens automáticas, ligue as três da mensal: boas-vindas a quem começa, um aviso quando a cobrança não passa e um obrigado a quem cancela, perguntando o motivo.',
        },
      ],
    },
    {
      tipo: 'fecho',
      lista: ['Acompanhe a receita mensal', 'Peça um valor que cabe no mês', 'Resolva a cobrança recusada', 'Entenda quem cancela'],
      proximo: 'Episódio 5 · Eventos com ingressos',
      fala: 'Acompanhe a receita mensal, peça um valor que cabe no mês, resolva logo a cobrança recusada e entenda quem cancela. No próximo vídeo: eventos com ingressos.',
    },
  ],
};
