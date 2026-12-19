// Traducción al español de roteiros/organizador-01-primeiros-passos.mjs (mismas escenas, mismo orden).
export default {
  serie: 'DuGood para organizadores',
  titulo: 'Primeros pasos',
  subtitulo: 'Tu panel listo para vender entradas que hacen el bien',
  cenas: [
    { fala: '¿Organizas carreras, conciertos o fiestas y quieres ayudar a una causa? En DuGood, cada entrada también es una donación. Vamos a dejar tu panel listo.' },
    {
      etapa: 'Resumen',
      tomadas: [
        { fala: 'El Resumen muestra tus eventos: inscritos, check-ins, entradas por validar y tu próximo evento.' },
        { fala: 'En Lo que requiere acción aparece lo que te espera, como un evento que aguarda la aprobación de la institución.' },
      ],
    },
    {
      etapa: '1 · Perfil',
      tomadas: [
        { fala: 'En Configuración, empieza por el perfil: logo, una frase sobre ti y tu sitio web. Aparece en la página de cada uno de tus eventos.' },
      ],
    },
    {
      etapa: '2 · Cobros',
      tomadas: [
        { fala: 'En Cobros, abre tu cuenta de Stripe, como persona física o empresa. En las ventas a tu nombre, el dinero llega ahí y el comprobante sale a tu nombre.' },
        { fala: 'La tarifa de la tarjeta o de Pix siempre la paga quien compra: se suma al valor en el momento del pago.' },
        { fala: 'Y tú eliges cuándo pasa el saldo a tu banco: cada día, cada semana, cada mes o cuando lo pidas.' },
      ],
    },
    {
      etapa: '3 · El primer evento',
      tomadas: [
        { fala: 'Listo. En Mis eventos, haz clic en Nuevo evento para armar el primero.' },
      ],
    },
    {
      fala: 'Perfil completo, cuenta de Stripe lista, la tarifa pagada por quien compra y las transferencias a tu ritmo. En el próximo video: armar tu evento.',
      lista: ['Perfil completo', 'Cuenta de Stripe lista', 'Tarifa pagada por quien compra', 'Transferencias a tu ritmo'],
      proximo: 'Episodio 2 · Arma tu evento',
    },
  ],
};
