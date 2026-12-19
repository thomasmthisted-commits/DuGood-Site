// Série "DuGood para organizadores", episódio 3: os dois modelos (100% para uma instituição ou a venda em seu nome com
// uma parte para até cinco), quanto fica de cada venda (com os 5% da DuGood) e o repasse às instituições.
export default {
  id: 'organizador-03-para-onde-vai-o-dinheiro',
  serie: 'DuGood para organizadores',
  episodio: 3,
  perfil: 'organizador',
  titulo: 'Para onde vai o dinheiro',
  subtitulo: 'Dois jeitos de vender, e você vê quanto fica de cada venda',
  cenas: [
    {
      tipo: 'abertura',
      fala: 'Quanto vai para a causa e quanto fica com você? Na DuGood, isso fica claro antes de vender o primeiro ingresso.',
    },
    {
      tipo: 'tela', cenario: 'organizador', url: '/EventOrganizerDashboard?view=eventos&evento=d1', etapa: 'Os dois modelos',
      tomadas: [
        {
          antes: [{ texto: 'Para onde vai o dinheiro', exato: true, esperar: 3000 }],
          destaque: { texto: '100% para uma instituição', exato: true, caixa: true }, zoom: 1.4,
          fala: 'No passo Para onde vai o dinheiro, há dois jeitos. Com 100% para uma instituição, tudo o que os participantes pagam vai direto para ela: ideal para eventos beneficentes.',
        },
        {
          destaque: { texto: 'Uma parte para instituições', exato: true, caixa: true }, zoom: 1.4,
          fala: 'Ou você vende em seu nome: o dinheiro cai na sua conta e uma parte de cada venda vai para até cinco instituições.',
        },
        {
          rolar: { texto: 'Contribuição social', folga: 30 },
          destaque: { area: { x: 313, y: 9, w: 1062, h: 440 } }, zoom: 1.15,
          fala: 'Escolha as instituições e o percentual de cada uma. Em todo ingresso e produto, as instituições recebem juntas pelo menos 2%, e dá para dar mais a itens escolhidos.',
        },
        {
          rolar: { texto: 'Quanto fica de cada venda', folga: 30 },
          destaque: { texto: 'Quanto fica de cada venda', exato: true, caixa: true }, zoom: 1.15,
          fala: 'Em Quanto fica de cada venda, cada item mostra a parte das instituições, os 5% da DuGood e quanto fica para você. A tarifa do cartão ou do Pix vai por cima, para quem compra.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'organizador', url: '/EventOrganizerDashboard?view=financeiro.extrato', etapa: 'O repasse às instituições',
      tomadas: [
        {
          rolar: { texto: 'Contribuições sociais', folga: 200 },
          destaque: { texto: 'Contribuições sociais', exato: true, caixa: true }, zoom: 1.3,
          fala: 'A cada venda, a DuGood separa a parte das instituições e repassa a cada uma. No Extrato você vê quanto cada uma já recebeu e o que aguarda repasse.',
        },
      ],
    },
    {
      tipo: 'fecho',
      lista: ['100% para uma instituição', 'Ou uma parte para até cinco', 'Pelo menos 2% em cada item', 'Tudo claro antes de vender'],
      proximo: 'Episódio 4 · Inscritos e portaria',
      fala: 'Cem por cento para uma instituição ou uma parte para até cinco, pelo menos 2% em cada item e tudo claro antes de vender. No próximo vídeo: os inscritos e a portaria.',
    },
  ],
};
