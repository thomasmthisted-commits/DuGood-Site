// Episódio 15 da série "DuGood na prática": os quadros de acompanhamento (colunas com quem faz e a diretriz, cartões),
// o calendário e um agente de IA trabalhando numa coluna (Início › Agentes, ainda no piloto). Formato no roteiro 01.
export default {
  id: '15-quadros-e-agentes',
  serie: 'DuGood na prática',
  episodio: 15,
  titulo: 'Quadros e agentes',
  subtitulo: 'A equipe organizada, com uma IA ajudando nas tarefas',
  cenas: [
    {
      tipo: 'abertura',
      fala: 'Empresas para prospectar, editais, parcerias: organize tudo em quadros e coloque um agente de IA para ajudar a equipe nas tarefas.',
    },
    {
      tipo: 'tela', cenario: 'quadros', url: '/OrganizationDashboard?view=quadros', etapa: '1 · Os quadros',
      tomadas: [
        {
          destaque: { botao: 'Novo quadro' }, zoom: 1.5,
          fala: 'Em Relacionamento, Quadros, clique em Novo quadro, dê um nome e monte as colunas do seu jeito.',
        },
        {
          antes: [{ texto: 'Empresas parceiras', exato: true, esperar: 2500 }],
          fala: 'Cada cartão é um doador da sua base ou um nome livre, como uma empresa ou um edital, com o próximo passo, a data e o valor. Arraste entre as colunas conforme avança.',
          zoom: 1.1,
        },
        {
          antes: [{ seletor: 'button[aria-label^="Quem faz e diretriz da coluna"]', nth: 1, esperar: 2000 }],
          fala: 'No cérebro de cada coluna fica quem faz e a diretriz do que fazer. Os cartões das suas colunas aparecem na Visão geral, em O que pede ação.',
          zoom: 1.3,
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'quadros', url: '/OrganizationDashboard?view=calendario', etapa: '2 · O calendário',
      tomadas: [
        {
          destaque: { texto: 'Outubro de 2026', caixa: true }, zoom: 1.1,
          fala: 'No Calendário da ONG ficam as reuniões, os eventos e as tarefas da equipe, e dá para trazer a sua Google Agenda.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'quadros', url: '/OrganizationDashboard?view=geral.agentes', etapa: '3 · O agente',
      tomadas: [
        {
          destaque: { texto: 'Pesquisador de parceiros', caixa: false }, zoom: 1.4,
          fala: 'Em Início, Agentes, crie um agente de IA: escolha o modelo, cole a chave da sua conta e escreva como ele deve trabalhar.',
        },
        {
          antes: [{ texto: 'Funções', exato: true, esperar: 2500 }],
          fala: 'Em Funções, diga a tarefa e onde ele trabalha. Este agente procura empresas da região toda segunda e cria os cartões na coluna Mapear.',
          zoom: 1.25,
        },
        {
          antes: [{ texto: 'Histórico', exato: true, esperar: 2500 }, { texto: 'Mapear empresas da região', esperar: 2500 }],
          fala: 'No Histórico você vê cada passo: ele leu as diretrizes, pesquisou e criou o cartão. Ele não envia mensagens: o contato fica com a equipe.',
          zoom: 1.15,
        },
        {
          antes: [{ texto: 'Ajustes', exato: true, esperar: 2500 }],
          fala: 'Nos Ajustes você escolhe o que ele pode fazer em cada parte do painel. O que pede permissão vira um pedido para você aprovar.',
          zoom: 1.2,
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'quadros', url: '/OrganizationDashboard?view=geral.agentes&aba=diretrizes', etapa: '4 · As diretrizes',
      tomadas: [
        {
          fala: 'Em Diretrizes da instituição, escreva quem vocês são, a voz e o que nunca fazer. O agente lê isso, depois o contexto do quadro e a diretriz da coluna.',
          zoom: 1.1,
        },
      ],
    },
    {
      tipo: 'fecho',
      lista: ['Quadros do seu jeito', 'Quem faz em cada coluna', 'Agente com tarefa na agenda', 'Você no controle'],
      proximo: 'Episódio 16 · Sua equipe no painel',
      fala: 'Quadros do seu jeito, quem faz em cada coluna e um agente ajudando, sempre com você no controle. No próximo episódio: a sua equipe no painel.',
    },
  ],
};
