// Série "DuGood para lojistas", episódio 3: validar na loja, clientes e QR codes de doação. Dados fictícios: Café Exemplo.
export default {
  id: 'lojista-03-na-loja-e-clientes',
  serie: 'DuGood para lojistas',
  episodio: 3,
  perfil: 'lojista',
  titulo: 'Na loja e os clientes',
  subtitulo: 'Receba bem quem chegou até você depois de doar',
  cenas: [
    {
      tipo: 'abertura',
      fala: 'Alguém doou, desbloqueou o seu benefício e chegou na loja. Vamos ver como validar e conhecer esses clientes.',
    },
    {
      tipo: 'tela', cenario: 'pronta', camera: 'beneficio', url: '/MerchantDashboard?view=beneficios.validar', etapa: '1 · Validar na loja',
      tomadas: [
        {
          antes: [{ botao: 'Iniciar Scanner', esperar: 6000 }],
          destaque: { area: { x: 292, y: 84, w: 676, h: 290 } }, zoom: 1.3,
          fala: 'Abra Validar benefício no celular e aponte a câmera para o QR code que o cliente mostra. O app confere o benefício e quantos usos ainda restam.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'pronta', url: '/MerchantDashboard?view=beneficios.clientes', etapa: '2 · Os seus clientes',
      tomadas: [
        {
          destaque: { area: { x: 292, y: 80, w: 1104, h: 300 } }, zoom: 1.2,
          fala: 'Em Clientes você conhece quem chegou pela DuGood: estado, faixa etária e escolaridade de um público que se importa com impacto social.',
        },
        {
          rolar: { texto: 'Mais Recente', folga: 120 },
          destaque: { area: { x: 292, y: 100, w: 1104, h: 700 } }, zoom: 1.05,
          fala: 'E a lista, com contato, validações e a última visita. Dá para ordenar por quem mais usa e chamar no WhatsApp.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'pronta', camera: 'beneficio', url: '/MerchantDashboard?view=doacoes', etapa: '3 · Ponto de apoio',
      tomadas: [
        {
          destaque: { texto: 'Validar QR code de doação', caixa: true }, zoom: 1.3,
          fala: 'E se uma instituição escolher a sua loja como ponto de apoio, aqui você lê o QR code que a pessoa recebeu no e-mail da doação.',
        },
      ],
    },
    {
      tipo: 'fecho',
      lista: ['QR code lido na hora', 'Usos sob controle', 'Clientes que se importam', 'Sua loja como ponto de apoio'],
      proximo: 'Episódio 4 · Equipe e IA',
      fala: 'QR code lido na hora, usos sob controle e clientes que se importam com impacto social. No próximo episódio: a sua equipe e a IA.',
    },
  ],
};
