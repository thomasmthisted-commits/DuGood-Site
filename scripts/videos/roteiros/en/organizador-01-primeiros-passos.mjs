// English translation of roteiros/organizador-01-primeiros-passos.mjs (same scenes, same order).
export default {
  serie: 'DuGood for organizers',
  titulo: 'First steps',
  subtitulo: 'Your panel ready to sell tickets that do good',
  cenas: [
    { fala: 'Do you organize races, concerts or parties and want to help a cause? On DuGood, every ticket is also a donation. Let\'s get your panel ready.' },
    {
      etapa: 'Overview',
      tomadas: [
        { fala: 'The Overview sums up your events: registrants, check-ins, tickets to validate and your next event.' },
        { fala: 'Needs your action shows what\'s waiting for you, like an event awaiting the organization\'s approval.' },
      ],
    },
    {
      etapa: '1 · Profile',
      tomadas: [
        { fala: 'In Settings, start with your profile: logo, a sentence about you and your website. It shows up on the page of every event you create.' },
      ],
    },
    {
      etapa: '2 · Payouts',
      tomadas: [
        { fala: 'In Payouts, open your Stripe account, as an individual or a company. On sales in your name, the money lands there and the receipt is issued in your name.' },
        { fala: 'The card or Pix fee is always paid by the buyer: it\'s added to the price at checkout.' },
        { fala: 'And you choose when your balance goes to your bank: every day, every week, every month or whenever you ask.' },
      ],
    },
    {
      etapa: '3 · Your first event',
      tomadas: [
        { fala: 'All set. In My events, click New event to build your first one.' },
      ],
    },
    {
      fala: 'Profile complete, Stripe account ready, the fee paid by the buyer and payouts at your own pace. In the next video: building your event.',
      lista: ['Profile complete', 'Stripe account ready', 'Fee paid by the buyer', 'Payouts at your own pace'],
      proximo: 'Episode 2 · Build your event',
    },
  ],
};
