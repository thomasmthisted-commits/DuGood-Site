// Série "DuGood para lojistas", episódio 1: o painel da loja e o perfil (formato das cenas no roteiro 01 das ONGs).
// Dados fictícios: Café Exemplo (perfil lojista).
export default {
  id: 'lojista-01-primeiros-passos',
  serie: 'DuGood para lojistas',
  episodio: 1,
  perfil: 'lojista',
  titulo: 'Primeiros passos',
  subtitulo: 'A sua marca do lado de quem faz o bem',
  cenas: [
    {
      tipo: 'abertura',
      fala: 'Na DuGood, quem doa a uma causa ganha pontos e desbloqueia benefícios das lojas parceiras. Vamos ver como a sua loja entra nessa.',
    },
    {
      tipo: 'tela', cenario: 'pronta', url: '/MerchantDashboard?view=geral', etapa: 'Visão geral',
      tomadas: [
        {
          destaque: { texto: 'Benefícios desbloqueados por quem doa', caixa: true }, zoom: 1.2,
          fala: 'A Visão geral mostra quantas pessoas desbloquearam os seus benefícios, quantos estão no ar, os usos na loja e os clientes.',
        },
        {
          destaque: { texto: 'Sua marca e o impacto social', caixa: true }, zoom: 1.25,
          fala: 'Ao lado, você vê a sua loja como quem doa vê no app: a marca que agradece quem ajudou uma causa. Estar na DuGood não custa nada para a loja.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'pronta', url: '/MerchantDashboard?view=loja', etapa: '1 · Perfil da loja',
      tomadas: [
        {
          destaque: { area: { x: 508, y: 186, w: 770, h: 268 } }, zoom: 1.35,
          fala: 'Nas Configurações, comece pelo perfil da loja: logo, uma frase sobre o que a loja faz e por que apoia quem doa.',
        },
        {
          destaque: { texto: 'Contato', exato: true, caixa: true }, zoom: 1.3,
          fala: 'E os contatos: e-mail, telefone, Instagram, endereço e site. Tudo isso aparece em cada benefício que a pessoa abre no app.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'pronta', url: '/MerchantDashboard?view=beneficios', etapa: '2 · O primeiro benefício',
      tomadas: [
        {
          destaque: { botao: 'Novo benefício' }, clique: true, zoom: 1.6,
          fala: 'Pronto. Em Meus benefícios, clique em Novo benefício para criar o primeiro.',
        },
      ],
    },
    {
      tipo: 'fecho',
      lista: ['Perfil da loja completo', 'Contatos certos', 'Sem custo para a loja', 'Primeiro benefício no ar'],
      proximo: 'Episódio 2 · Benefícios que atraem',
      fala: 'Perfil completo, contatos certos e o primeiro benefício no ar, sem custo para a loja. No próximo vídeo: benefícios que atraem.',
    },
  ],
};
