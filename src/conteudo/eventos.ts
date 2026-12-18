import type { Aba, Item, ItemIcone, Pagina, Secao } from './tipos';
import { cabecalho, juntar, lista, numerada, perguntas, secao } from '../lib/markdown';
import { taxaEventos, retornoOrganizador } from '../config';

const taxaDuGood = `${taxaEventos.dugood}%`;
const ongMinima = `${taxaEventos.ongMinima}%`;
const minimoTotal = `${taxaEventos.dugood + taxaEventos.ongMinima}%`;

/** Os dois caminhos da página: quem organiza o evento */
export const perfis = [
  { id: 'organizador', botao: 'Sou organizador, empresa ou produtora', curto: 'Organizador ou empresa', texto: 'Empresas, produtoras, assessorias, times e pessoas.' },
  { id: 'ong', botao: 'Sou uma ONG', curto: 'ONG', texto: 'O evento beneficente da sua instituição.', interesse: 'ong' },
] as const;
export type Perfil = (typeof perfis)[number]['id'];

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
      perfil: 'organizador',
      p: 'Quanto custa vender ingressos pela DuGood?',
      r: `A DuGood cobra ${taxaDuGood} do valor bruto dos ingressos e produtos, com tudo incluído: lotes, portaria, painel, avisos, sorteios e relatórios, sem plano pago. Em troca, pelo menos ${ongMinima} de cada venda vai para uma ONG que você escolhe: no mínimo, ${minimoTotal} saem do ingresso, e metade disso vira doação. Incidem também as tarifas do Pix ou do cartão (Stripe), e você escolhe em cada evento se fica com elas ou se o comprador paga.`,
    },
    {
      perfil: 'organizador',
      p: 'Quanto eu preciso doar?',
      r: `No mínimo ${ongMinima} do valor de cada ingresso ou produto, e daí para cima você escolhe: 10%, 30%, metade ou tudo, para até cinco ONGs, em todos os itens ou só em alguns. A doação extra que o comprador quiser fazer vai 100% para a causa. Num ingresso de R$ 100 com o mínimo e a tarifa paga pelo comprador: R$ 92 para você, R$ 4 para a ONG e R$ 4 para a DuGood.`,
    },
    {
      perfil: 'organizador',
      p: 'E se eu quiser doar tudo?',
      r: `Dá. No evento beneficente, cada inscrição é uma doação cobrada direto na conta da ONG escolhida, e a DuGood fica com os ${taxaDuGood}. Incidem as tarifas do meio de pagamento, que o participante pode cobrir.`,
    },
    {
      perfil: 'organizador',
      p: 'O dinheiro dos ingressos cai na minha conta?',
      r: 'Cai. Você recebe por uma conta Stripe própria, no seu CPF ou CNPJ, e o comprovante sai no seu nome. A DuGood separa e repassa a cada ONG a parte dela, e você escolhe se o saldo vai para o banco todo dia, toda semana, todo mês ou quando pedir.',
    },
    {
      perfil: 'organizador',
      p: 'Como escolho a ONG?',
      r: 'Numa lista de ONGs parceiras já aprovadas pela DuGood, com a causa e a cidade de cada uma. Cada ONG vê exatamente o que vai receber e aprova a parceria antes de o evento ir ao ar; se uma recusar, dá para convidar outra.',
    },
    {
      perfil: 'organizador',
      p: 'Meu evento é pequeno. Vale a pena?',
      r: 'Vale. A DuGood funciona do mesmo jeito para um jantar entre amigos e para um evento de 20 mil pessoas: sem mensalidade e sem plano pago, você só paga quando vende.',
    },
    {
      perfil: 'ong',
      p: 'A ONG paga alguma taxa para fazer um evento?',
      r: 'Não. Nos eventos que a própria ONG organiza, a DuGood não cobra taxa sobre as inscrições nem pelas ferramentas. Incidem só as tarifas do Pix ou do cartão (Stripe), e a ONG pode deixar que o participante cubra essas tarifas.',
    },
    {
      perfil: 'ong',
      p: 'Para onde vai o dinheiro das inscrições?',
      r: 'Para a conta da ONG: cada inscrição é uma doação, e quem se inscreve pode doar a mais. O ingresso com QR Code chega por e-mail, e a entrada é validada pelo celular.',
    },
    {
      perfil: 'ong',
      p: 'Um organizador pode fazer um evento em favor da minha ONG?',
      r: 'Pode. Empresas, produtoras e pessoas escolhem ONGs aprovadas pela DuGood e destinam a elas uma parte de cada venda. A ONG vê exatamente o que vai receber e aprova antes de o evento ir ao ar; a DuGood repassa a parte dela automaticamente, e a ONG ganha novos doadores.',
    },
    {
      perfil: 'ong',
      p: 'Minha ONG ainda não está na DuGood. Como começo?',
      r: `Preencha o formulário desta página ou chame no WhatsApp. A DuGood fala com você ${retornoOrganizador}, faz o cadastro da ONG e ajuda a montar o primeiro evento.`,
    },
    {
      p: 'Como funcionam o ingresso e a portaria?',
      r: 'Cada participante recebe o próprio ingresso com QR Code por e-mail, em PDF e na carteira do celular. Na entrada, a equipe escaneia pelo celular, sem aparelho extra, e um ingresso usado não passa duas vezes. A lista de inscritos sai em PDF para o plano B.',
    },
  ],
};

export const heroi = {
  rotulo: 'Ingresso solidário',
  titulo: 'O ingresso que já vem com a doação.',
  lead: 'Sem caminhão, sem estoque, sem quilo de alimento: uma parte de cada ingresso vira dinheiro para uma ONG, que usa onde mais precisa.',
  pergunta: 'Quem vai organizar o evento?',
};

/** A tese, logo depois da abertura: três ideias, a terceira muda com o caminho (taxa baixa ou taxa zero) */
export const tese: Secao & { itens: (Item & { icone: ItemIcone['icone']; ong?: Item })[] } = {
  rotulo: 'A nossa tese',
  titulo: 'Doar no ingresso é mais simples, mais transparente e rende mais.',
  itens: [
    {
      icone: 'pacote',
      titulo: 'Sem logística nem estoque',
      texto: 'Nada de arrecadar, separar, guardar e levar alimentos. O quilo nem sempre é o que a ONG mais precisa; o dinheiro, sim.',
    },
    {
      icone: 'ingresso',
      titulo: 'A doação já vem no ingresso',
      texto: 'Quem compra não leva nada: a doação está no preço e chega à ONG com valor rastreável e prestação de contas.',
    },
    {
      icone: 'porcento',
      titulo: 'Taxa baixa, com a doação inclusa',
      texto: `${taxaDuGood} para a DuGood e pelo menos ${ongMinima} para a causa: no mínimo ${minimoTotal} saem do ingresso, e metade disso vira doação.`,
      ong: { titulo: 'Taxa zero para a ONG', texto: 'No evento que a própria ONG organiza, a DuGood não cobra taxa: incidem só as tarifas do Pix ou do cartão.' },
    },
  ],
};

/** Organizador: o simulador de quanto vai para a causa */
export const taxa: Secao & { garantias: ItemIcone[]; nota: string } = {
  rotulo: 'Faça a conta',
  titulo: `Taxa de ${taxaDuGood}. E você escolhe quanto doa.`,
  lead: `Em muitas plataformas de ingressos, a taxa de serviço fica perto de ${taxaEventos.mercado}% e nada vai para uma causa. Aqui, o mínimo para a causa é ${ongMinima}, e daí para cima quem decide é você: arraste e veja.`,
  garantias: [
    { icone: 'escudo', titulo: 'Cada ONG aprova', texto: 'vendo exatamente o que vai receber.' },
    { icone: 'repetir', titulo: 'Repasse automático', texto: 'da parte de cada ONG. Você não repassa nada.' },
    { icone: 'busca', titulo: 'Quem compra, vê', texto: 'quanto vai para cada instituição.' },
    { icone: 'usuarios', titulo: 'Novos doadores', texto: 'para a ONG, que divulga o seu evento.' },
  ],
  nota: 'Simulação sem as tarifas do Pix ou do cartão (Stripe): em cada evento você escolhe se fica com elas ou se o comprador paga. A doação extra de quem compra vai 100% para a causa.',
};

/** ONG: o evento beneficente sem taxa */
export const ong: Secao & { itens: Item[]; parceria: Item } = {
  rotulo: 'Para ONGs',
  titulo: 'Taxa zero no evento da sua ONG.',
  lead: 'A ONG cria o evento direto no painel dela, e cada inscrição é uma doação para a ONG. Sem taxa da DuGood sobre as inscrições e sem pagar pelas ferramentas.',
  itens: [
    { titulo: 'A inscrição é a doação,', texto: 'com doação mínima, meta e a doação extra de quem quiser dar mais.' },
    { titulo: 'Tarifas do Pix ou do cartão', texto: '(Stripe), que a ONG pode deixar o participante cobrir.' },
    { titulo: 'Vitrine no app:', texto: 'o evento aparece em Eventos Beneficentes para os doadores da DuGood.' },
  ],
  parceria: {
    titulo: 'Eventos de terceiros em favor da sua ONG.',
    texto: 'Empresas e produtoras escolhem ONGs aprovadas pela DuGood e destinam a elas uma parte de cada venda. A ONG aprova antes, recebe o repasse automático e ganha novos doadores.',
  },
};

/** Passo a passo de cada caminho */
export const passos: Secao & { organizador: Item[]; ong: Item[] } = {
  rotulo: 'Como funciona',
  titulo: 'Do primeiro contato ao check-in.',
  organizador: [
    { titulo: 'Fale com a DuGood', texto: `Formulário ou WhatsApp. Falamos com você ${retornoOrganizador} e criamos o seu acesso.` },
    { titulo: 'Monte o evento', texto: 'Ingressos, lotes e produtos, com o Du explicando cada etapa.' },
    { titulo: 'Escolha as ONGs', texto: 'Até cinco, cada uma com o seu percentual. Elas aprovam e o evento vai ao ar.' },
    { titulo: 'Venda e faça o check-in', texto: 'O ingresso chega por e-mail e a equipe valida pelo celular.' },
  ],
  ong: [
    { titulo: 'Fale com a DuGood', texto: `Formulário ou WhatsApp. Falamos com você ${retornoOrganizador} e cadastramos a ONG, se preciso.` },
    { titulo: 'Crie o evento no painel', texto: 'Data, local, ingressos, doação mínima e meta, com fotos.' },
    { titulo: 'Inscrições abertas', texto: 'Cada inscrição gera um ingresso com QR Code no e-mail.' },
    { titulo: 'Check-in na entrada', texto: 'O celular lê o ingresso e confirma a presença.' },
  ],
};

/** Tudo num lugar só: uma galeria de abas por caminho */
export const plataforma: Secao & { organizador: Aba[]; ong: Aba[] } = {
  rotulo: 'Tudo num lugar só',
  titulo: 'Escolha um assunto e veja a tela.',
  organizador: [
    {
      aba: 'Escolha das ONGs',
      texto: `ONGs parceiras já aprovadas pela DuGood, com causa e cidade. Até cinco no mesmo evento, cada uma com o seu percentual, a partir de ${ongMinima} somadas.`,
      print: 'organizador-instituicoes',
      pendente: 'Escolha da instituição na criação do evento',
    },
    {
      aba: 'Montagem em etapas',
      texto: 'Informações, Configurações, Distribuição e Publicação, com o Du destacando o que falta e a prévia da página antes de enviar.',
      print: 'organizador-montar',
      pendente: 'Montagem do evento em etapas',
    },
    {
      aba: 'Ingressos e lotes',
      texto: 'Até 20 lotes por ingresso, que viram sozinhos por quantidade ou data. Produtos junto (camiseta, kit, estacionamento) e o estoque em tempo real.',
      print: 'organizador-lotes',
      pendente: 'Bloco Ingressos e produtos',
    },
    {
      aba: 'Divisão de cada venda',
      texto: 'Quanto vai para cada ONG, a tarifa e quanto fica com você, ingresso por ingresso. A DuGood repassa a parte das ONGs.',
      print: 'organizador-distribuicao',
      pendente: 'Aba Distribuição com a parte de cada ONG',
    },
    {
      aba: 'Ingresso e e-mail',
      texto: 'A sua capa no e-mail e no ingresso, as instruções de entrada e uma mensagem para quem comprou.',
      print: 'organizador-email',
      pendente: 'Bloco Ingresso e e-mail',
    },
    {
      aba: 'Portaria e inscritos',
      texto: 'QR Code lido pelo celular da equipe, sem aparelho extra; ingresso usado não passa duas vezes. Lista com busca, planilha, PDF e cortesias.',
      print: 'organizador-inscritos',
      pendente: 'Página de um evento com a lista de inscritos',
    },
    {
      aba: 'Financeiro',
      texto: 'Conta Stripe própria, no seu CPF ou CNPJ, com repasse ao banco diário, semanal, mensal ou quando pedir. Extrato e relatório mensal.',
      print: 'organizador-recebimento',
      pendente: 'Configurações, Recebimento',
    },
    {
      aba: 'Painel em tempo real',
      texto: 'Vendas, inscritos e check-ins de todos os eventos, e as estatísticas de cada um por dia, ingresso e lote.',
      print: 'organizador-visao-geral',
      pendente: 'Painel do organizador, Visão geral',
    },
  ],
  ong: [
    {
      aba: 'Eventos da ONG',
      texto: 'Os eventos da ONG no painel dela, com arrecadação, inscritos e check-ins de cada um.',
      print: 'ong-painel-eventos',
      pendente: 'Painel da ONG, Eventos',
    },
    {
      aba: 'Ingressos e lotes',
      texto: 'Ingressos e produtos com preço, estoque e lotes que viram sozinhos por quantidade ou data.',
      print: 'organizador-lotes',
      pendente: 'Bloco Ingressos e produtos',
    },
    {
      aba: 'Dados da inscrição',
      texto: 'Nome, telefone e e-mail sempre; CPF, nascimento, endereço e empresa você escolhe se pede.',
      print: 'organizador-dados-inscricao',
      pendente: 'Bloco Dados da inscrição',
    },
    {
      aba: 'Quem paga a tarifa',
      texto: 'A tarifa do Pix ou do cartão fica com a ONG, é somada ao valor ou o participante escolhe cobrir.',
      print: 'organizador-taxa',
      pendente: 'Blocos Dados da inscrição e Taxa de pagamento',
    },
    {
      aba: 'Ingresso e e-mail',
      texto: 'A capa do evento no e-mail e no ingresso, com as instruções de entrada.',
      print: 'organizador-email',
      pendente: 'Bloco Ingresso e e-mail',
    },
    {
      aba: 'Portaria e equipe',
      texto: 'Um link para a equipe: quem entra pede acesso, você aprova, e a pessoa confirma presenças pelo QR Code, sem ver valores.',
      print: 'organizador-staff',
      pendente: 'Aba Staff com o link e a equipe',
    },
  ],
};

/** O que o participante vê (prints de celular) */
export const participante: Secao & { itens: Item[]; telas: { print: string; legenda: string; alt: string }[] } = {
  rotulo: 'Para quem compra',
  titulo: 'Menos de um minuto, no celular.',
  itens: [
    { titulo: 'Com ou sem cadastro:', texto: 'nome, telefone e e-mail, e os dados extras que você pedir.' },
    { titulo: 'Pix ou cartão,', texto: 'com o preço do lote atual e o total na tela.' },
    { titulo: 'Ingresso com QR Code', texto: 'por e-mail, em PDF e na carteira do celular.' },
    { titulo: 'Pontos pela doação,', texto: 'trocados por benefícios nas marcas parceiras.' },
  ],
  telas: [
    { print: 'evento-venda', legenda: 'A página do evento', alt: 'Página de uma corrida solidária no app DuGood, com data, horário, local, prazo das inscrições, o organizador e o botão Comprar ingresso' },
    { print: 'inscricao-venda', legenda: 'A compra', alt: 'Compra do ingresso no app DuGood em três etapas (ingressos, inscritos e pagamento): escolha do kit de 5 km ou de 10 km, com o lote e o preço de cada um' },
    { print: 'email-ingresso-venda', legenda: 'O ingresso', alt: 'E-mail com o ingresso da corrida solidária, as informações do evento e o QR Code para a entrada' },
  ],
};

/** Tudo o que está incluso */
export const incluso: Secao & { rotuloOng: string; itens: ItemIcone[] } = {
  rotulo: `Tudo incluso nos ${taxaDuGood}`,
  rotuloOng: 'Tudo incluso, sem custo',
  titulo: 'Uma plataforma completa, sem plano pago.',
  itens: [
    { icone: 'calendario', titulo: 'Lotes e estoque', texto: 'Até 20 lotes por ingresso.' },
    { icone: 'presente', titulo: 'Produtos', texto: 'Camiseta, kit, estacionamento.' },
    { icone: 'cartao', titulo: 'Pix e cartão', texto: 'Compra sem cadastro.' },
    { icone: 'qr', titulo: 'Portaria', texto: 'Check-in pelo celular.' },
    { icone: 'estrela', titulo: 'Cortesias', texto: 'Inscrição manual com QR Code.' },
    { icone: 'trofeu', titulo: 'Sorteios', texto: 'Com registro para conferência.' },
    { icone: 'usuarios', titulo: 'Equipe', texto: 'Acesso por pessoa e por área.' },
    { icone: 'mensagem', titulo: 'Três idiomas', texto: 'Português, inglês e espanhol.' },
    { icone: 'folha', titulo: 'Sua marca', texto: 'Capa no e-mail e no ingresso.' },
    { icone: 'megafone', titulo: 'Avisos', texto: 'E-mail e notificação no app.' },
    { icone: 'documento', titulo: 'Relatórios', texto: 'Extrato mensal em PDF e planilha.' },
    { icone: 'codigo', titulo: 'Conectar IA', texto: 'Claude ou ChatGPT no seu painel.' },
  ],
};

export const historia: Secao = {
  rotulo: 'De onde viemos',
  titulo: 'A DuGood nasceu num evento beneficente.',
  lead: 'A ideia surgiu na organização do Ecoswim, uma competição beneficente de natação da Poli-USP. Engajar as pessoas e deixar claro para onde ia cada doação era difícil. Os eventos da DuGood resolvem justamente isso.',
};

export const outros: ItemIcone[] = [
  { icone: 'folha', titulo: 'É uma ONG?', texto: 'Capte doações, emita recibos e organize eventos sem taxa da DuGood.', href: '/ongs' },
  { icone: 'estrela', titulo: 'É uma empresa?', texto: 'Patrocine um evento ou receba o evento no seu espaço como lojista parceiro.', href: '/empresas' },
];

export const contato = {
  titulo: 'Vamos fazer o seu evento valer mais?',
  lead: `Deixe só o básico: falamos com você ${retornoOrganizador}, pelo WhatsApp ou pelo e-mail, criamos o seu acesso e ajudamos a montar o primeiro evento.`,
  itens: [
    { titulo: 'Sem mensalidade:', texto: 'você só paga quando vende.' },
    { titulo: 'Ajuda para montar', texto: 'o primeiro evento, do ingresso à portaria.' },
    { titulo: 'ONGs já aprovadas', texto: 'para os organizadores escolherem.' },
  ] as Item[],
  formulario: 'Quero fazer meu evento na DuGood',
  whatsapp: 'Olá, DuGood! Quero organizar um evento com vocês.',
};

const abas = (as: Aba[]) => lista(as.map((a) => ({ titulo: `${a.aba}:`, texto: a.texto })));

export const markdown = (site: URL | undefined) =>
  juntar(
    cabecalho(pagina, site),
    secao(`${tese.rotulo}: ${tese.titulo.toLowerCase()}`, lista(tese.itens.map((i) => ({ titulo: `${i.titulo}:`, texto: i.texto }))), `Para ONGs: ${tese.itens[2].ong!.texto}`),
    secao(
      `Para organizadores, empresas e produtoras: ${taxa.titulo.replace('. E', ', e').replace('.', '').toLowerCase()}`,
      taxa.lead,
      'Exemplos num ingresso de R$ 100, sem as tarifas do meio de pagamento:',
      lista([
        `Com o mínimo (${ongMinima} para a causa): R$ 92 para o organizador, R$ 4 para a ONG e R$ 4 para a DuGood.`,
        'Com 20% para a causa: R$ 76 para o organizador, R$ 20 para as ONGs e R$ 4 para a DuGood.',
        `Em muitas plataformas de ingressos: cerca de R$ ${taxaEventos.mercado} de taxa e nada para uma causa.`,
      ]),
      taxa.nota,
      lista(taxa.garantias.map((g) => ({ titulo: `${g.titulo}:`, texto: g.texto }))),
    ),
    secao(`${ong.rotulo}: ${ong.titulo.replace('Taxa', 'taxa').replace('.', '')}`, ong.lead, lista(ong.itens), `**${ong.parceria.titulo}** ${ong.parceria.texto}`),
    secao(`${passos.rotulo} para organizadores: ${passos.titulo.toLowerCase().replace('.', '')}`, numerada(passos.organizador)),
    secao(`${passos.rotulo} para ONGs`, numerada(passos.ong)),
    secao(`${plataforma.rotulo}: organizador`, abas(plataforma.organizador)),
    secao(`${plataforma.rotulo}: ONG`, abas(plataforma.ong)),
    secao(participante.titulo, lista(participante.itens)),
    secao(`${incluso.rotulo} (para ONGs, sem custo): ${incluso.titulo.toLowerCase()}`, lista(incluso.itens.map((i) => ({ titulo: `${i.titulo}:`, texto: i.texto })))),
    secao(historia.titulo, historia.lead),
    perguntas(pagina.perguntas),
    secao('Contato', `${contato.lead} Formulário em ${new URL('/eventos#contato', site).href}.`),
  );
