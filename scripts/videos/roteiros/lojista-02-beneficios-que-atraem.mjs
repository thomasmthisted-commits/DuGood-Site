// Série "DuGood para lojistas", episódio 2: criar e cuidar dos benefícios. Dados fictícios: Café Exemplo.
export default {
  id: 'lojista-02-beneficios-que-atraem',
  serie: 'DuGood para lojistas',
  episodio: 2,
  perfil: 'lojista',
  titulo: 'Benefícios que atraem',
  subtitulo: 'Um obrigado da sua marca para quem ajudou uma causa',
  cenas: [
    {
      tipo: 'abertura',
      fala: 'Cada benefício é um obrigado da sua loja para quem doou. Vamos criar um e ver como deixar os seus benefícios atraentes.',
    },
    {
      tipo: 'tela', cenario: 'pronta', url: '/MerchantDashboard?view=beneficios', etapa: '1 · O que oferecer',
      tomadas: [
        {
          antes: [{ botao: 'Novo benefício', esperar: 5000 }],
          destaque: { area: { x: 470, y: 160, w: 500, h: 340 } }, zoom: 1.4,
          fala: 'Escreva o benefício de um jeito claro, como quinze por cento de desconto em qualquer bebida, o valor do desconto e quantas vezes cada pessoa pode usar.',
        },
        {
          destaque: { area: { x: 470, y: 580, w: 500, h: 76 } }, zoom: 1.4,
          fala: 'Escolha como a pessoa usa: QR code lido na loja, um cupom com código ou um link que leva ao seu site.',
        },
        {
          destaque: { area: { x: 470, y: 660, w: 500, h: 160 } }, zoom: 1.4,
          fala: 'E quem desbloqueia: pelo nível de quem doa, de bronze a platina, ou por medalhas de uma categoria de causa, como educação ou animais.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'pronta', url: '/MerchantDashboard?view=beneficios', etapa: '2 · Uma escada de benefícios',
      tomadas: [
        {
          destaque: { texto: 'Meus benefícios na plataforma', caixa: true }, zoom: 1.15,
          fala: 'Dica: ofereça benefícios em níveis diferentes. Um simples no bronze e um especial nos níveis mais altos dão a quem doa um motivo para doar de novo.',
        },
        {
          destaque: { botao: 'Reativar' }, zoom: 1.6,
          fala: 'Pausar tira o benefício do ar até você reativar. E fique de olho na validade: benefício no ar é a sua marca sendo vista no app.',
        },
      ],
    },
    {
      tipo: 'fecho',
      lista: ['Benefício claro', 'Resgate por QR, cupom ou link', 'Níveis diferentes', 'Validade em dia'],
      proximo: 'Episódio 3 · Na loja e os clientes',
      fala: 'Benefício claro, o resgate do seu jeito, níveis diferentes e a validade em dia. No próximo vídeo: a validação na loja e os seus clientes.',
    },
  ],
};
