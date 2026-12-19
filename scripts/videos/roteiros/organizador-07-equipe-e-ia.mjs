// Episódio 7 da série "DuGood para organizadores": a equipe no painel (Controle de acessos) e a IA conectada
// (Conectar IA, só leitura no painel do organizador). Último episódio da série. Formato no roteiro 01.
export default {
  id: 'organizador-07-equipe-e-ia',
  serie: 'DuGood para organizadores',
  episodio: 7,
  perfil: 'organizador',
  titulo: 'Equipe e IA',
  subtitulo: 'Cada pessoa com o acesso certo, e a sua IA conhecendo os seus eventos',
  cenas: [
    {
      tipo: 'abertura',
      fala: 'Quem cuida da portaria não precisa ver o financeiro. Traga a equipe para o painel com o acesso certo e conecte a sua IA aos seus eventos.',
    },
    {
      tipo: 'tela', cenario: 'organizadorEquipe', url: '/EventOrganizerDashboard?view=acessos', etapa: '1 · A equipe',
      tomadas: [
        {
          destaque: { area: { x: 508, y: 84, w: 888, h: 180 } }, zoom: 1.35,
          fala: 'Em Configurações, Controle de acessos, mande o link de cadastro para a equipe. Cada pedido de acesso aparece aqui para você aprovar.',
        },
        {
          destaque: { area: { x: 533, y: 522, w: 838, h: 172 } }, zoom: 1.3,
          fala: 'Para cada pessoa, cada parte do menu fica sem acesso, só para ver ou para editar. O Lucas cuida dos eventos e da portaria, sem ver o financeiro.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'organizadorEquipe', url: '/EventOrganizerDashboard?view=config.historico', etapa: '2 · Auditoria',
      tomadas: [
        {
          fala: 'Na Auditoria fica tudo o que a equipe mudou no painel: quem fez, o quê e quando.',
          zoom: 1.2,
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'organizadorEquipe', url: '/EventOrganizerDashboard?view=config.ia', etapa: '3 · Conectar IA',
      tomadas: [
        {
          destaque: { texto: 'Claude, ChatGPT, Gemini e outros', caixa: true }, zoom: 1.4,
          fala: 'Em Conectar IA, escolha o app que você usa, como o Claude, o ChatGPT ou o Gemini, e siga os passos com o link pronto.',
        },
        {
          destaque: { texto: 'Conexões do painel', caixa: true }, zoom: 1.3,
          fala: 'A IA lê os seus eventos, os inscritos e as vendas, sem alterar nada, e você desconecta quando quiser.',
        },
      ],
    },
    {
      tipo: 'fecho',
      lista: ['Link para a equipe', 'Acesso por parte do menu', 'Tudo registrado', 'Sua IA lendo os eventos'],
      fala: 'Equipe com o acesso certo, tudo registrado e a sua IA conhecendo os seus eventos. Esse foi o último episódio: bons eventos, e conte com a gente!',
    },
  ],
};
