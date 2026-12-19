// English translation of roteiros/organizador-06-financeiro.mjs (same scenes, same order).
export default {
  serie: 'DuGood for organizers',
  titulo: 'Finance and reports',
  subtitulo: 'Every sale, every payout and the month\'s results',
  cenas: [
    { fala: 'How much you sold, how much went to the organizations and how much you kept: it\'s all in Finance.' },
    {
      etapa: '1 · Statement',
      tomadas: [
        { fala: 'In the Statement, first the balance: what\'s already available, what Stripe will still release and the next payout to your bank.' },
        { fala: 'Then, the sales for the period, the organizations\' share with DuGood\'s fee, the fees and the net amount you kept.' },
        { fala: 'Each sale appears just as it is in your Stripe account, with the payment method and when the amount is released. You can search, filter and export to a spreadsheet.' },
      ],
    },
    {
      etapa: '2 · Monthly reports',
      tomadas: [
        { fala: 'In Monthly reports, pick the month and generate the PDF: the results of each event, with tickets, products, extra donations, the organizations\' share and yours.' },
        { fala: 'It also comes as a spreadsheet, in Portuguese, English or Spanish, and closed months stay saved in the history.' },
      ],
    },
    {
      fala: 'Balance and payouts at a glance, each sale just like in Stripe and the month\'s report as a PDF or spreadsheet. In the next episode: your team and AI.',
      lista: ['Balance and payouts at a glance', 'Each sale just like in Stripe', 'Monthly report as a PDF', 'Spreadsheet when you need it'],
      proximo: 'Episode 7 · Team and AI',
    },
  ],
};
