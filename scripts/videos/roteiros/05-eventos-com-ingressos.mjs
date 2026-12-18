// Episódio 5 da série "DuGood na prática": eventos com ingressos (a montagem em cinco passos, lotes, dados da inscrição,
// taxa e meios de pagamento, o envio para aprovação, os inscritos e a portaria, e a inscrição no celular).
// Formato das cenas no roteiro 01.
export default {
  id: '05-eventos-com-ingressos',
  serie: 'DuGood na prática',
  episodio: 5,
  titulo: 'Eventos com ingressos',
  subtitulo: 'Monte o evento em cinco passos e receba os inscritos com QR code',
  cenas: [
    {
      tipo: 'abertura',
      fala: 'Um jantar, uma corrida, um bazar: na DuGood, o ingresso já é a doação. Vamos montar um evento do começo ao fim.',
    },
    {
      tipo: 'tela', cenario: 'evento', url: '/OrganizationDashboard?view=eventos.lista', etapa: '1 · Novo evento',
      tomadas: [
        {
          destaque: { botao: 'Novo evento' }, clique: { texto: 'Jantar Beneficente de Natal' }, zoom: 1.5,
          fala: 'Em Eventos, clique em Novo evento. O rascunho abre na hora e a montagem vai em cinco passos curtos.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'evento', url: '/OrganizationDashboard?view=eventos.lista&evento=re1', etapa: '2 · Montagem em passos',
      tomadas: [
        {
          rolar: { texto: 'Passo 1 de 5', exato: false, folga: 30 }, destaque: { area: { x: 312, y: 26, w: 1066, h: 94 } }, zoom: 1.3,
          fala: 'Primeiro, o evento: nome, descrição, data, local e a foto. A data e o endereço vão também no ingresso.',
        },
        {
          antes: [{ texto: 'Ingressos e lugares', exato: true, esperar: 2500 }], rolar: { texto: 'Passo 2 de 5', exato: false, folga: 30 },
          destaque: { area: { x: 326, y: 254, w: 1036, h: 244 } }, zoom: 1.35,
          fala: 'Depois, os ingressos. Use lotes: um lote promocional para quem se inscreve cedo, que vira sozinho quando acaba ou na data que você escolher.',
        },
        {
          antes: [{ texto: 'Inscrição e entrada', exato: true, esperar: 2500 }], rolar: { texto: 'Passo 3 de 5', exato: false, folga: 30 },
          destaque: { area: { x: 314, y: 252, w: 1064, h: 82 } }, zoom: 1.4,
          fala: 'Na inscrição, nome e telefone são sempre pedidos. Peça só o que o evento precisa de verdade: quanto menos campos, mais gente conclui.',
        },
        {
          antes: [{ texto: 'Arrecadação', exato: true, esperar: 2500 }], rolar: { texto: 'Passo 4 de 5', exato: false, folga: 30 },
          destaque: { area: { x: 312, y: 350, w: 1066, h: 352 } }, zoom: 1.25,
          fala: 'Na arrecadação, a meta, quem paga a tarifa do cartão ou do Pix e os meios aceitos. A DuGood não cobra taxa da instituição.',
        },
        {
          antes: [{ texto: 'Revisão e envio', exato: true, esperar: 2500 }], rolar: { texto: 'Passo 5 de 5', exato: false, folga: 30 },
          destaque: { area: { x: 312, y: 248, w: 1066, h: 132 } }, clique: { botao: 'Enviar para aprovação' }, zoom: 1.3,
          fala: 'Na revisão, confira cada passo, veja como a página fica e envie para aprovação. A equipe da DuGood avisa quando o evento entra no ar.',
        },
      ],
    },
    {
      tipo: 'tela', tela: 'celular', perfil: 'doador', cenario: 'evento', url: '/CauseDetail?id=c3', endereco: 'dugood.com.br', etapa: '3 · A inscrição',
      tomadas: [
        {
          destaque: { area: { x: 0, y: 0, w: 390, h: 420 } }, clique: { texto: 'inscrever-se' },
          fala: 'No ar, a página do evento mostra data, local e prazo. A pessoa se inscreve pelo celular, mesmo sem conta na DuGood.',
        },
        {
          antes: [{ texto: 'inscrever-se', esperar: 2500 }],
          destaque: { area: { x: 14, y: 90, w: 362, h: 700 } }, zoom: 1.1,
          fala: 'Escolhe os ingressos, preenche os dados de cada inscrito e paga. O ingresso com QR code chega no e-mail.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'evento', url: '/OrganizationDashboard?view=eventos.lista&evento=c3', etapa: '4 · Inscritos e portaria',
      tomadas: [
        {
          destaque: { area: { x: 292, y: 378, w: 1110, h: 124 } }, zoom: 1.3,
          fala: 'Na página do evento você acompanha o arrecadado, os inscritos e quantos já fizeram check-in.',
        },
        {
          destaque: { area: { x: 292, y: 690, w: 1110, h: 210 } }, clique: { texto: 'Baixar PDF' }, zoom: 1.2,
          fala: 'A lista de inscritos sai em planilha ou em PDF para a portaria. No dia, a equipe escaneia o QR code de cada ingresso em Escanear ingressos.',
        },
      ],
    },
    {
      tipo: 'fecho',
      lista: ['Lotes para quem chega cedo', 'Só os dados que importam', 'Tarifa e meios de pagamento', 'Portaria com QR code'],
      proximo: 'Episódio 6 · Comunicados',
      fala: 'Lotes para quem se inscreve cedo, só os dados que importam, a tarifa e os meios combinados e a portaria com QR code. No próximo vídeo: comunicados para toda a base.',
    },
  ],
};
