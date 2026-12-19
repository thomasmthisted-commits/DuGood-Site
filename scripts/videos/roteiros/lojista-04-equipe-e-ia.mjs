// Episódio 4 da série "DuGood para lojistas": a equipe da loja no painel (Controle de acessos) e a IA conectada
// (Conectar IA). Último episódio da série. Formato no roteiro 01.
export default {
  id: 'lojista-04-equipe-e-ia',
  serie: 'DuGood para lojistas',
  episodio: 4,
  perfil: 'lojista',
  titulo: 'Equipe e IA',
  subtitulo: 'O balcão validando, e você com o resto',
  cenas: [
    {
      tipo: 'abertura',
      fala: 'Quem está no balcão só precisa validar os benefícios. Traga a equipe da loja para o painel com o acesso certo e conecte a sua IA.',
    },
    {
      tipo: 'tela', cenario: 'lojistaEquipe', url: '/MerchantDashboard?view=acessos', etapa: '1 · A equipe',
      tomadas: [
        {
          destaque: { area: { x: 508, y: 84, w: 888, h: 180 } }, zoom: 1.35,
          fala: 'Em Configurações, Controle de acessos, mande o link de cadastro para a equipe e aprove cada pedido de acesso aqui.',
        },
        {
          destaque: { area: { x: 533, y: 522, w: 838, h: 172 } }, zoom: 1.3,
          fala: 'Para cada pessoa, cada parte do menu fica sem acesso, só para ver ou para editar. A Ana valida os benefícios no balcão, sem mexer no perfil da loja.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'lojistaEquipe', url: '/MerchantDashboard?view=config.historico', etapa: '2 · Auditoria',
      tomadas: [
        {
          fala: 'Na Auditoria fica tudo o que a equipe mudou no painel: quem fez, o quê e quando.',
          zoom: 1.25,
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'lojistaEquipe', url: '/MerchantDashboard?view=config.ia', etapa: '3 · Conectar IA',
      tomadas: [
        {
          destaque: { texto: 'Claude, ChatGPT, Gemini e outros', caixa: true }, zoom: 1.4,
          fala: 'Em Conectar IA, escolha o app que você usa, como o Claude, o ChatGPT ou o Gemini, e siga os passos com o link pronto.',
        },
        {
          destaque: { texto: 'O que a IA pode fazer', caixa: true }, zoom: 1.3,
          fala: 'Ela começa só lendo os seus benefícios e clientes. Se quiser, deixe ela pausar ou ativar um benefício, pedindo a sua aprovação.',
        },
      ],
    },
    {
      tipo: 'fecho',
      lista: ['Link para a equipe', 'Acesso por parte do menu', 'Tudo registrado', 'Sua IA ajudando'],
      fala: 'Equipe com o acesso certo, tudo registrado e a sua IA ajudando na loja. Esse foi o último episódio: obrigado por fazer parte da DuGood.',
    },
  ],
};
