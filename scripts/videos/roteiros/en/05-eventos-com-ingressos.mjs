// English translation of roteiros/05-eventos-com-ingressos.mjs (same scenes, same order).
export default {
  serie: 'DuGood in practice',
  titulo: 'Events with tickets',
  subtitulo: 'Set up the event in five steps and check in attendees with a QR code',
  cenas: [
    { fala: 'A dinner, a race, a bazaar: on DuGood, the ticket is already the donation. Let\'s set up an event from start to finish.' },
    { etapa: '1 · New event', tomadas: [
      { fala: 'In Events, click New event. The draft opens right away and the setup goes in five short steps.' },
    ] },
    { etapa: '2 · Step-by-step setup', tomadas: [
      { fala: 'First, the event: name, description, date, location and the photo. The date and address also go on the ticket.' },
      { fala: 'Next, the tickets. Use batches: an early-bird batch for those who sign up early, which switches on its own when it sells out or on the date you choose.' },
      { fala: 'For registration, name and phone are always required. Ask only for what the event really needs: the fewer fields, the more people finish.' },
      { fala: 'Under fundraising, the goal, who pays the card or Pix fee, and the accepted methods. DuGood charges the organization no fee.' },
      { fala: 'In the review, check each step, see how the page looks and send it for approval. The DuGood team lets you know when the event goes live.' },
    ] },
    { etapa: '3 · Registration', tomadas: [
      { fala: 'Once live, the event page shows the date, location and deadline. People sign up on their phone, even without a DuGood account.' },
      { fala: 'They choose the tickets, fill in each attendee\'s details and pay. The ticket with a QR code arrives by email.' },
    ] },
    { etapa: '4 · Attendees and check-in', tomadas: [
      { fala: 'On the event page you follow the amount raised, the attendees and how many have already checked in.' },
      { fala: 'The attendee list comes as a spreadsheet or a PDF for the door. On the day, the team scans each ticket\'s QR code in Scan tickets.' },
    ] },
    { fala: 'Batches for early sign-ups, only the details that matter, the fee and methods agreed, and check-in with a QR code. In the next video: announcements to your whole base.', lista: ['Batches for early birds', 'Only the details that matter', 'Fee and payment methods', 'Check-in with a QR code'], proximo: 'Episode 6 · Announcements' },
  ],
  // Textos da tela e o que se digita
  textos: {
    // o passo do assistente (no menu, Captação tem o mesmo nome)
    "Arrecadação": { "seletor": "text=\"Fundraising\" >> nth=1" },
    "inscrever-se": "to register"
  },
};
