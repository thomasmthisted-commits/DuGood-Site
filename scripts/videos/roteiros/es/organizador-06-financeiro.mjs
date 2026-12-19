// Traducción al español de roteiros/organizador-06-financeiro.mjs (mismas escenas, mismo orden).
export default {
  serie: 'DuGood para organizadores',
  titulo: 'Finanzas e informes',
  subtitulo: 'Cada venta, cada transferencia y el resultado del mes',
  cenas: [
    { fala: 'Cuánto vendiste, cuánto fue para las instituciones y cuánto quedó para ti: todo está en Finanzas.' },
    {
      etapa: '1 · Extracto',
      tomadas: [
        { fala: 'En el Extracto, primero el saldo: lo que ya está disponible, lo que Stripe todavía va a liberar y la próxima transferencia a tu banco.' },
        { fala: 'Después, las ventas del período, la parte de las instituciones con la tasa de DuGood, las tarifas y el neto que quedó para ti.' },
        { fala: 'Cada venta aparece tal como está en tu cuenta de Stripe, con el medio de pago y cuándo se libera el valor. Puedes buscar, filtrar y exportar en hoja de cálculo.' },
      ],
    },
    {
      etapa: '2 · Informes mensuales',
      tomadas: [
        { fala: 'En Informes mensuales, elige el mes y genera el PDF: el resultado de cada evento, con entradas, productos, donación extra, la parte de las instituciones y la tuya.' },
        { fala: 'También sale en hoja de cálculo, en portugués, inglés o español, y los meses cerrados quedan guardados en el historial.' },
      ],
    },
    {
      fala: 'Saldo y transferencias a la vista, cada venta como en Stripe y el informe del mes en PDF o en hoja de cálculo. En el próximo episodio: tu equipo y la IA.',
      lista: ['Saldo y transferencias a la vista', 'Cada venta como en Stripe', 'Informe del mes en PDF', 'Hoja de cálculo cuando la necesites'],
      proximo: 'Episodio 7 · Equipo e IA',
    },
  ],
};
