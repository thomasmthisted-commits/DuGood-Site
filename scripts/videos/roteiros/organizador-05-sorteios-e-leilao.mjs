// Série "DuGood para organizadores", episódio 5: sorteios entre os inscritos e o leilão ao vivo no evento.
export default {
  id: 'organizador-05-sorteios-e-leilao',
  serie: 'DuGood para organizadores',
  episodio: 5,
  perfil: 'organizador',
  titulo: 'Sorteios e leilão ao vivo',
  subtitulo: 'Mais emoção no evento, com tudo registrado',
  cenas: [
    {
      tipo: 'abertura',
      fala: 'Um sorteio de brindes, um leilão de prêmios doados: o seu evento ganha emoção, e a causa ganha mais.',
    },
    {
      tipo: 'tela', cenario: 'organizador', url: '/EventOrganizerDashboard?view=eventos.sorteios', etapa: '1 · Sorteios',
      tomadas: [
        {
          destaque: { texto: 'Brindes na largada', exato: true, caixa: true }, zoom: 1.35,
          fala: 'Em Sorteios, monte o sorteio de um evento: os prêmios, quantos ganhadores e quem participa. Cada inscrito concorre com o próprio nome.',
        },
        {
          destaque: { botao: 'Sortear o 1º ganhador' }, clique: true, zoom: 1.6,
          fala: 'Sorteie um ganhador de cada vez, no palco, ou todos de uma vez.',
        },
        {
          destaque: { texto: 'Sorteios realizados', exato: true, caixa: true, subir: 1 }, zoom: 1.35,
          fala: 'O resultado fica registrado com a lista de quem participou, e não se refaz: transparência para quem concorreu.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'organizadorLeilao', url: '/EventOrganizerDashboard?view=eventos.leiloes', etapa: '2 · Leilão ao vivo',
      tomadas: [
        {
          destaque: { texto: 'Leilão da Corrida do Bem', exato: true, caixa: true }, clique: true, zoom: 1.4,
          fala: 'Em Leilões ao vivo, cadastre os lotes e ponha o leilão no ar no dia do evento.',
        },
        {
          antes: [{ texto: 'Leilão da Corrida do Bem', exato: true, esperar: 3000 }],
          destaque: { area: { x: 292, y: 90, w: 1110, h: 520 } }, zoom: 1.1,
          fala: 'Você abre um lote por vez. O público dá lances pelo app, o ranking aparece no telão, e quem arremata paga na hora pelo app. O valor vai todo para a instituição.',
        },
      ],
    },
    {
      tipo: 'fecho',
      lista: ['Prêmios e ganhadores claros', 'Sorteio registrado', 'Um lote por vez', 'Pagamento na hora'],
      proximo: 'Episódio 6 · Financeiro e relatórios',
      fala: 'Prêmios claros, sorteio registrado, um lote por vez e o pagamento na hora. No próximo vídeo: o financeiro e os relatórios.',
    },
  ],
};
