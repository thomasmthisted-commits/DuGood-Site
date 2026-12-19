// Série "DuGood para organizadores", episódio 6 (último): extrato, saldo e repasses, e os relatórios mensais.
export default {
  id: 'organizador-06-financeiro',
  serie: 'DuGood para organizadores',
  episodio: 6,
  perfil: 'organizador',
  titulo: 'Financeiro e relatórios',
  subtitulo: 'Cada venda, cada repasse e o resultado do mês',
  cenas: [
    {
      tipo: 'abertura',
      fala: 'Quanto vendeu, quanto foi para as instituições e quanto ficou com você: está tudo no Financeiro.',
    },
    {
      tipo: 'tela', cenario: 'organizador', url: '/EventOrganizerDashboard?view=financeiro.extrato', etapa: '1 · Extrato',
      tomadas: [
        {
          destaque: { texto: 'Saldo e repasses', exato: true, caixa: true }, zoom: 1.3,
          fala: 'No Extrato, primeiro o saldo: o que já está disponível, o que a Stripe ainda vai liberar e o próximo repasse para o seu banco.',
        },
        {
          destaque: { texto: 'Parte das ONGs e tarifas', exato: true, caixa: true, subir: 1 }, zoom: 1.2,
          fala: 'Depois, as vendas do período, a parte das instituições com a taxa da DuGood, as tarifas e o líquido que ficou com você.',
        },
        {
          rolar: { texto: 'Valor', folga: 60 },
          destaque: { area: { x: 313, y: 40, w: 1062, h: 850 } }, zoom: 1.05,
          fala: 'Cada venda aparece como está na sua conta Stripe, com o meio de pagamento e quando o valor é liberado. Dá para buscar, filtrar e exportar em planilha.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'organizador', url: '/EventOrganizerDashboard?view=financeiro.relatorios', etapa: '2 · Relatórios mensais',
      tomadas: [
        {
          destaque: { botao: 'Gerar relatório' }, clique: true, zoom: 1.5,
          fala: 'Em Relatórios mensais, escolha o mês e gere o PDF: o resultado de cada evento, com ingressos, produtos, doação extra, a parte das instituições e a sua.',
        },
        {
          destaque: { texto: 'Histórico de relatórios', exato: false, caixa: false, subir: 1 }, zoom: 1.4,
          fala: 'Também sai em planilha, em português, inglês ou espanhol, e os meses fechados ficam guardados no histórico.',
        },
      ],
    },
    {
      tipo: 'fecho',
      lista: ['Saldo e repasses à vista', 'Cada venda como na Stripe', 'Relatório do mês em PDF', 'Planilha quando precisar'],
      proximo: 'Episódio 7 · Equipe e IA',
      fala: 'Saldo e repasses à vista, cada venda como na Stripe e o relatório do mês em PDF ou planilha. No próximo episódio: a sua equipe e a IA.',
    },
  ],
};
