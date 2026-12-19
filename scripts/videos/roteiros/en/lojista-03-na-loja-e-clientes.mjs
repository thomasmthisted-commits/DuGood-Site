// English translation of roteiros/lojista-03-na-loja-e-clientes.mjs (same scenes, same order).
export default {
  serie: 'DuGood for merchants',
  titulo: 'In store and your customers',
  subtitulo: 'Welcome those who came to you after donating',
  cenas: [
    { fala: 'Someone donated, unlocked your benefit and walked into your store. Let\'s see how to validate it and get to know these customers.' },
    {
      etapa: '1 · Validating in store',
      tomadas: [
        { fala: 'Open Validate benefit on your phone and point the camera at the QR code the customer shows you. The app checks the benefit and how many uses are left.' },
      ],
    },
    {
      etapa: '2 · Your customers',
      tomadas: [
        { fala: 'In Customers you get to know who came through DuGood: state, age range and education of an audience that cares about social impact.' },
        { fala: 'And the list, with contact info, validations and the last visit. You can sort by who uses it most and reach out on WhatsApp.' },
      ],
    },
    {
      etapa: '3 · Support point',
      tomadas: [
        { fala: 'And if an organization chooses your store as a support point, this is where you scan the QR code the person got in their donation email.' },
      ],
    },
    {
      fala: 'QR codes scanned on the spot, uses under control and customers who care about social impact. In the next episode: your team and AI.',
      lista: ['QR code scanned on the spot', 'Uses under control', 'Customers who care', 'Your store as a support point'],
      proximo: 'Episode 4 · Team and AI',
    },
  ],
};
