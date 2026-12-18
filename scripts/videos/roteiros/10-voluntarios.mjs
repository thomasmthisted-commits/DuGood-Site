// Episódio 10 da série "DuGood na prática": voluntários (vagas na página da ONG, candidatura e aprovação, presença e
// horas com pontos na DuGood, termo de adesão e declaração de horas). Formato das cenas no roteiro 01.
export default {
  id: '10-voluntarios',
  serie: 'DuGood na prática',
  episodio: 10,
  titulo: 'Voluntários',
  subtitulo: 'Vagas, candidaturas, horas e o termo, tudo num lugar só',
  cenas: [
    {
      tipo: 'abertura',
      fala: 'Quem doa o próprio tempo também merece cuidado. Veja como abrir vagas, receber candidaturas, contar as horas e formalizar o voluntariado.',
    },
    {
      tipo: 'tela', cenario: 'voluntarios', url: '/OrganizationDashboard?view=causas.voluntarios', etapa: '1 · Abra as vagas',
      tomadas: [
        {
          destaque: { botao: 'Nova vaga' }, zoom: 1.6,
          fala: 'Em Captação, Voluntários, crie uma vaga para cada necessidade: o que a pessoa vai fazer, onde, quando e quantas pessoas você precisa.',
        },
        {
          destaque: { area: { x: 852, y: 204, w: 544, h: 300 } }, zoom: 1.4,
          fala: 'Cada vaga mostra a equipe e as candidaturas que esperam por você. As vagas abertas aparecem na página da instituição na DuGood.',
        },
      ],
    },
    {
      tipo: 'tela', tela: 'celular', perfil: 'doador', cenario: 'voluntarios', url: '/OrganizationProfile?id=org1', endereco: 'dugood.com.br', etapa: '2 · A candidatura',
      tomadas: [
        {
          rolar: { texto: 'Voluntariado', exato: false, folga: 20 },
          destaque: { botao: 'Quero ser voluntário' }, clique: { botao: 'Quero ser voluntário' },
          fala: 'Na página da instituição, a pessoa escolhe a vaga e clica em Quero ser voluntário. Ela entra com a conta da DuGood, e os dados já vêm preenchidos.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'voluntarios', url: '/OrganizationDashboard?view=causas.voluntarios&aba=voluntarios', etapa: '3 · Aprove e acompanhe',
      tomadas: [
        {
          destaque: { area: { x: 292, y: 196, w: 1104, h: 110 } }, zoom: 1.5,
          fala: 'A cada candidatura, você recebe um e-mail. Aprove, e a pessoa entra na equipe da vaga e recebe a confirmação.',
        },
        {
          destaque: { area: { x: 980, y: 322, w: 270, h: 460 } }, zoom: 1.4,
          fala: 'Na lista, veja as horas de cada um no ano e se o termo de adesão já foi assinado.',
        },
        {
          antes: [{ texto: 'Juliana Prado', esperar: 2500 }],
          destaque: { area: { x: 872, y: 300, w: 556, h: 470 } }, zoom: 1.3,
          fala: 'Na ficha, clique no dia em que a pessoa veio e lance as horas. Cada hora vale dez pontos na DuGood, que viram benefícios para o voluntário.',
        },
        {
          destaque: { botao: 'Declaração de horas' }, zoom: 1.7,
          fala: 'Precisa comprovar? Emita a declaração de horas, com o período e quem assina pela instituição, e envie por e-mail.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'voluntarios', url: '/OrganizationDashboard?view=causas.voluntarios&aba=termo', etapa: '4 · O termo',
      tomadas: [
        {
          destaque: { area: { x: 292, y: 148, w: 1104, h: 600 } }, zoom: 1.2,
          fala: 'O termo de adesão segue a Lei do Serviço Voluntário. Envie pela ficha: a pessoa assina pelo link, sem precisar de conta, e o termo fica guardado no painel.',
        },
      ],
    },
    {
      tipo: 'fecho',
      lista: ['Uma vaga por necessidade', 'Aprove as candidaturas', 'Lance as horas', 'Termo assinado'],
      proximo: 'Episódio 11 · Marketing',
      fala: 'Vagas claras, candidaturas aprovadas, horas lançadas e o termo assinado. No próximo vídeo: o marketing da sua instituição.',
    },
  ],
};
