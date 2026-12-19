// Série "DuGood para organizadores", episódio 4: a página do evento no ar, os inscritos, a inscrição à mão, a
// atualização aos inscritos, a equipe da portaria e a leitura do QR code (câmera simulada com um ingresso).
export default {
  id: 'organizador-04-inscritos-e-portaria',
  serie: 'DuGood para organizadores',
  episodio: 4,
  perfil: 'organizador',
  titulo: 'Inscritos e portaria',
  subtitulo: 'A lista, os avisos e a entrada com QR code',
  cenas: [
    {
      tipo: 'abertura',
      fala: 'O evento está no ar e as inscrições chegando. Vamos ver como acompanhar tudo e receber o público no dia.',
    },
    {
      tipo: 'tela', cenario: 'organizador', url: '/EventOrganizerDashboard?view=eventos&evento=c3', etapa: '1 · Os inscritos',
      tomadas: [
        {
          destaque: { texto: 'Arrecadado', exato: true, caixa: true }, zoom: 1.3,
          fala: 'Na página do evento você acompanha o arrecadado, os inscritos e quantos já fizeram check-in.',
        },
        {
          rolar: { texto: 'Todos (14)', folga: 120 },
          destaque: { area: { x: 292, y: 50, w: 1104, h: 840 } }, zoom: 1.05,
          fala: 'A lista mostra cada inscrito, com o time e se já chegou. Busque, filtre e baixe em planilha ou em PDF para a portaria.',
        },
        {
          antes: [{ botao: 'Adicionar inscrito', esperar: 2000 }],
          destaque: { seletor: '[role=dialog]' }, zoom: 1.15,
          fala: 'Quer incluir alguém à mão, como uma cortesia? Adicione o inscrito: com o e-mail, ele recebe o ingresso com QR code.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'organizador', url: '/EventOrganizerDashboard?view=eventos&evento=c3', etapa: '2 · Avisos e equipe',
      tomadas: [
        {
          destaque: { botao: 'Enviar atualização aos inscritos' }, clique: true, zoom: 1.5,
          fala: 'Para avisar todo mundo, como o horário da largada ou a retirada do kit, use Enviar atualização aos inscritos, por e-mail e notificação no app.',
        },
        {
          antes: [{ texto: 'Staff (1 pendente(s))', exato: true, esperar: 2500 }],
          destaque: { area: { x: 292, y: 451, w: 1104, h: 449 } }, zoom: 1.2,
          fala: 'Na aba Staff, mande o link para a sua equipe da portaria. Você aprova quem entra, e cada um só vê a lista e confirma as chegadas.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'organizador', camera: 'ingresso', url: '/EventOrganizerDashboard?view=eventos.escanear', etapa: '3 · A portaria',
      tomadas: [
        {
          antes: [{ botao: 'Iniciar leitor', esperar: 6000 }],
          destaque: { area: { x: 292, y: 130, w: 1110, h: 640 } }, zoom: 1.1,
          fala: 'No dia, abra Escanear ingressos no celular e aponte para o QR code. Cada ingresso vale uma vez: o app avisa se já foi usado ou se foi cancelado.',
        },
      ],
    },
    {
      tipo: 'fecho',
      lista: ['Lista sempre atualizada', 'Cortesias à mão', 'Avisos para todos', 'Portaria com QR code'],
      proximo: 'Episódio 5 · Sorteios e leilão ao vivo',
      fala: 'A lista sempre atualizada, cortesias à mão, avisos para todos e a portaria com QR code. No próximo vídeo: sorteios e leilão ao vivo.',
    },
  ],
};
