// Série "DuGood para organizadores", episódio 1: o painel do organizador pronto para vender (formato das cenas no
// roteiro 01 das ONGs). Dados fictícios: Assessoria Corre Junto (cenário organizador).
export default {
  id: 'organizador-01-primeiros-passos',
  serie: 'DuGood para organizadores',
  episodio: 1,
  perfil: 'organizador',
  titulo: 'Primeiros passos',
  subtitulo: 'O seu painel pronto para vender ingressos que fazem o bem',
  cenas: [
    {
      tipo: 'abertura',
      fala: 'Você organiza corridas, shows ou festas e quer ajudar uma causa? Na DuGood, cada ingresso também é uma doação. Vamos deixar o seu painel pronto.',
    },
    {
      tipo: 'tela', cenario: 'organizador', url: '/EventOrganizerDashboard?view=geral', etapa: 'Visão geral',
      tomadas: [
        {
          destaque: { texto: 'Inscritos nos seus eventos', caixa: true }, zoom: 1.2,
          fala: 'A Visão geral resume os seus eventos: inscritos, check-ins, ingressos a validar e o próximo evento.',
        },
        {
          destaque: { texto: 'O que pede ação', caixa: true }, zoom: 1.4,
          fala: 'Em O que pede ação aparece o que espera por você, como um evento aguardando a aprovação da instituição.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'organizador', url: '/EventOrganizerDashboard?view=conta.perfil', etapa: '1 · Perfil',
      tomadas: [
        {
          destaque: { texto: 'Perfil público', caixa: true }, zoom: 1.3,
          fala: 'Nas Configurações, comece pelo perfil: logo, uma frase sobre você e o site. Ele aparece na página de cada evento seu.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'organizador', url: '/EventOrganizerDashboard?view=financeiro.pagamentos', etapa: '2 · Recebimento',
      tomadas: [
        {
          destaque: { texto: 'Conta para receber as vendas', caixa: true }, zoom: 1.3,
          fala: 'Em Recebimento, abra a sua conta Stripe, como pessoa física ou jurídica. Nas vendas em seu nome, o dinheiro cai nela e o comprovante sai no seu nome.',
        },
        {
          destaque: { texto: 'Tarifas por venda', caixa: true }, zoom: 1.35,
          fala: 'A tarifa do cartão ou do Pix é sempre de quem compra: ela é somada ao valor na hora do pagamento.',
        },
        {
          destaque: { area: { x: 1050, y: 396, w: 346, h: 494 } }, zoom: 1.35,
          fala: 'E você escolhe quando o saldo vai para o seu banco: todo dia, toda semana, todo mês ou quando pedir.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'organizador', url: '/EventOrganizerDashboard?view=eventos', etapa: '3 · O primeiro evento',
      tomadas: [
        {
          destaque: { botao: 'Novo evento' }, clique: true, zoom: 1.6,
          fala: 'Pronto. Em Meus eventos, clique em Novo evento para montar o primeiro.',
        },
      ],
    },
    {
      tipo: 'fecho',
      lista: ['Perfil completo', 'Conta Stripe pronta', 'Tarifa paga por quem compra', 'Repasses no seu ritmo'],
      proximo: 'Episódio 2 · Monte o seu evento',
      fala: 'Perfil completo, conta Stripe pronta, a tarifa paga por quem compra e os repasses no seu ritmo. No próximo vídeo: montar o seu evento.',
    },
  ],
};
