// Episódio 9 da série "DuGood na prática": sorteios (montar, sortear, conferir) e o leilão ao vivo dos eventos (lotes,
// lances pelo app e da sala, encerrar o lote e a cobrança na hora). Formato das cenas no roteiro 01.
export default {
  id: '09-sorteios-e-leilao',
  serie: 'DuGood na prática',
  episodio: 9,
  titulo: 'Sorteios e leilão ao vivo',
  subtitulo: 'Movimente a sua base e o seu evento, com tudo registrado',
  cenas: [
    {
      tipo: 'abertura',
      fala: 'Um sorteio entre quem doou, um leilão na noite do evento: duas formas de animar a sua base, com tudo feito e registrado pela DuGood.',
    },
    {
      tipo: 'tela', cenario: 'leilao', url: '/OrganizationDashboard?view=doadores.sorteios', etapa: '1 · Monte o sorteio',
      tomadas: [
        {
          destaque: { botao: 'Novo sorteio' }, clique: { botao: 'Novo sorteio' }, zoom: 1.6,
          fala: 'Em Marketing, Sorteios, clique em Novo sorteio.',
        },
        {
          antes: [{ botao: 'Novo sorteio', esperar: 2500 }],
          destaque: { area: { x: 292, y: 132, w: 1104, h: 410 } }, zoom: 1.3,
          fala: 'Dê um nome, cadastre os prêmios e escolha quem participa: quem doou para a instituição, para uma causa ou os inscritos de um evento.',
        },
        {
          destaque: { area: { x: 300, y: 640, w: 1104, h: 200 } }, zoom: 1.5,
          fala: 'Defina as chances: uma por pessoa, uma por doação ou uma a cada tantos reais. Antes de divulgar, confira as regras para sorteios ligados a doações.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'leilao', url: '/OrganizationDashboard?view=doadores.sorteios', etapa: '2 · Sorteie',
      tomadas: [
        {
          destaque: { area: { x: 292, y: 172, w: 1104, h: 142 } }, zoom: 1.4,
          fala: 'Salvo, o sorteio fica pronto. Na hora, sorteie um ganhador de cada vez, prêmio por prêmio, ou todos de uma vez.',
        },
        {
          antes: [{ texto: 'Kit de corrida na Corrida do Bem 5K', esperar: 1500 }],
          destaque: { area: { x: 292, y: 360, w: 1104, h: 340 } }, zoom: 1.3,
          fala: 'O sorteio é feito no servidor, e a lista de participantes fica guardada. Qualquer um pode conferir quem ganhou e como.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'leilao', url: '/OrganizationDashboard?view=eventos.leiloes', etapa: '3 · Prepare o leilão',
      tomadas: [
        {
          destaque: { botao: 'Novo leilão' }, zoom: 1.6,
          fala: 'Em Eventos, Leilões ao vivo, crie o leilão do seu evento e cadastre os lotes com o lance inicial e o incremento mínimo.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'leilao', url: '/OrganizationDashboard?view=eventos.leiloes&leilao=a1', etapa: '4 · Conduza ao vivo',
      tomadas: [
        {
          destaque: { area: { x: 292, y: 166, w: 1104, h: 490 } }, zoom: 1.3,
          fala: 'Na noite do evento, ponha no ar e abra um lote por vez. Os lances chegam pelo app, e o ranking aparece no telão.',
        },
        {
          destaque: { botao: 'Lance da sala' }, zoom: 1.7,
          fala: 'Quem está na sala sem o app levanta a mão: a equipe registra o lance aqui.',
        },
        {
          destaque: { botao: 'Encerrar lote' }, zoom: 1.7,
          fala: 'Quando o martelo bater, encerre o lote. O maior lance recebe a cobrança na hora, no Pix ou no cartão, e o valor vai inteiro para a instituição.',
        },
      ],
    },
    {
      tipo: 'fecho',
      lista: ['Prêmios e regras claras', 'Sorteio conferível', 'Um lote por vez', 'Cobrança na hora'],
      proximo: 'Episódio 10 · Voluntários',
      fala: 'Prêmios e regras claras, um sorteio que todos podem conferir, um lote por vez e a cobrança na hora. No próximo vídeo: os voluntários.',
    },
  ],
};
