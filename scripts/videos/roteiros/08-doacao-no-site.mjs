// Episódio 8 da série "DuGood na prática": a doação no site da ONG (fichas de doação, o editor com a prévia, a página
// completa e a ficha como quem doa vê no site). Formato das cenas no roteiro 01.
export default {
  id: '08-doacao-no-site',
  serie: 'DuGood na prática',
  episodio: 8,
  titulo: 'Doação no site da ONG',
  subtitulo: 'Receba doações no seu site, sem ninguém sair dele',
  cenas: [
    {
      tipo: 'abertura',
      fala: 'Quem visita o site da sua instituição pode doar ali mesmo, sem sair dele. Veja como montar a ficha de doação e colar no site.',
    },
    {
      tipo: 'tela', cenario: 'site', url: '/OrganizationDashboard?view=instituicao.widget', etapa: '1 · Monte a ficha',
      tomadas: [
        {
          destaque: { area: { x: 512, y: 222, w: 884, h: 132 } }, zoom: 1.4,
          fala: 'Em Configurações, Conecte ao seu site, ficam as fichas de doação. Você pode ter várias: uma para a instituição, outra para cada campanha.',
        },
        {
          antes: [{ texto: 'Editar', esperar: 5000 }],
          destaque: { area: { x: 512, y: 170, w: 424, h: 720 } }, zoom: 1.3,
          fala: 'Escolha para onde vai a doação, se é única ou mensal, os valores com o que cada um faz na prática, os meios de pagamento e os dados que você quer pedir.',
        },
        {
          destaque: { area: { x: 960, y: 160, w: 436, h: 730 } }, zoom: 1.3,
          fala: 'Ao lado, a prévia mostra a ficha como vai ficar no seu site. Textos, cores e imagem também se ajustam aqui. Salvou, muda no site na hora.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'site', url: '/OrganizationDashboard?view=instituicao.widget&aba=pagina', etapa: '2 · Ou a página inteira',
      tomadas: [
        {
          destaque: { area: { x: 932, y: 170, w: 464, h: 660 } }, zoom: 1.3,
          fala: 'Quer mais? Em Página completa, a página da instituição entra no seu site, com os números, as causas, os eventos e as fotos. Cada causa abre a ficha dela.',
        },
        {
          destaque: { area: { x: 1270, y: 168, w: 130, h: 34 } }, zoom: 1.8,
          fala: 'Copie o código e cole no site, como um vídeo do YouTube. Quem cuida do site faz isso em poucos minutos.',
        },
      ],
    },
    {
      tipo: 'tela', tela: 'celular', perfil: 'doador', cenario: 'site', url: '/embed/doar?ficha=f1', endereco: 'institutoexemplo.org', etapa: '3 · Quem doa',
      tomadas: [
        {
          destaque: { botao: 'Quero doar' },
          fala: 'No site, a pessoa escolhe o valor, o Pix ou o cartão, e paga ali mesmo. A doação entra no seu painel e na base de doadores, como as do app.',
        },
      ],
    },
    {
      tipo: 'fecho',
      lista: ['Uma ficha por campanha', 'Valores que contam o impacto', 'Confira na prévia', 'Copie e cole no site'],
      proximo: 'Episódio 9 · Sorteios e leilão ao vivo',
      fala: 'Uma ficha para cada campanha, valores que mostram o impacto, a prévia antes de salvar e o código no site. No próximo vídeo: sorteios e leilão ao vivo.',
    },
  ],
};
