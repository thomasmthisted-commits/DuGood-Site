import type { Aba, Item, ItemIcone, Pagina, Secao } from './tipos';
import { cabecalho, juntar, lista, numerada, perguntas, secao } from '../lib/markdown';
import { taxaEventos, retornoOrganizador } from '../config';

const { dugood: taxaDuGood, ongMinima } = taxaEventos;

export const pagina: Pagina = {
  rota: '/eventos',
  nome: 'Eventos sociais',
  titulo: 'Eventos na DuGood: ingressos com impacto social',
  descricao: `Venda ingressos com ${taxaDuGood} para a DuGood e uma parte para ONGs. Lotes, Pix e cartão, QR Code no e-mail, check-in pelo celular e o dinheiro na sua conta.`,
  resumo: `Na DuGood, empresas, produtoras, pessoas, times e coletivos vendem os ingressos do evento em nome próprio e destinam uma parte de cada venda (a partir de ${ongMinima}) a até cinco ONGs aprovadas pela DuGood, ou fazem um evento beneficente com 100% das inscrições para uma ONG. A DuGood cobra ${taxaDuGood} do valor dos ingressos e produtos dos eventos organizados por terceiros, com lotes, portaria por QR Code, painel e financeiro incluídos; os eventos que a própria ONG organiza não têm taxa da DuGood. Incidem as tarifas do Pix ou do cartão (Stripe), que o organizador escolhe se paga ou se o comprador paga.`,
  servico: {
    nome: 'Venda de ingressos com impacto social',
    tipo: 'Plataforma de ingressos e inscrições para eventos com contribuição social',
    publico: 'Organizadores de eventos, produtoras, empresas, times, coletivos e ONGs',
    descricao: `Ingressos com uma parte de cada venda para até cinco ONGs ou com 100% para uma ONG: lotes, produtos, Pix e cartão, QR Code no e-mail, check-in pelo celular, painel em tempo real e o dinheiro na conta do organizador, por ${taxaDuGood} do valor vendido.`,
  },
  perguntas: [
    {
      p: 'Quanto custa vender ingressos pela DuGood?',
      r: `Nos eventos organizados por empresas, produtoras, pessoas, times ou coletivos, a DuGood cobra ${taxaDuGood} do valor bruto dos ingressos e produtos, com tudo incluído: lotes, portaria, painel, avisos, sorteios e relatórios, sem plano pago. Além disso, incidem as tarifas do Pix ou do cartão (Stripe), e você escolhe em cada evento se fica com elas ou se o comprador paga. Se a organizadora for a própria ONG, não há taxa da DuGood.`,
    },
    {
      p: 'Quanto vai para a ONG?',
      r: `Na venda em seu nome, você define o percentual de cada ONG, a partir de ${ongMinima} do valor, para até cinco ONGs, em todos os ingressos e produtos ou só em alguns. A doação extra que o comprador quiser fazer vai 100% para a causa. Num ingresso de R$ 100, por exemplo, com ${ongMinima} para a ONG e a tarifa paga pelo comprador: R$ 92 para você, R$ 4 para a ONG e R$ 4 para a DuGood.`,
    },
    {
      p: 'E se eu quiser doar 100% das inscrições?',
      r: `Também dá. No evento beneficente, cada inscrição é uma doação cobrada direto na conta da ONG escolhida. Quando quem organiza é uma empresa, uma pessoa ou outro terceiro, a DuGood fica com ${taxaDuGood} do valor; quando é a própria ONG, não há taxa da DuGood. Nos dois casos incidem as tarifas do meio de pagamento, que o participante pode cobrir.`,
    },
    {
      p: 'O dinheiro dos ingressos cai na minha conta?',
      r: 'Cai. Na venda em seu nome, você recebe por uma conta Stripe própria, no seu CPF ou CNPJ, e o comprovante sai no seu nome. A DuGood separa e repassa a cada ONG a parte dela, e você escolhe se o saldo vai para o banco todo dia, toda semana, todo mês ou quando pedir.',
    },
    {
      p: 'Como escolho a ONG?',
      r: 'Numa lista de ONGs parceiras já aprovadas pela DuGood, com a causa e a cidade de cada uma. Cada ONG vê exatamente o que vai receber e aprova a parceria antes de o evento ir ao ar; se uma recusar, dá para convidar outra.',
    },
    {
      p: 'Meu evento é pequeno. Vale a pena?',
      r: 'Vale. A DuGood funciona do mesmo jeito para um jantar entre amigos e para um evento de 20 mil pessoas: sem mensalidade e sem plano pago, você só paga quando vende.',
    },
    {
      p: 'Como funcionam o ingresso e a portaria?',
      r: 'Cada participante recebe o próprio ingresso com QR Code por e-mail, em PDF e na carteira do celular. Na entrada, a sua equipe escaneia pelo celular, sem aparelho extra, e um ingresso usado não passa duas vezes. A lista de inscritos sai em PDF para o plano B.',
    },
    {
      p: 'Como eu começo?',
      r: `Preencha o formulário curto desta página ou chame no WhatsApp. A DuGood cria a sua conta de organizador, fala com você ${retornoOrganizador} e ajuda a montar o primeiro evento e a escolher a ONG.`,
    },
  ],
};

export const heroi = {
  rotulo: 'Para organizadores de eventos',
  titulo: 'Seu evento com impacto social em cada ingresso.',
  lead: `Ingressos, lotes, portaria e financeiro num lugar só, por ${taxaDuGood}. E uma parte de cada venda vai para uma ONG que você escolhe.`,
};

/** A taxa: o exemplo de um ingresso de R$ 100 e a comparação com a taxa de serviço comum */
export const taxa: Secao & {
  exemplo: { valor: string; titulo: string; texto: string }[];
  comparacao: { nome: string; valor: string; texto: string; partes: { rotulo: string; largura: number }[] }[];
  nota: string;
  ong: Item;
} = {
  rotulo: 'Quanto custa',
  titulo: `${taxaDuGood} para a DuGood. ${ongMinima} para a causa.`,
  lead: 'Em muitas plataformas de ingressos, a taxa de serviço fica perto de 10% por ingresso, e nada disso vai para uma causa. Na DuGood, a taxa é menor e uma parte da venda vira doação com o nome do seu evento.',
  exemplo: [
    { valor: 'R$ 92', titulo: 'Para você', texto: 'Direto na sua conta, a cada venda.' },
    { valor: 'R$ 4', titulo: 'Para a ONG', texto: 'Que você escolheu. E você pode dar mais.' },
    { valor: 'R$ 4', titulo: 'Para a DuGood', texto: 'A plataforma completa, sem plano pago.' },
  ],
  comparacao: [
    { nome: 'Taxa de serviço comum', valor: 'R$ 10 para a plataforma', texto: 'Cerca de 10% por ingresso. Nada vai para uma causa.', partes: [{ rotulo: 'plataforma', largura: 10 }] },
    { nome: 'DuGood', valor: 'R$ 4 para a DuGood e R$ 4 para a ONG', texto: 'Menos da metade para a plataforma, e outra parte vira doação.', partes: [{ rotulo: 'DuGood', largura: 4 }, { rotulo: 'ONG', largura: 4 }] },
  ],
  nota: 'Num ingresso de R$ 100, com a parte mínima para a ONG. Você escolhe em cada evento se a tarifa do Pix ou do cartão (Stripe) fica com você ou se o comprador paga; no exemplo, ele paga.',
  ong: { titulo: 'É uma ONG?', texto: 'Nos eventos que a própria ONG organiza, não há taxa da DuGood: incidem só as tarifas do meio de pagamento, que o participante pode cobrir.' },
};

/** Os dois jeitos de ter uma causa no evento */
export const modelos: Secao & { itens: (Item & { rotulo: string; interesse: string })[]; garantias: Item[] } = {
  rotulo: 'Para onde vai o dinheiro',
  titulo: 'Dois jeitos de ter uma causa no seu evento.',
  lead: 'Escolha no próprio evento como ele ajuda: uma parte de cada venda ou toda a inscrição como doação.',
  itens: [
    {
      rotulo: 'Uma parte para ONGs',
      titulo: 'A venda é sua, com uma parte para a causa',
      texto: `Você vende ingressos e produtos em seu nome e define o percentual de até cinco ONGs, a partir de ${ongMinima}, em todos ou só em alguns itens. O dinheiro cai na sua conta e a DuGood repassa a parte de cada ONG. Taxa da DuGood: ${taxaDuGood}.`,
      interesse: 'venda',
    },
    {
      rotulo: '100% para uma ONG',
      titulo: 'O evento beneficente',
      texto: `Cada inscrição é uma doação, cobrada direto na conta da ONG. Organizado por uma empresa, uma pessoa ou outro terceiro, a DuGood fica com ${taxaDuGood}; organizado pela própria ONG, sem taxa da DuGood.`,
      interesse: 'integral',
    },
  ],
  garantias: [
    { titulo: 'Cada ONG aprova.', texto: 'A parceria só vale depois que ela aprova, vendo exatamente o que vai receber.' },
    { titulo: 'Repasse automático.', texto: 'A DuGood transfere a parte de cada ONG. Você não repassa nada.' },
    { titulo: 'Quem compra, vê.', texto: 'Na página do evento, quanto vai para cada instituição.' },
    { titulo: 'Novos doadores para a ONG,', texto: 'que passa a divulgar o seu evento para a rede dela.' },
  ],
};

/** O ingresso solidário no lugar do quilo de alimento */
export const solidario: Secao & { hoje: string; dugood: string; ganhos: Item[]; quem: string[] } = {
  rotulo: 'No lugar do quilo de alimento',
  titulo: 'O ingresso solidário, sem caminhão nem estoque.',
  lead: 'Não precisa ser um grande evento beneficente: de um jantar entre amigos a um evento de 20 mil pessoas, qualquer encontro pode ter uma causa.',
  hoje: 'Arrecadar, separar, armazenar e levar alimentos até a instituição. Validade, volume e transporte ficam por sua conta, e o quilo nem sempre é o que a ONG mais precisa.',
  dugood: 'A doação já está no ingresso e chega em dinheiro à ONG, que usa onde precisa. Sem logística, com valor rastreável e prestação de contas.',
  ganhos: [
    { titulo: 'Mais simples', texto: 'para quem compra: um clique, sem levar nada.' },
    { titulo: 'Mais transparente:', texto: 'você sabe quanto foi e para quem.' },
    { titulo: 'Mais impactante:', texto: 'impacto em reais, não em quilos.' },
  ],
  quem: ['Empresas', 'Produtoras', 'Assessorias esportivas', 'Times', 'Coletivos', 'Pessoas', 'ONGs'],
};

/** A escolha das ONGs: curadoria da DuGood */
export const instituicoes: Secao & { itens: Item[] } = {
  rotulo: 'Você escolhe a instituição',
  titulo: 'ONGs parceiras, já aprovadas pela DuGood.',
  itens: [
    { titulo: 'Curadoria da DuGood:', texto: 'só aparecem instituições aprovadas e prontas para receber.' },
    { titulo: 'Busca por nome,', texto: 'com a causa e a cidade de cada uma.' },
    { titulo: 'Até cinco ONGs', texto: 'no mesmo evento, cada uma com o seu percentual.' },
    { titulo: 'Você define o valor:', texto: `a partir de ${ongMinima}, e a doação extra de quem compra vai 100% para a causa.` },
  ],
};

/** O evento se monta em etapas */
export const montar: Secao & { itens: Item[] } = {
  rotulo: 'Simples de montar',
  titulo: 'O evento se monta em etapas, com o Du ao lado.',
  itens: [
    { titulo: 'Sem formulário gigante:', texto: 'Informações, Configurações, Distribuição e Publicação.' },
    { titulo: 'O Du explica cada etapa', texto: 'e destaca o que falta preencher.' },
    { titulo: 'Veja como a página fica', texto: 'antes de enviar.' },
    { titulo: 'Depois de no ar,', texto: 'cada bloco se edita na própria página do evento.' },
  ],
};

export const passos: Secao & { itens: Item[] } = {
  rotulo: 'Passo a passo',
  titulo: 'Do cadastro ao check-in.',
  lead: 'Sem planilha de pagamentos e sem lista no papel na porta.',
  itens: [
    { titulo: 'Fale com a DuGood', texto: `Pelo formulário ou pelo WhatsApp. Criamos a sua conta de organizador e falamos com você ${retornoOrganizador}.` },
    { titulo: 'Monte o evento', texto: 'Data, local, ingressos, lotes e produtos, com o Du explicando cada etapa.' },
    { titulo: 'Escolha as ONGs', texto: 'Uma parte para até cinco ONGs ou 100% para uma. O evento vai ao ar quando elas aprovam.' },
    { titulo: 'Venda e faça o check-in', texto: 'O ingresso chega por e-mail e a equipe valida o QR Code pelo celular.' },
  ],
};

/** O que o participante vê (prints de celular) */
export const participante: Secao & { telas: { print: string; legenda: string; alt: string }[] } = {
  rotulo: 'A experiência de quem compra',
  titulo: 'Comprar leva menos de um minuto, no celular.',
  lead: 'Com ou sem cadastro: nome, telefone e e-mail, e você escolhe os dados extras (CPF, nascimento, endereço). Pix ou cartão, com o preço do lote atual e o total na tela. E quem compra ganha pontos pela parte que vai para a causa e troca por benefícios nas marcas parceiras.',
  telas: [
    { print: 'evento-venda', legenda: 'A página do evento', alt: 'Página de uma corrida solidária no app DuGood, com data, horário, local, prazo das inscrições e o botão Comprar ingresso' },
    { print: 'inscricao-venda', legenda: 'Lotes, produtos e pontos', alt: 'Compra do ingresso no app DuGood: dados do comprador, kits no segundo lote, camiseta extra, total e os pontos que ele ganha' },
    { print: 'email-ingresso-venda', legenda: 'O ingresso no e-mail, com QR Code', alt: 'E-mail com o ingresso da corrida solidária, as informações do evento e o QR Code para a entrada' },
  ],
};

/** Ingresso, portaria e inscritos */
export const portaria: Secao & { itens: Item[] } = {
  rotulo: 'Ingresso, portaria e inscritos',
  titulo: 'Quem comprou, quem entrou e quanto entrou, numa tela.',
  lead: 'QR Code no e-mail e check-in no celular da equipe.',
  itens: [
    { titulo: 'Um ingresso por participante,', texto: 'por e-mail, em PDF e na carteira do celular.' },
    { titulo: 'A equipe escaneia pelo celular,', texto: 'sem aparelho extra. Ingresso usado não passa duas vezes.' },
    { titulo: 'Staff só na portaria,', texto: 'sem ver valores, e a lista de inscritos em PDF para o plano B.' },
    { titulo: 'Lista com busca e filtros', texto: 'por ingresso, lote e situação, em planilha ou PDF num clique.' },
    { titulo: 'Cortesias e inscrição manual,', texto: 'com ingresso e QR Code.' },
  ],
};

/** O financeiro do organizador */
export const financeiro: Secao & { itens: Item[] } = {
  rotulo: 'Financeiro',
  titulo: 'O dinheiro cai na sua conta, sem intermediário.',
  itens: [
    { titulo: 'Conta Stripe própria,', texto: 'no seu CPF ou CNPJ. O comprovante sai no seu nome.' },
    { titulo: 'Repasse ao banco', texto: 'diário, semanal, mensal ou quando você pedir.' },
    { titulo: 'Extrato e relatório mensal', texto: 'em PDF e planilha, por evento.' },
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
      texto: 'Até 20 lotes por ingresso, que viram sozinhos por quantidade ou por data, ou à mão. Produtos junto (camiseta, kit, estacionamento) e o estoque de cada lote em tempo real.',
      print: 'organizador-lotes',
      pendente: 'Bloco Ingressos e produtos com dois kits em lotes e a camiseta extra',
    },
    {
      aba: 'Dados da inscrição',
      texto: 'Nome, telefone e e-mail de cada comprador, sempre. CPF, data de nascimento, endereço e empresa você escolhe se pede, como obrigatório ou opcional.',
      print: 'organizador-dados-inscricao',
      pendente: 'Bloco Dados da inscrição aberto, com CPF e data de nascimento obrigatórios',
    },
    {
      aba: 'Quem paga a tarifa',
      texto: 'Em cada evento, você escolhe se a tarifa do Pix ou do cartão fica com você ou se o comprador paga.',
      print: 'organizador-taxa',
      pendente: 'Aba Configurações com os blocos Dados da inscrição e Taxa de pagamento',
    },
    {
      aba: 'E-mail e ingresso',
      texto: 'A cara do seu evento: a sua capa no e-mail e no ingresso, as instruções de entrada e uma mensagem para quem comprou.',
      print: 'organizador-email',
      pendente: 'Bloco Ingresso e e-mail aberto, com a capa do evento e a prévia',
    },
    {
      aba: 'Para onde vai o dinheiro',
      texto: 'A parte de cada ONG, para até cinco ONGs, e quem recebe a doação extra, ou 100% para uma ONG. Cada ONG aprova antes de o evento ir ao ar.',
      print: 'organizador-distribuicao',
      pendente: 'Aba Distribuição com a parte de cada ONG',
    },
    {
      aba: 'Equipe na entrada',
      texto: 'Um link para a sua equipe: quem entra pede acesso, você aprova, e a pessoa confirma as presenças pelo QR Code, sem ver valores.',
      print: 'organizador-staff',
      pendente: 'Aba Staff com o link e a equipe',
    },
  ],
};

export const painel: Secao & { abas: Aba[] } = {
  rotulo: 'Painel do organizador',
  titulo: 'Os números do evento em tempo real.',
  lead: 'A visão geral de todos os seus eventos e as estatísticas de cada um: vendas por dia, por ingresso e por lote, check-ins e o que pede a sua atenção.',
  abas: [
    {
      aba: 'Visão geral',
      texto: 'Vendas, inscritos e check-ins de todos os eventos, as inscrições dos últimos dias e os próximos eventos.',
      print: 'organizador-visao-geral',
      pendente: 'Painel do organizador, Visão geral',
    },
    {
      aba: 'Estatísticas',
      texto: 'A curva das vendas e o que saiu de cada ingresso, lote e produto, com as doações extras.',
      print: 'organizador-numeros',
      pendente: 'Aba Estatísticas de um evento',
    },
    {
      aba: 'Inscritos',
      texto: 'Arrecadação, inscritos e check-ins do evento, a lista com busca, planilha e PDF, e as abas Informações, Configurações, Times, Staff e Estatísticas.',
      print: 'organizador-inscritos',
      pendente: 'Página de um evento com a lista de inscritos',
    },
    {
      aba: 'Recebimento',
      texto: 'A sua conta Stripe, as tarifas do Pix e do cartão e a frequência dos repasses para o banco.',
      print: 'organizador-recebimento',
      pendente: 'Configurações, Recebimento',
    },
    {
      aba: 'Escanear ingressos',
      texto: 'Na entrada, o celular lê o QR Code do ingresso e confirma a presença com um toque.',
      print: 'organizador-scanner',
      pendente: 'Scanner de ingressos com uma validação confirmada',
    },
  ],
};

/** Tudo o que está incluso na taxa */
export const incluso: Secao & { itens: ItemIcone[] } = {
  rotulo: `Tudo incluso nos ${taxaDuGood}`,
  titulo: 'Uma plataforma completa, sem plano pago.',
  itens: [
    { icone: 'calendario', titulo: 'Lotes e estoque', texto: 'Até 20 lotes por ingresso, por data ou quantidade.' },
    { icone: 'presente', titulo: 'Produtos', texto: 'Camiseta, kit, estacionamento junto do ingresso.' },
    { icone: 'recibo', titulo: 'Pix e cartão', texto: 'Compra sem cadastro, no celular ou no computador.' },
    { icone: 'qr', titulo: 'Portaria', texto: 'QR Code, check-in pelo celular e staff só na entrada.' },
    { icone: 'estrela', titulo: 'Cortesias', texto: 'Inscrição manual com ingresso e QR Code.' },
    { icone: 'trofeu', titulo: 'Sorteios', texto: 'Entre os inscritos, com registro para conferência.' },
    { icone: 'usuarios', titulo: 'Equipe', texto: 'Acesso por pessoa: ver, editar ou nada, por área.' },
    { icone: 'times', titulo: 'Times', texto: 'O participante escolhe o time, e a arrecadação sai por time.' },
    { icone: 'mensagem', titulo: 'Três idiomas', texto: 'Português, inglês e espanhol para quem compra.' },
    { icone: 'folha', titulo: 'Sua marca', texto: 'Capa própria no e-mail e no ingresso.' },
    { icone: 'megafone', titulo: 'Avisos', texto: 'Atualizações por e-mail e notificação no app.' },
    { icone: 'documento', titulo: 'Relatórios', texto: 'Extrato e relatório mensal em PDF e planilha.' },
    { icone: 'codigo', titulo: 'Conectar IA', texto: 'Use o Claude ou o ChatGPT com o seu painel.' },
  ],
};

export const historia: Secao = {
  rotulo: 'De onde viemos',
  titulo: 'A DuGood nasceu num evento beneficente.',
  lead: 'A ideia surgiu na organização do Ecoswim, uma competição beneficente de natação da Poli-USP. Engajar as pessoas e deixar claro para onde ia cada doação era difícil. Os eventos da DuGood resolvem justamente isso.',
};

export const outros: ItemIcone[] = [
  { icone: 'folha', titulo: 'É uma ONG?', texto: 'A ONG cria os próprios eventos no painel, sem taxa da DuGood, e aceita os eventos que organizadores propõem em favor dela.', href: '/ongs' },
  { icone: 'estrela', titulo: 'É uma empresa?', texto: 'Faça o seu evento com impacto social, patrocine um evento ou receba o evento no seu espaço, validando os ingressos como lojista parceiro.', href: '/empresas' },
];

export const contato = {
  titulo: 'Vamos fazer o seu evento valer mais?',
  lead: `Deixe só o básico: criamos a sua conta de organizador e falamos com você ${retornoOrganizador}, pelo WhatsApp ou pelo e-mail, para montar o primeiro evento e escolher a ONG.`,
  itens: [
    { titulo: 'Sem mensalidade:', texto: 'você só paga quando vende.' },
    { titulo: 'Ajuda para montar', texto: 'o primeiro evento, do ingresso à portaria.' },
    { titulo: 'ONGs já aprovadas', texto: 'para você escolher, se ainda não tiver uma.' },
  ] as Item[],
  formulario: 'Quero vender ingressos com a DuGood',
  whatsapp: 'Olá, DuGood! Quero organizar um evento com vocês.',
};

export const markdown = (site: URL | undefined) =>
  juntar(
    cabecalho(pagina, site),
    secao(
      taxa.titulo,
      taxa.lead,
      'Num ingresso de R$ 100, na DuGood:',
      lista(taxa.exemplo.map((e) => ({ titulo: `${e.valor} ${e.titulo.replace(/^Para/, 'para')}:`, texto: e.texto }))),
      taxa.nota,
      `**${taxa.ong.titulo}** ${taxa.ong.texto}`,
    ),
    secao(modelos.titulo, modelos.lead, lista(modelos.itens.map((i) => ({ titulo: `${i.rotulo}: ${i.titulo.toLowerCase()}.`, texto: i.texto }))), lista(modelos.garantias)),
    secao(solidario.titulo, solidario.lead, `Como é hoje: ${solidario.hoje}`, `Com a DuGood: ${solidario.dugood}`, lista(solidario.ganhos), `Quem pode organizar: ${solidario.quem.join(', ').toLowerCase()}.`),
    secao(instituicoes.titulo, lista(instituicoes.itens)),
    secao(montar.titulo, lista(montar.itens)),
    secao(passos.titulo, passos.lead, numerada(passos.itens)),
    secao(participante.titulo, participante.lead),
    secao(personalize.titulo, personalize.lead, lista(personalize.abas.map((a) => ({ titulo: `${a.aba}:`, texto: a.texto })))),
    secao(portaria.titulo, portaria.lead, lista(portaria.itens)),
    secao(financeiro.titulo, lista(financeiro.itens)),
    secao(painel.titulo, painel.lead ?? '', lista(painel.abas.map((a) => ({ titulo: `${a.aba}:`, texto: a.texto })))),
    secao(`${incluso.rotulo}: ${incluso.titulo.toLowerCase()}`, lista(incluso.itens.map((i) => ({ titulo: `${i.titulo}:`, texto: i.texto })))),
    secao(historia.titulo, historia.lead),
    perguntas(pagina.perguntas),
    secao('Contato', `${contato.lead} Formulário em ${new URL('/eventos#contato', site).href}.`),
  );
