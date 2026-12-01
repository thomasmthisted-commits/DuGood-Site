import type { Aba, Item, ItemIcone, Pagina, Secao } from './tipos';
import { cabecalho, juntar, lista, numerada, perguntas, secao } from '../lib/markdown';

export const pagina: Pagina = {
  rota: '/eventos',
  nome: 'Eventos sociais',
  titulo: 'Eventos sociais na DuGood: ingressos com impacto social',
  descricao:
    'Torne o seu evento mais social: 100% das inscrições para uma ONG ou venda em seu nome com uma parte para ONGs. Ingresso por QR Code e check-in pelo celular.',
  resumo:
    'Na DuGood, qualquer pessoa, time, coletivo ou empresa pode tornar o seu evento mais social, de encontros pequenos a eventos de 20 mil pessoas, de dois jeitos: com 100% das inscrições para a ONG escolhida, sem comissão da DuGood, ou vendendo os ingressos em nome próprio, com uma parte de cada venda para até cinco ONGs. O participante recebe o ingresso com QR Code por e-mail, e a entrada é validada pelo celular.',
  servico: {
    nome: 'Eventos sociais com inscrição por doação ou venda com contribuição social',
    tipo: 'Gestão de inscrições e ingressos para eventos beneficentes',
    publico: 'Organizadores de eventos, coletivos, times e empresas',
    descricao:
      'Eventos em favor de ONGs da plataforma: com 100% das inscrições para uma ONG ou com venda em nome do organizador e uma parte para até cinco ONGs, com ingresso por QR Code, check-in pelo celular e doação por times.',
  },
  perguntas: [
    {
      p: 'Meu evento é pequeno. Vale a pena fazer pela DuGood?',
      r: 'Vale. Todos podem contribuir, e tornar o seu evento mais social é uma ótima forma de fazer isso. A DuGood funciona do mesmo jeito para um encontro pequeno e para um evento de 20 mil pessoas: a inscrição vira doação e o ingresso chega por e-mail.',
    },
    {
      p: 'Quanto custa organizar um evento na DuGood?',
      r: 'Depende do jeito que você escolher. Com 100% para a ONG, a DuGood não cobra comissão sobre as inscrições: incidem só as tarifas do meio de pagamento (cartão ou Pix), que o participante pode cobrir. Na venda em seu nome, a DuGood cobra uma taxa de administração sobre a venda dos ingressos e produtos, combinada com cada organizador, que nunca sai da parte das ONGs nem da doação extra. As tarifas do meio de pagamento ficam com você ou são pagas pelo comprador, como você escolher no evento.',
    },
    {
      p: 'Posso vender os ingressos em meu nome e doar só uma parte?',
      r: 'Pode. Você define quanto do valor de cada ingresso ou produto vai para as ONGs, para até cinco ONGs, em todos os itens ou só em alguns, e a doação extra que o participante quiser fazer vai 100% para uma delas. Para cada ingresso, você vê quanto vai para cada ONG, a tarifa do cartão ou do Pix e quanto fica para você.',
    },
    {
      p: 'Quem recebe o dinheiro das inscrições?',
      r: 'Com 100% para a ONG, a ONG escolhida recebe todas as doações. Na venda em seu nome, o pagamento cai na sua conta de recebimentos (pessoa física, com CPF, ou jurídica, com CNPJ), o comprovante sai no seu nome e a DuGood repassa a cada ONG a parte dela. Nos dois jeitos, o evento só vai ao ar depois que as ONGs aceitam; se uma recusar, dá para convidar outra.',
    },
    {
      p: 'Preciso ser uma ONG para organizar um evento?',
      r: 'Não. Pessoas, coletivos, times e empresas podem organizar eventos em favor de uma ONG da plataforma. A própria ONG também pode criar eventos pelo painel dela.',
    },
    {
      p: 'Como funciona o ingresso?',
      r: 'Cada inscrição gera um ingresso com QR Code, enviado no e-mail de confirmação. Na entrada, o organizador, a ONG ou um lojista parceiro escaneia o ingresso pelo celular.',
    },
    {
      p: 'Dá para fazer uma competição entre times?',
      r: 'Dá. Com a doação por times, o participante escolhe o time na inscrição, e a arrecadação e os ingressos validados saem separados por time.',
    },
    {
      p: 'Como eu começo?',
      r: 'Preencha o formulário desta página. A DuGood cria o seu acesso de organizador e ajuda a montar o primeiro evento e a escolher a ONG, se vocês ainda não tiverem uma.',
    },
  ],
};

export const heroi = {
  rotulo: 'Eventos sociais',
  titulo: 'Todos podem contribuir. Seu evento também.',
  lead: 'Tornar o seu evento mais social é uma ótima forma de fazer o bem. Na DuGood, você escolhe: 100% das inscrições para a ONG, sem comissão, ou a venda em seu nome com uma parte de cada ingresso para a causa. Ingresso por QR Code e check-in pelo celular.',
};

/** Todos podem contribuir: de eventos pequenos a eventos de 20 mil pessoas */
export const escala: Secao & { itens: (Item & { tamanho: string })[]; quem: string[] } = {
  rotulo: 'Do pequeno ao gigante',
  titulo: 'De eventos pequenos a eventos de 20 mil pessoas.',
  lead: 'Não precisa ser um grande evento beneficente para contribuir. Qualquer encontro pode ter uma causa, e na DuGood a inscrição funciona do mesmo jeito, seja qual for o tamanho.',
  itens: [
    { tamanho: 'Pequeno', titulo: 'Entre amigos e colegas', texto: 'Um jantar, um torneio da firma, um encontro do time ou da turma: a inscrição vira doação.' },
    { tamanho: 'Médio', titulo: 'Na comunidade', texto: 'Festas, campeonatos e eventos de associações, escolas e coletivos, com times e metas de arrecadação.' },
    { tamanho: 'Grande', titulo: 'Até 20 mil pessoas', texto: 'Corridas, competições e festivais: inscrições, ingressos e check-in na entrada, tudo pelo celular.' },
  ],
  quem: ['Pessoas', 'Times', 'Coletivos', 'Empresas', 'ONGs'],
};

/** Os dois jeitos de fazer o evento: 100% para a ONG ou venda do organizador com contribuição social */
export const modelos: Secao & { itens: (Item & { rotulo: string })[]; transparencia: { titulo: string; itens: Item[] } } = {
  rotulo: 'Como funciona',
  titulo: 'Dois jeitos de fazer o seu evento.',
  lead: 'Escolha no próprio evento como ele ajuda: toda a inscrição como doação ou uma parte de cada venda para a causa.',
  itens: [
    {
      rotulo: '100% para a ONG',
      titulo: 'A inscrição é a doação',
      texto: 'Cada inscrição é uma doação para a ONG escolhida, que recebe 100% do valor. A DuGood não cobra comissão: incidem só as tarifas do meio de pagamento, que o participante pode cobrir.',
    },
    {
      rotulo: 'Venda em seu nome',
      titulo: 'Uma parte de cada venda para a causa',
      texto: 'Você vende ingressos e produtos em seu nome e define quanto vai para até cinco ONGs, em todos os itens ou só em alguns. A doação extra do participante vai 100% para uma delas, e a DuGood repassa a cada ONG a parte dela.',
    },
  ],
  transparencia: {
    titulo: 'Na venda em seu nome, tudo às claras.',
    itens: [
      { titulo: 'Até cinco ONGs.', texto: 'Cada uma com a sua porcentagem, em todos os ingressos e produtos ou só em alguns.' },
      { titulo: 'Doação extra.', texto: 'O que o participante doar a mais vai 100% para a ONG que você marcar.' },
      { titulo: 'Quanto fica de cada venda.', texto: 'Para cada ingresso, a parte de cada ONG, a tarifa do cartão ou do Pix e quanto fica para você.' },
      { titulo: 'Taxa combinada.', texto: 'A taxa de administração da DuGood é combinada com cada organizador e nunca sai da parte das ONGs nem da doação extra.' },
      { titulo: 'Repasse pela DuGood.', texto: 'O pagamento cai na sua conta, o comprovante sai no seu nome e a DuGood repassa a cada ONG a parte dela.' },
    ],
  },
};

/** O que o participante vê: a inscrição e o ingresso no e-mail (prints de celular) */
export const participante: Secao & { telas: { print: string; legenda: string; alt: string }[] } = {
  rotulo: 'Para quem se inscreve',
  titulo: 'Inscrição em poucos toques, ingresso no e-mail.',
  lead: 'O participante escolhe o ingresso, os produtos e o time, informa os dados que você pediu e paga com cartão ou Pix, com ou sem conta na DuGood. Dá para inscrever mais pessoas no mesmo pedido, cada uma com o próprio ingresso com QR Code.',
  telas: [
    { print: 'inscricao-evento', legenda: 'Os dados que você pediu', alt: 'Inscrição em um evento no app DuGood: nome, telefone, CPF, data de nascimento e empresa' },
    { print: 'inscricao-ingressos', legenda: 'Ingressos, lotes e produtos', alt: 'Escolha do ingresso no lote à venda, da camiseta, do time e da doação extra na inscrição' },
    { print: 'email-ingresso', legenda: 'O ingresso no e-mail, com a sua capa', alt: 'E-mail de confirmação com a capa do evento, a saudação, as informações do evento e o QR Code' },
  ],
};

/** Tudo o que o organizador ajusta no evento (galeria com os prints das configurações) */
export const personalize: Secao & { abas: Aba[] } = {
  rotulo: 'Personalize tudo',
  titulo: 'Cada detalhe do evento do seu jeito.',
  lead: 'Da divisão do dinheiro ao e-mail do ingresso, tudo se ajusta na própria página do evento, bloco por bloco: também a visibilidade (público ou só com o link) e o prazo das inscrições.',
  abas: [
    {
      aba: 'Ingressos e lotes',
      texto: 'Ingressos e produtos com preço, estoque e descrição. Venda em lotes que viram sozinhos ao vender a quantidade ou no dia marcado, ou quando você quiser.',
      print: 'organizador-ingressos',
      pendente: 'Bloco Ingressos e produtos aberto, com um ingresso em três lotes e uma camiseta',
    },
    {
      aba: 'Dados da inscrição',
      texto: 'Nome completo e telefone de cada inscrito, sempre. CPF, data de nascimento, endereço e empresa você escolhe se pede, como obrigatório ou opcional.',
      print: 'organizador-dados-inscricao',
      pendente: 'Bloco Dados da inscrição aberto, com CPF e data de nascimento obrigatórios',
    },
    {
      aba: 'Quem paga a tarifa',
      texto: 'A tarifa do cartão ou do Pix fica com a organização, é somada ao valor que o comprador paga ou o comprador escolhe. Na venda em seu nome: fica com você ou o comprador paga.',
      print: 'organizador-taxa',
      pendente: 'Aba Configurações com os blocos Dados da inscrição e Taxa de pagamento',
    },
    {
      aba: 'E-mail e ingresso',
      texto: 'Instruções do ingresso, uma mensagem no e-mail de confirmação e o visual nos eventos que você cria: a capa do evento no lugar do cabeçalho da DuGood e o Du mantido, trocado pelo seu logo ou tirado.',
      print: 'organizador-email',
      pendente: 'Bloco Ingresso e e-mail aberto, com a capa do evento e a prévia',
    },
    {
      aba: 'Para onde vai o dinheiro',
      texto: '100% para uma ONG ou a venda em seu nome, com a parte de cada ONG e quem recebe a doação extra. Cada ONG aceita antes de o evento ir ao ar.',
      print: 'organizador-modelos',
      pendente: 'Aba Distribuição com os dois modelos e a contribuição social',
    },
    {
      aba: 'Equipe na entrada',
      texto: 'Um link para a sua equipe: quem entra pede acesso, você aprova, e a pessoa vê a lista de inscritos e confirma as presenças pelo QR Code, sem ver valores.',
      print: 'organizador-staff',
      pendente: 'Aba Staff com o link e a equipe',
    },
  ],
};

/** Depois de publicado: comunicação, análises e sorteios (um print para cada) */
export const comunicacao: Secao & { blocos: (Item & { rotulo: string; print: string; alt: string })[] } = {
  rotulo: 'Depois de publicado',
  titulo: 'Comunicação, análises e sorteios.',
  lead: 'Com o evento no ar, tudo o que acontece fica num só lugar, do primeiro inscrito ao último check-in.',
  blocos: [
    {
      rotulo: 'Comunicação',
      titulo: 'Fale com quem se inscreveu.',
      texto: 'Mande atualizações por e-mail e notificação no app para todos os inscritos ou só para alguns, escolhidos por time, ingresso ou empresa, com fotos e vídeos. Quem pediu para não receber fica de fora.',
      print: 'organizador-comunicacao',
      alt: 'Envio de atualização aos inscritos de um evento, com público, canal, título e mensagem',
    },
    {
      rotulo: 'Análises',
      titulo: 'Os números do evento na hora.',
      texto: 'Compras, ingressos e produtos vendidos de cada tipo, doações extras, a curva das inscrições e a arrecadação de cada time. A lista de inscritos sai em planilha ou em PDF para a portaria.',
      print: 'organizador-estatisticas',
      alt: 'Aba Estatísticas de um evento com compras, ingressos e produtos vendidos e a progressão de inscritos',
    },
    {
      rotulo: 'Sorteios',
      titulo: 'Sorteios entre os inscritos.',
      texto: 'Sorteie brindes entre todos os inscritos ou por time, com quantos ganhadores quiser. O sorteio é feito pela DuGood e fica registrado para conferência.',
      print: 'organizador-sorteios',
      alt: 'Tela de sorteios do organizador com um sorteio salvo e um já realizado',
    },
  ],
};

export const passos: Secao & { itens: Item[] } = {
  rotulo: 'Passo a passo',
  titulo: 'Do evento criado ao check-in.',
  lead: 'Quem se inscreve apoia a causa e recebe o ingresso por e-mail. Sem planilha de pagamentos e sem lista no papel na porta.',
  itens: [
    { titulo: 'Crie o evento', texto: 'Data, horário, local, prazo de inscrição, meta e doação mínima, com fotos e descrição.' },
    { titulo: 'Escolha as ONGs', texto: '100% para uma ONG ou a venda em seu nome com a parte de cada ONG. O evento vai ao ar quando as ONGs aceitam; se uma recusar, dá para convidar outra.' },
    { titulo: 'Inscrições abertas', texto: 'Cada inscrição gera um ingresso com QR Code no e-mail de confirmação.' },
    { titulo: 'Check-in na entrada', texto: 'O celular lê o ingresso e confirma a presença, com o histórico de todas as validações.' },
  ],
};

export const recursos: ItemIcone[] = [
  { icone: 'coracao', titulo: 'Sem comissão no 100% para a ONG', texto: 'Com toda a inscrição para a ONG, a DuGood não cobra comissão. Na venda em seu nome, a taxa é combinada com você e nunca sai da parte das ONGs.' },
  { icone: 'times', titulo: 'Times', texto: 'Doação por time: o participante escolhe o seu na inscrição, e a competição também é de arrecadação.' },
  { icone: 'qr', titulo: 'Quem valida', texto: 'O ingresso pode ser escaneado pelo organizador, pela ONG ou por um lojista parceiro que recebe o evento.' },
  { icone: 'megafone', titulo: 'Vitrine no app', texto: 'O evento aparece em Eventos Beneficentes, para os doadores da DuGood, e tem link próprio para divulgar.' },
];

export const historia: Secao = {
  rotulo: 'De onde viemos',
  titulo: 'A DuGood nasceu num evento beneficente.',
  lead: 'A ideia surgiu na organização do Ecoswim, uma competição beneficente de natação da Poli-USP. Engajar as pessoas e deixar claro para onde ia cada doação era difícil. Os eventos da DuGood resolvem justamente isso.',
};

export const painel: Secao & { abas: Aba[] } = {
  rotulo: 'Painel do organizador',
  titulo: 'O evento inteiro na palma da mão.',
  abas: [
    {
      aba: 'Visão geral',
      texto: 'Eventos no ar, inscritos, check-ins e ingressos a validar, as inscrições mês a mês e os próximos eventos, com atalho para o scanner.',
      print: 'organizador-geral',
      pendente: 'Painel do organizador, tela "Visão geral", com os números e o gráfico de inscrições',
    },
    {
      aba: 'Meus eventos',
      texto: 'Todos os eventos do organizador, em montagem, no ar ou aguardando a aprovação das ONGs.',
      print: 'organizador-eventos',
      pendente: 'Painel do organizador, "Meus eventos", com um evento no ar e outro aguardando a ONG',
    },
    {
      aba: 'Página do evento',
      texto: 'Arrecadação, inscritos e check-ins de cada evento, a lista de inscritos com busca, planilha e PDF, inscrições manuais e as abas Informações, Configurações, Times, Staff e Estatísticas.',
      print: 'organizador-evento',
      pendente: 'Painel do organizador, página de um evento com inscritos e check-ins (use um evento de teste)',
    },
    {
      aba: 'Escanear ingressos',
      texto: 'Na entrada, o celular lê o QR Code do ingresso e confirma a presença com um toque.',
      print: 'organizador-scanner',
      pendente: 'Painel do organizador: scanner de ingressos com uma validação confirmada',
    },
  ],
};

export const outros: ItemIcone[] = [
  { icone: 'folha', titulo: 'É uma ONG?', texto: 'A ONG cria eventos direto no próprio painel, ou aceita os eventos que organizadores propõem em favor dela.', href: '/ongs' },
  { icone: 'estrela', titulo: 'É uma empresa?', texto: 'Patrocine um evento social ou receba o evento no seu espaço, validando os ingressos como lojista parceiro.', href: '/empresas' },
];

export const contato = {
  titulo: 'Vamos tirar o seu evento do papel.',
  lead: 'Conte o que vocês estão planejando. Ajudamos a montar o evento na plataforma e a encontrar a ONG certa, se ainda não tiverem uma.',
  formulario: 'Quero organizar um evento',
};

export const markdown = (site: URL | undefined) =>
  juntar(
    cabecalho(pagina, site),
    secao(escala.titulo, escala.lead, lista(escala.itens.map((i) => ({ titulo: `${i.tamanho} (${i.titulo.toLowerCase()}):`, texto: i.texto }))), `Quem pode organizar: ${escala.quem.join(', ').toLowerCase()}.`),
    secao(modelos.titulo, modelos.lead, lista(modelos.itens.map((i) => ({ titulo: `${i.rotulo}: ${i.titulo.toLowerCase()}.`, texto: i.texto }))), `### ${modelos.transparencia.titulo}`, lista(modelos.transparencia.itens)),
    secao(passos.titulo, passos.lead, numerada(passos.itens)),
    secao(participante.titulo, participante.lead),
    secao(personalize.titulo, personalize.lead, lista(personalize.abas.map((a) => ({ titulo: `${a.aba}:`, texto: a.texto })))),
    secao(comunicacao.titulo, comunicacao.lead, lista(comunicacao.blocos.map((b) => ({ titulo: `${b.rotulo}:`, texto: b.texto })))),
    secao('Recursos', lista(recursos.map((i) => ({ titulo: `${i.titulo}:`, texto: i.texto })))),
    secao(painel.titulo, lista(painel.abas.map((a) => ({ titulo: `${a.aba}:`, texto: a.texto })))),
    secao(historia.titulo, historia.lead),
    perguntas(pagina.perguntas),
    secao('Contato', `${contato.lead} Formulário em ${new URL('/eventos#contato', site).href}.`),
  );
