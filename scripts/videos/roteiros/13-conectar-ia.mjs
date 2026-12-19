// Episódio 13 da série "DuGood na prática": conectar a IA (Claude, ChatGPT, Gemini e outros) ao painel da ONG, as
// regras do que ela pode fazer e os pedidos de aprovação. Formato das cenas no roteiro 01.
export default {
  id: '13-conectar-ia',
  serie: 'DuGood na prática',
  episodio: 13,
  titulo: 'Conectar IA',
  subtitulo: 'A sua IA conhecendo a sua instituição, com você no controle',
  cenas: [
    {
      tipo: 'abertura',
      fala: 'Já usa o Claude, o ChatGPT ou o Gemini? Conecte a sua IA à DuGood e pergunte sobre as suas doações, os doadores e os eventos, com você no controle.',
    },
    {
      tipo: 'tela', cenario: 'ia', url: '/OrganizationDashboard?view=config.ia', etapa: '1 · Conecte',
      tomadas: [
        {
          destaque: { area: { x: 508, y: 192, w: 888, h: 74 } }, clique: { texto: 'Claude, ChatGPT, Gemini e outros' }, zoom: 1.5,
          fala: 'Em Configurações, Conectar IA, clique em Conectar IA.',
        },
        {
          antes: [{ texto: 'Claude, ChatGPT, Gemini e outros', esperar: 2500 }],
          destaque: { area: { x: 464, y: 286, w: 512, h: 328 } }, zoom: 1.5,
          fala: 'Escolha o app que você usa: Claude, ChatGPT, Gemini, Cursor ou outro. A DuGood mostra os passos dele, com o link pronto para colar.',
        },
        {
          antes: [{ botao: 'Claude', esperar: 2000 }],
          destaque: { area: { x: 464, y: 262, w: 512, h: 378 } }, zoom: 1.3,
          fala: 'Cole o link da DuGood no app, entre com a sua conta e clique em Permitir. A conexão nasce só lendo, sempre no limite do que você pode ver no painel.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'ia', url: '/OrganizationDashboard?view=config.ia', etapa: '2 · As regras',
      tomadas: [
        {
          antes: [{ texto: 'Ajustar o que a IA pode fazer', esperar: 2000 }],
          rolar: { texto: 'O que a IA pode fazer', exato: false, folga: 24 },
          destaque: { area: { x: 508, y: 20, w: 888, h: 630 } }, zoom: 1.25,
          fala: 'Em O que a IA pode fazer, escolha para cada parte do painel: só ler, editar com permissão, ou editar sem pedir. Se quiser, deixe a equipe conectar com as mesmas regras.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'ia', url: '/OrganizationDashboard?view=config.ia', etapa: '3 · Você aprova',
      tomadas: [
        {
          destaque: { area: { x: 508, y: 292, w: 888, h: 204 } }, zoom: 1.4,
          fala: 'Com editar com permissão, a IA faz um pedido, como criar uma tarefa, e ele só acontece quando alguém da equipe aprova aqui.',
        },
        {
          destaque: { area: { x: 508, y: 524, w: 888, h: 232 } }, zoom: 1.4,
          fala: 'Cada conexão aparece no painel, com o último uso, e pode ser desconectada a qualquer momento. A IA nunca manda mensagem a doador sozinha.',
        },
      ],
    },
    {
      tipo: 'fecho',
      lista: ['Escolha o seu app', 'Comece só lendo', 'Regras por parte do painel', 'Você aprova as mudanças'],
      proximo: 'Episódio 14 · Projetos incentivados',
      fala: 'Escolha o seu app, comece só lendo, ajuste as regras e aprove as mudanças. No próximo episódio: os projetos incentivados.',
    },
  ],
};
