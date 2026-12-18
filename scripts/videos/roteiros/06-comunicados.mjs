// Episódio 6 da série "DuGood na prática": comunicados para toda a base (para quem vai, canais, texto, para onde a
// notificação leva, teste, agendamento e o resultado de cada um). Formato das cenas no roteiro 01.
export default {
  id: '06-comunicados',
  serie: 'DuGood na prática',
  episodio: 6,
  titulo: 'Comunicados',
  subtitulo: 'Uma mensagem para toda a base, e o resultado de cada uma',
  cenas: [
    {
      tipo: 'abertura',
      fala: 'Quem já doou quer saber o que aconteceu depois. Com os comunicados, a sua instituição fala com toda a base de uma vez.',
    },
    {
      tipo: 'tela', cenario: 'comunicados', url: '/OrganizationDashboard?view=relacionamento&crm=comunicados', etapa: '1 · Escreva',
      tomadas: [
        {
          destaque: { area: { x: 292, y: 140, w: 770, h: 112 } }, clique: { botao: 'Novo comunicado' }, zoom: 1.5,
          fala: 'Em Relacionamento com o doador, Comunicados, você vê o tamanho da sua base e quantas pessoas têm o app da DuGood.',
        },
        {
          antes: [{ botao: 'Novo comunicado', esperar: 2000 }],
          destaque: { area: { x: 462, y: 238, w: 516, h: 420 } }, clique: { texto: 'Toda a base de doadores' }, zoom: 1.4,
          fala: 'Clique em Novo comunicado e escolha para quem: toda a base, quem participou de uma causa ou evento, ou um doador só.',
        },
        {
          antes: [
            { texto: 'Toda a base de doadores', esperar: 2500 },
            { digitar: { seletor: "input[placeholder^='Ex: Nosso ano']", texto: 'Nosso bazar de Natal vem aí!' }, esperar: 300 },
            { digitar: { seletor: "textarea[placeholder^='Conte as novidades']", texto: 'No dia 12 de dezembro abrimos as portas para o bazar de Natal, com roupas, brinquedos e livros. Toda a renda vai para o reforço escolar. Venha e traga a família!' }, esperar: 600 },
          ],
          destaque: { area: { x: 396, y: 140, w: 662, h: 186 } }, zoom: 1.3,
          fala: 'Escolha o canal: push e e-mail, só e-mail ou só push. Um título curto e uma mensagem com uma notícia boa e um convite claro.',
        },
        {
          rolar: { texto: 'Assim que possível', folga: 0, espaco: false },
          destaque: { area: { x: 400, y: 654, w: 640, h: 182 } }, clique: { texto: 'Enviar teste para mim' }, zoom: 1.3,
          fala: 'Antes de enviar, mande um teste para você. Depois, ponha na fila ou agende. O envio sai aos poucos, das oito da manhã às nove da noite.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'comunicados', url: '/OrganizationDashboard?view=relacionamento&crm=comunicados', etapa: '2 · Veja o resultado',
      tomadas: [
        {
          destaque: { area: { x: 292, y: 272, w: 770, h: 134 } }, clique: { texto: 'Ver detalhes' }, zoom: 1.45,
          fala: 'Na fila, cada comunicado mostra quando vai sair, e dá para pausar ou cancelar.',
        },
        {
          antes: [{ texto: 'Ver detalhes', esperar: 1500 }],
          destaque: { area: { x: 292, y: 416, w: 770, h: 418 } }, zoom: 1.35,
          fala: 'Depois do envio, veja quem recebeu, quem clicou e quem doou em até trinta dias. Assim você descobre que tipo de mensagem funciona melhor com a sua base.',
        },
      ],
    },
    {
      tipo: 'fecho',
      lista: ['Uma notícia e um convite', 'Teste antes de enviar', 'Agende o melhor horário', 'Acompanhe quem doou'],
      proximo: 'Episódio 7 · Campanhas com link e QR',
      fala: 'Uma notícia boa e um convite claro, um teste antes de enviar, o melhor horário e o resultado de cada comunicado. No próximo vídeo: campanhas com link e QR code.',
    },
  ],
};
