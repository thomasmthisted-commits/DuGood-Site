// English translation of roteiros/01-primeiros-passos.mjs (same scenes, same order).
export default {
  serie: 'DuGood in practice',
  titulo: 'First steps',
  subtitulo: 'Your organization ready to receive donations',
  cenas: [
    { fala: 'Let\'s get your organization ready to receive donations on DuGood. There are just a few steps, and I\'ll show you each one.' },
    { etapa: 'Overview', tomadas: [
      { fala: 'As soon as you open the panel, the Overview shows the first steps. The next one is always highlighted.' },
      { fala: 'Start with the organization\'s profile.' },
    ] },
    { etapa: '1 · Profile', tomadas: [
      { fala: 'The profile is the page donors see before they donate. Use a high-resolution logo and real photos of your projects.' },
      { fala: 'In the description, say in a few lines what you do, for whom and where. Concrete numbers build trust.' },
      { fala: 'Then check how it looks in See public profile.' },
    ] },
    { etapa: '2 · Payouts', tomadas: [
      { fala: 'In Payouts, connect the organization\'s Stripe account. You only do this once, and that\'s where the donations go.' },
      { fala: 'This is also where you choose the payment methods. DuGood charges no fee: the organization gets one hundred percent, and only Stripe charges its own fee.' },
    ] },
    { etapa: '3 · Documents', tomadas: [
      { fala: 'In Documents, sign the Fundraising Agreement. It\'s a single agreement that covers all your regular causes and events.' },
      { fala: 'Right below, upload the documents it asks for. The certificates\' expiry dates are filled in automatically, and with everything up to date, the review goes faster.' },
    ] },
    { etapa: '4 · First cause', tomadas: [
      { fala: 'Now, the first cause. Click New cause.' },
    ] },
    { etapa: '4 · First cause', tomadas: [
      { fala: 'The draft opens right away, and you build it in three stages: information, settings and publishing.' },
      { fala: 'Use a concrete title, like tutoring for eighty children. Describe the impact in a few lines, with a realistic goal and real photos.' },
    ] },
    { etapa: '5 · Publishing', tomadas: [
      { fala: 'At the end, send it for approval. The cause goes under review and, as soon as DuGood approves it, it goes live. Then just share the link.' },
    ] },
    { fala: 'Done: profile, payouts, agreement and your first cause. In the next video, how to write a cause that convinces.', lista: ['Complete profile', 'Payouts connected', 'Agreement and documents', 'First cause live'], proximo: 'Episode 2 · A cause that convinces' },
  ],
  // Textos da tela e o que se digita
  textos: {
    "Faltam 5 passos": "5 steps left"
  },
};
