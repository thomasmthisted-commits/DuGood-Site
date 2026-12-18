// Episódio 7 da série "DuGood na prática": campanhas com link e QR code (criar, divulgar fora da base e medir o
// resultado de cada canal). Formato das cenas no roteiro 01.
export default {
  id: '07-campanhas',
  serie: 'DuGood na prática',
  episodio: 7,
  titulo: 'Campanhas com link e QR',
  subtitulo: 'Divulgue fora da base e saiba o que trouxe cada doação',
  cenas: [
    {
      tipo: 'abertura',
      fala: 'Um post no Instagram, um cartaz na padaria, uma empresa parceira: com as campanhas, você sabe quanto cada divulgação trouxe.',
    },
    {
      tipo: 'tela', cenario: 'campanhas', url: '/OrganizationDashboard?view=doadores.campanhas', etapa: '1 · Crie a campanha',
      tomadas: [
        {
          destaque: { botao: 'Nova campanha' }, clique: { botao: 'Nova campanha' }, zoom: 1.5,
          fala: 'Em Marketing, Campanhas, clique em Nova campanha. Cada campanha ganha um link e um QR code próprios.',
        },
        {
          antes: [
            { botao: 'Nova campanha', esperar: 2000 },
            { digitar: { seletor: "input[placeholder^='Nome (ex.']", texto: 'Stories do bazar de Natal' }, esperar: 600 },
          ],
          destaque: { area: { x: 462, y: 210, w: 518, h: 478 } }, zoom: 1.4,
          fala: 'Dê um nome, escolha o canal, o parceiro se houver e para onde o link leva: a página da instituição ou uma causa. Se quiser, ponha uma meta e as datas.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'campanhas', url: '/OrganizationDashboard?view=doadores.campanhas', etapa: '2 · Divulgue',
      tomadas: [
        {
          destaque: { area: { x: 300, y: 484, w: 176, h: 42 } }, zoom: 1.6,
          fala: 'Copie o link para o Instagram, o WhatsApp ou o site do parceiro. Baixe o QR code para cartazes e materiais impressos. Uma campanha para cada lugar.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'campanhas', url: '/OrganizationDashboard?view=doadores.campanhas', etapa: '3 · Meça o resultado',
      tomadas: [
        {
          destaque: { area: { x: 292, y: 136, w: 1108, h: 280 } }, zoom: 1.3,
          fala: 'Cada campanha mostra as visitas, quanto foi doado, quantos doadores, quantos novos e reativados, e as doações mensais que começaram por ela.',
        },
        {
          destaque: { botao: 'Enviar comunicado' }, clique: { botao: 'Enviar comunicado' }, zoom: 1.6,
          fala: 'A campanha mede a divulgação fora da base. Para avisar quem já doa, envie um comunicado ligado à campanha: as doações contam para ela.',
        },
      ],
    },
    {
      tipo: 'fecho',
      lista: ['Uma campanha por canal', 'Link e QR para divulgar', 'Compare os resultados', 'Repita o que funciona'],
      proximo: 'Episódio 8 · Doação no site da ONG',
      fala: 'Uma campanha para cada canal, o link e o QR para divulgar, os resultados lado a lado e mais do que funciona. No próximo vídeo: a doação no site da sua instituição.',
    },
  ],
};
