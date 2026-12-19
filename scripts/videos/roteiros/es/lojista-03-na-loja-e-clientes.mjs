// Traducción al español de roteiros/lojista-03-na-loja-e-clientes.mjs (mismas escenas, mismo orden).
export default {
  serie: 'DuGood para comercios',
  titulo: 'En la tienda y tus clientes',
  subtitulo: 'Recibe bien a quien llegó a ti después de donar',
  cenas: [
    { fala: 'Alguien donó, desbloqueó tu beneficio y llegó a la tienda. Veamos cómo validarlo y conocer a estos clientes.' },
    {
      etapa: '1 · Validar en la tienda',
      tomadas: [
        { fala: 'Abre Validar beneficio en el celular y apunta la cámara al código QR que muestra el cliente. La app revisa el beneficio y cuántos usos quedan.' },
      ],
    },
    {
      etapa: '2 · Tus clientes',
      tomadas: [
        { fala: 'En Clientes conoces a quien llegó por DuGood: estado, rango de edad y escolaridad de un público al que le importa el impacto social.' },
        { fala: 'Y la lista, con contacto, validaciones y la última visita. Puedes ordenar por quien más usa y escribirle por WhatsApp.' },
      ],
    },
    {
      etapa: '3 · Punto de apoyo',
      tomadas: [
        { fala: 'Y si una institución elige tu tienda como punto de apoyo, aquí lees el código QR que la persona recibió en el correo de la donación.' },
      ],
    },
    {
      fala: 'Código QR leído al momento, usos bajo control y clientes a los que les importa el impacto social. En el próximo episodio: tu equipo y la IA.',
      lista: ['Código QR leído al momento', 'Usos bajo control', 'Clientes a los que les importa', 'Tu tienda como punto de apoyo'],
      proximo: 'Episodio 4 · Equipo e IA',
    },
  ],
};
