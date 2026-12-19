// Série "DuGood para organizadores", episódio 2: a montagem do evento em passos (Festival Solidário de Verão, d1).
export default {
  id: 'organizador-02-monte-o-evento',
  serie: 'DuGood para organizadores',
  episodio: 2,
  perfil: 'organizador',
  titulo: 'Monte o seu evento',
  subtitulo: 'Do rascunho ao envio, em cinco passos curtos',
  cenas: [
    {
      tipo: 'abertura',
      fala: 'Um show, uma corrida, um festival: o evento se monta em cinco passos curtos, e eu te mostro cada um.',
    },
    {
      tipo: 'tela', cenario: 'organizador', url: '/EventOrganizerDashboard?view=eventos&evento=d1', etapa: 'Montagem em passos',
      tomadas: [
        {
          antes: [{ texto: 'O evento', exato: true, esperar: 2500 }],
          destaque: { texto: 'Nome e descrição', exato: true, caixa: true }, zoom: 1.3,
          fala: 'Primeiro, o evento: nome, descrição, data, local e as fotos. Uma boa foto de capa faz diferença na hora de vender.',
        },
        {
          antes: [{ texto: 'Ingressos e lugares', exato: true, esperar: 2500 }],
          destaque: { texto: 'Ingressos e produtos', exato: true, caixa: true }, zoom: 1.3,
          fala: 'Depois, o que você vai vender: ingressos e produtos, como uma camiseta ou um copo, com preço, estoque e lotes para quem compra cedo.',
        },
        {
          antes: [{ texto: 'Inscrição e entrada', exato: true, esperar: 2500 }],
          destaque: { texto: 'Dados da inscrição', exato: true, caixa: true }, zoom: 1.4,
          fala: 'Na inscrição, nome e telefone são sempre pedidos. Peça só o que o evento precisa: quanto menos campos, mais gente conclui.',
        },
        {
          rolar: { texto: 'Visibilidade', folga: 330 },
          destaque: { texto: 'Ingresso e e-mail de confirmação', exato: true, caixa: true }, zoom: 1.35,
          fala: 'Aqui também ficam os times, quem pode ver o evento e o texto que vai no ingresso e no e-mail, como o horário de retirada do kit.',
        },
        {
          antes: [{ texto: 'Revisão e envio', exato: true, esperar: 2500 }],
          destaque: { botao: 'Enviar para as instituições' }, clique: true, zoom: 1.35,
          fala: 'Na revisão, confira cada passo, veja como a página fica e envie. Cada instituição recebe o pedido por e-mail, e o evento entra no ar quando todas aprovam.',
        },
      ],
    },
    {
      tipo: 'tela', tela: 'celular', perfil: 'doador', cenario: 'organizador', url: '/CauseDetail?id=c3', endereco: 'dugood.com.br', etapa: 'No ar',
      tomadas: [
        {
          destaque: { area: { x: 0, y: 0, w: 390, h: 680 } },
          fala: 'No ar, quem compra escolhe os ingressos pelo celular, mesmo sem conta na DuGood, e recebe o ingresso com QR code por e-mail.',
        },
      ],
    },
    {
      tipo: 'fecho',
      lista: ['Foto de capa caprichada', 'Lotes para quem compra cedo', 'Só os dados que importam', 'Envio para as instituições'],
      proximo: 'Episódio 3 · Para onde vai o dinheiro',
      fala: 'Uma foto caprichada, lotes para quem compra cedo, só os dados que importam e o envio para as instituições. No próximo vídeo: para onde vai o dinheiro.',
    },
  ],
};
