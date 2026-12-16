import type { Aba, Item, ItemIcone, Pagina, Secao } from './tipos';
import { politica, pontos } from './comum';
import { leisIncentivo, niveis } from '../config';
import { setores, textos as diagnostico } from './diagnostico';
import { cabecalho, juntar, lista, numerada, perguntas, secao } from '../lib/markdown';

export const pagina: Pagina = {
  rota: '/empresas',
  nome: 'Para empresas',
  titulo: 'DuGood para empresas: doação incentivada e benefícios',
  descricao:
    'Ofereça um benefício a quem doa e ganhe público, vitrine e marketing de impacto, ou faça a doação incentivada com curadoria. Sem custo para estar na DuGood.',
  resumo:
    'Empresas participam da DuGood por dois caminhos, sem pagar nada para estar na plataforma. Como apoiadora da plataforma (livre doação), qualquer empresa oferece um benefício (desconto, valor fixo, brinde ou condição especial) a quem doa pelo app, liberado por nível de doador ou por medalha de causa e resgatado por QR Code na loja ou por cupom e link no site. Na doação incentivada, empresas do lucro real destinam parte do IRPJ a projetos sociais aprovados, com a DuGood como apoio consultivo em curadoria, segurança, transparência e em todo o passo a passo até o recibo.',
  servico: {
    nome: 'Doação incentivada e benefícios para empresas',
    tipo: 'Captação de doação incentivada e programa de benefícios para marcas',
    publico: 'Empresas e marcas',
    descricao:
      'Curadoria de projetos aprovados em leis de incentivo fiscal para empresas do lucro real, e programa de benefícios em que marcas parceiras oferecem descontos a quem doa pela DuGood.',
  },
  perguntas: [
    {
      p: 'Quanto custa para a empresa estar na DuGood?',
      r: 'Nada. Empresas parceiras não pagam para estar na plataforma, publicar benefícios ou aparecer como apoiadoras. Na doação incentivada, o valor aportado vai para o projeto escolhido e é abatido do imposto de renda, dentro dos limites de cada lei.',
    },
    {
      perfil: 'apoiador',
      p: 'O que é ser apoiador da plataforma?',
      r: `É participar da DuGood por livre doação, sem incentivo fiscal: a empresa se associa à comunidade e publica benefícios no app, como cupons, QR Codes ou links. ${pontos} Assim, a marca ganha público, visibilidade e uma ação de ESG concreta.`,
    },
    {
      perfil: 'apoiador',
      p: 'Que tipo de benefício a marca pode oferecer?',
      r: 'O que fizer sentido para o seu negócio: um percentual de desconto, um valor fixo, um brinde ou uma condição especial, como frete grátis ou uma aula experimental. A marca escolhe o nível ou a medalha de causa exigida, o limite de usos e a validade, e pode criar quantos benefícios quiser.',
    },
    {
      perfil: 'apoiador',
      p: 'Como quem doa usa o benefício?',
      r: 'O benefício aparece na aba Benefícios do app assim que a pessoa chega ao nível ou à medalha exigida. Na loja física, ela mostra o QR Code e a equipe confirma o resgate pela câmera do celular, no painel do lojista; no site, usa o cupom ou o link.',
    },
    {
      perfil: 'apoiador',
      p: 'Minha marca precisa ser sustentável para participar?',
      r: 'Não. Moda, alimentação, viagem, bem-estar, tecnologia e serviços: qualquer segmento pode ser apoiador. O que a marca oferece é um benefício a quem doa, e ela passa a fazer parte de uma comunidade que apoia ONGs verificadas.',
    },
    {
      perfil: 'incentivada',
      p: 'Por que fazer a doação incentivada pela DuGood?',
      r: 'Porque a DuGood faz a curadoria dos projetos, confere a aprovação e a organização por trás de cada um, mostra para onde vai o dinheiro e cuida do caminho até o recibo. A DuGood acompanha a empresa em todo o passo a passo burocrático, e a empresa ganha tempo e segurança na escolha.',
    },
    {
      perfil: 'incentivada',
      p: 'Na doação incentivada, a marca da empresa aparece?',
      r: 'Pode aparecer. No patrocínio incentivado, muitos projetos oferecem cotas de patrocínio com contrapartidas de marca, como presença em eventos, materiais e divulgação. O que cada cota oferece depende do projeto e da lei; na doação, sem patrocínio, não há divulgação da marca.',
    },
    {
      perfil: 'incentivada',
      p: 'Como funciona o diagnóstico rápido?',
      r: 'Na página de empresas, você informa o setor, descreve a empresa em poucas palavras e, se quiser, o site e o CNPJ. O diagnóstico indica o perfil e o público da empresa, as áreas de projeto que combinam e quantas causas e projetos da DuGood têm fit. Os projetos em si, a equipe apresenta numa conversa.',
    },
    {
      p: 'Minha empresa não é do lucro real. Ainda dá para participar?',
      r: 'Dá. As deduções de IRPJ das leis de incentivo valem para empresas do lucro real, mas qualquer empresa pode ser apoiadora da plataforma, oferecendo benefícios aos doadores, patrocinar eventos sociais ou apoiar uma ONG diretamente.',
    },
    {
      perfil: 'incentivada',
      p: 'A doação incentivada custa algo a mais para a empresa?',
      r: 'O valor é abatido do imposto de renda devido, dentro do limite de cada lei. Na prática, a empresa escolhe para onde vai uma parte do imposto que já pagaria. A contabilidade da empresa confirma os valores e o enquadramento.',
    },
    {
      perfil: 'incentivada',
      p: 'A DuGood garante a dedução?',
      r: 'Não. A dedução depende da lei, da regularidade do projeto e da situação fiscal da empresa. Por isso a DuGood trabalha com projetos aprovados nos órgãos responsáveis e com a documentação em dia, e orienta a empresa a validar tudo com a contabilidade.',
    },
    {
      perfil: 'incentivada',
      p: 'O dinheiro passa pela DuGood?',
      r: 'Como regra, não: o valor vai para a organização responsável pelo projeto. A DuGood oferece a tecnologia, a curadoria dos projetos e o acompanhamento.',
    },
    {
      perfil: 'incentivada',
      p: 'Até quando posso fazer o aporte?',
      r: 'Para abater no imposto de um ano, o aporte precisa ser feito até 31 de dezembro daquele ano. Quanto antes a conversa começar, mais tempo para escolher o projeto com calma.',
    },
    {
      perfil: 'incentivada',
      p: 'Quais leis de incentivo a empresa pode usar?',
      r: `Empresas do lucro real podem deduzir do IRPJ devido (alíquota de 15%, sem o adicional) até: ${leisIncentivo.map((l) => `${(l.limite * 100).toLocaleString('pt-BR')}% na ${l.nome}`).join('; ')}.`,
    },
  ],
};

/** Os dois caminhos da página: como a empresa participa */
export const perfis = [
  { id: 'apoiador', curto: 'Benefícios para quem doa', texto: 'Qualquer empresa: um benefício no app para quem doa.', interesse: 'beneficios' },
  { id: 'incentivada', curto: 'Doação incentivada', texto: 'Empresas do lucro real: parte do IRPJ para projetos aprovados.', interesse: 'incentivada' },
] as const;
export type Perfil = (typeof perfis)[number]['id'];

export const heroi = {
  rotulo: 'DuGood para empresas',
  titulo: 'Sua marca no bolso de quem faz o bem.',
  lead: 'Ofereça um benefício a quem doa e ganhe público, vitrine e uma causa para contar. Ou destine parte do imposto de renda a projetos aprovados, com curadoria. Estar na DuGood não custa nada.',
  pergunta: 'Como a sua empresa quer participar?',
};

/** Soma dos limites das leis de incentivo (o mesmo total do simulador) */
export const limiteTotal = `${(leisIncentivo.reduce((s, l) => s + l.limite, 0) * 100).toLocaleString('pt-BR')}%`;

/** Exemplo da abertura da doação incentivada: lucro real de R$ 10 milhões */
export const exemploIncentivada = (() => {
  const lucro = 10_000_000;
  const irpj = lucro * 0.15;
  const leis = leisIncentivo.map((l) => ({ nome: l.nome, valor: irpj * l.limite }));
  return { lucro, irpj, leis, total: leis.reduce((s, l) => s + l.valor, 0) };
})();

type ItemTese = Item & { icone: ItemIcone['icone'] };

/** A tese, logo depois da abertura: três ideias por caminho */
export const tese: Record<Perfil, Secao & { itens: ItemTese[] }> = {
  apoiador: {
    rotulo: 'A nossa tese',
    titulo: 'A marca oferece um benefício e ganha muito mais.',
    itens: [
      { icone: 'presente', titulo: 'Um benefício, e só', texto: 'A contrapartida é um desconto, um brinde ou uma condição especial para quem doa. Estar na DuGood não custa nada.' },
      { icone: 'usuarios', titulo: 'Gente que já faz o bem', texto: 'Quem doa é um público engajado, que procura marcas com valores parecidos, em qualquer segmento.' },
      { icone: 'folha', titulo: 'Impacto que dá para mostrar', texto: 'A marca ao lado de ONGs verificadas, com os resgates medidos no painel e uma parceria para contar nos seus canais.' },
    ],
  },
  incentivada: {
    rotulo: 'A nossa tese',
    titulo: 'O imposto que a empresa já pagaria pode virar impacto, e marca.',
    itens: [
      { icone: 'porcento', titulo: `Até ${limiteTotal} do IRPJ`, texto: 'Empresas do lucro real destinam parte do imposto devido a projetos aprovados, dentro do limite de cada lei.' },
      { icone: 'escudo', titulo: 'Curadoria e segurança', texto: 'Só projetos aprovados no órgão responsável, com a organização verificada e o dinheiro indo para o projeto.' },
      { icone: 'estrela', titulo: 'A marca no projeto', texto: 'Com as cotas de patrocínio, a marca aparece onde o projeto acontece, conforme as contrapartidas de cada um.' },
    ],
  },
};

/** Apoiador: a gamificação que faz o doador voltar */
export const gamificacao: Secao & { ciclo: (Item & { icone: ItemIcone['icone'] })[]; medalhas: { nome: string; arquivo: string }[]; destaque: Item } = {
  rotulo: 'Como funciona',
  titulo: 'Cada doação vira pontos, níveis e medalhas.',
  lead: 'Na DuGood, doar é um hábito com recompensa: quem doa sobe de nível, coleciona medalhas e disputa os rankings da comunidade. E as recompensas são os benefícios das marcas parceiras.',
  ciclo: [
    { icone: 'coracao', titulo: 'Doação', texto: 'avulsa ou mensal, para ONGs, causas e eventos.' },
    { icone: 'estrela', titulo: 'Pontos', texto: '1 ponto por real doado.' },
    { icone: 'trofeu', titulo: 'Conquistas', texto: 'níveis, medalhas e rankings.' },
  ],
  medalhas: [
    { nome: 'Saúde', arquivo: 'saude' },
    { nome: 'Moradia', arquivo: 'moradia' },
    { nome: 'Meio ambiente', arquivo: 'meio-ambiente' },
    { nome: 'Educação', arquivo: 'educacao' },
  ],
  destaque: {
    titulo: 'A cada nível e medalha, mais benefícios desbloqueados.',
    texto: 'É aqui que a sua marca entra: o benefício vira a recompensa que quem doa quer conquistar.',
  },
};

/** Apoiador: o que a marca oferece, para quem libera e como o doador resgata */
export const oferta: Secao & { tipos: (Item & { icone: ItemIcone['icone'] })[]; escada: { nivel: string; desconto: number }[]; escadaNota: string; resgate: (Item & { print: string; alt: string })[] } = {
  rotulo: 'O que a marca oferece',
  titulo: 'O benefício na mão de quem doa.',
  lead: 'A marca define o benefício e quem pode usar; quem doa desbloqueia ao doar e resgata em segundos, na loja ou no site.',
  tipos: [
    { icone: 'porcento', titulo: '% de desconto', texto: 'Ex.: 10% em qualquer compra.' },
    { icone: 'cartao', titulo: 'Valor fixo', texto: 'Ex.: R$ 20 off acima de R$ 150.' },
    { icone: 'presente', titulo: 'Brinde', texto: 'Ex.: um item grátis na visita.' },
    { icone: 'pacote', titulo: 'Condição especial', texto: 'Ex.: frete grátis ou aula experimental.' },
  ],
  escada: [
    { nivel: 'Bronze', desconto: 5 },
    { nivel: 'Prata', desconto: 10 },
    { nivel: 'Ouro', desconto: 15 },
    { nivel: 'Platina', desconto: 20 },
  ],
  escadaNota: 'Exemplo de desconto progressivo por nível. Também dá para liberar por medalha de causa: só para quem apoia o meio ambiente, por exemplo.',
  resgate: [
    { titulo: 'Desbloqueia', texto: 'ao doar, na aba Benefícios do app.', print: 'aparelho-beneficios-ouro', alt: 'Aba Benefícios do app DuGood: progresso de doação no nível Ouro e os benefícios desbloqueados de marcas parceiras' },
    { titulo: 'Resgata na loja', texto: 'mostrando o QR Code, que a equipe valida no caixa.', print: 'aparelho-beneficio-qr', alt: 'QR Code de um benefício no app DuGood, para mostrar na loja parceira' },
    { titulo: 'Ou usa no site', texto: 'com o cupom ou o link no e-commerce.', print: 'aparelho-beneficio-cupom', alt: 'Cupom de desconto de uma marca parceira no app DuGood, pronto para copiar' },
  ],
};

/** Apoiador: o que a marca ganha, em abas */
export const ganhos: Secao & {
  vitrine: { aba: string; titulo: string; itens: (Item & { icone: ItemIcone['icone'] })[]; telas: { print: string; alt: string; legenda: string }[] };
  verde: { aba: string; titulo: string; lead: string; canais: (Item & { icone: ItemIcone['icone'] })[]; tela: { print: string; alt: string }; selo: Item };
  eventos: { aba: string; titulo: string; lead: string; caso: { nome: string; texto: string; formato: string; alt: string }; formas: (Item & { icone: ItemIcone['icone'] })[] };
} = {
  rotulo: 'O que a sua marca ganha',
  titulo: 'Vendas, imagem e presença.',
  vitrine: {
    aba: 'Vitrine qualificada',
    titulo: 'Seu benefício onde o cliente decide a compra.',
    itens: [
      { icone: 'usuarios', titulo: 'Público engajado', texto: 'Quem doa busca marcas com valores parecidos: é cliente com intenção, não só audiência.' },
      { icone: 'olho', titulo: 'Vitrine todos os dias', texto: 'Logo e oferta na aba Benefícios do app e do site, que quem doa abre para usar as recompensas.' },
      { icone: 'alvo', titulo: 'Segmentação por nível ou causa', texto: 'A marca escolhe quem usa o benefício; quem ainda não chegou ao nível vê o benefício como meta.' },
      { icone: 'loja', titulo: 'Vale para qualquer segmento', texto: 'Moda, alimentação, viagem, bem-estar, tecnologia e serviços. Não precisa ser uma marca "verde".' },
    ],
    telas: [
      { print: 'aparelho-beneficios-prata', alt: 'Aba Benefícios do app DuGood no nível Prata: benefícios desbloqueados e benefícios para desbloquear', legenda: 'Desbloqueados e a desbloquear, por nível' },
      { print: 'aparelho-beneficios-filtros', alt: 'Filtros da aba Benefícios do app DuGood, com categorias como moda, alimentação, viagem e tecnologia', legenda: 'Filtros por categoria: todo segmento' },
    ],
  },
  verde: {
    aba: 'Marketing de impacto',
    titulo: 'Um posicionamento que a marca leva para os próprios canais.',
    lead: 'A parceria vai muito além do app: a marca conta o apoio às causas onde o cliente já está.',
    canais: [
      { icone: 'instagram', titulo: 'Redes sociais', texto: 'Posts e stories com o selo de parceira e as causas que a marca apoia.' },
      { icone: 'loja', titulo: 'Loja física', texto: 'Selo na vitrine e o benefício da DuGood resgatado no caixa.' },
      { icone: 'globo', titulo: 'Site e e-commerce', texto: 'Selo e página de impacto que reforçam a decisão de compra.' },
      { icone: 'email', titulo: 'Clientes e colaboradores', texto: 'E-mail, embalagem, endomarketing e o relatório ESG da empresa.' },
    ],
    tela: { print: 'aparelho-beneficio-loja', alt: 'Detalhe de um benefício no app DuGood: desconto, validade, botão para ver o cupom e a loja parceira' },
    selo: {
      titulo: 'Marca parceira DuGood.',
      texto: 'Kit institucional (selo, artes e textos) e a associação a causas reais, de ONGs aprovadas pela curadoria da DuGood.',
    },
  },
  eventos: {
    aba: 'Eventos beneficentes',
    titulo: 'A marca vai junto aos eventos da DuGood.',
    lead: 'A DuGood tem uma vertente forte de eventos beneficentes, e as marcas parceiras vão com a gente.',
    caso: {
      nome: 'EcoSwim',
      texto: 'Competição beneficente de natação da equipe da Poli-USP, onde a DuGood nasceu: público esportivo, jovem e engajado. Na edição de novembro de 2026, as doações dos visitantes passaram pela plataforma.',
      formato: 'O formato se repete: corridas, torneios, feijoadas e festas beneficentes na DuGood.',
      alt: 'Público e estandes na beira da piscina durante o EcoSwim, competição beneficente de natação',
    },
    formas: [
      { icone: 'pacote', titulo: 'Sampling', texto: 'Amostras e produtos entregues direto ao público do evento.' },
      { icone: 'barraca', titulo: 'Estande e ativação', texto: 'Espaço da marca no local, com experiência e captação de contatos.' },
      { icone: 'megafone', titulo: 'Marca ao lado da DuGood', texto: 'Presença na divulgação e nos materiais do evento como apoiadora.' },
      { icone: 'presente', titulo: 'Kit do participante', texto: 'Brinde ou cupom entregue junto com o kit e a inscrição.' },
      { icone: 'ingresso', titulo: 'Cupom depois do evento', texto: 'Benefício no app para quem participou, levando o público até a marca.' },
    ],
  },
};

/** Apoiador: a faixa de decisão */
export const decisaoApoiador = {
  titulo: 'Coloque sua marca no bolso de quem faz o bem.',
  texto: 'Em uma conversa, definimos o benefício, o público e os próximos eventos da sua marca.',
};

/** Caminho 2: doação incentivada */
export const incentivada: Secao & { itens: ItemIcone[] } = {
  rotulo: 'Faça a conta',
  titulo: `Até ${limiteTotal} do IRPJ para projetos aprovados.`,
  lead: 'Empresas do lucro real podem direcionar parte do imposto de renda devido a projetos aprovados pelo governo: esporte, cultura, infância, pessoa idosa e saúde. Faça a conta com o lucro estimado da sua empresa.',
  itens: [
    { icone: 'repetir', titulo: 'Imposto que vira impacto.', texto: 'O valor financia um projeto que a empresa escolhe e acompanha.' },
    { icone: 'escudo', titulo: 'O dinheiro vai para o projeto.', texto: 'A DuGood não recebe nem guarda o valor.' },
    { icone: 'calendario', titulo: 'Prazo.', texto: 'Para abater no imposto do ano, o aporte sai até 31 de dezembro.' },
  ],
};

/** Mais que abatimento: a marca associada ao projeto pelo patrocínio */
export const marca: Secao & { itens: ItemIcone[]; exemplo: { rotulo: string; titulo: string; texto: string; nota: string }; botao: string } = {
  rotulo: 'Mais que abatimento',
  titulo: 'Você não só deixa de pagar imposto: você gera valor para a sua marca.',
  lead: 'Em vez de virar só arrecadação, o valor pode associar a sua marca a eventos, projetos e causas sociais, por meio das cotas de patrocínio. O que cada cota oferece depende do projeto.',
  itens: [
    { icone: 'estrela', titulo: 'Cotas de patrocínio', texto: 'Muitos projetos aprovados oferecem cotas, cada uma com as suas contrapartidas de marca.' },
    { icone: 'calendario', titulo: 'Eventos e projetos', texto: 'Corridas, torneios, festivais e programas contínuos: a marca aparece onde o projeto acontece.' },
    { icone: 'coracao', titulo: 'Uma causa com a sua cara', texto: 'A empresa se associa a uma causa que conversa com o seu público e pode comunicar esse apoio.' },
  ],
  exemplo: {
    rotulo: 'Exemplo',
    titulo: 'Uma cota de patrocínio numa corrida beneficente.',
    texto: 'Uma empresa do lucro real patrocina, pela Lei de Incentivo ao Esporte, uma corrida aprovada no Ministério do Esporte. Com a cota de patrocínio, a marca aparece na camiseta, no kit dos corredores e na divulgação do evento, conforme as contrapartidas do projeto. O valor sai do imposto devido, e a marca ganha presença num público que valoriza esporte e saúde.',
    nota: 'Exemplo ilustrativo: as contrapartidas e os limites dependem de cada projeto e de cada lei.',
  },
  botao: 'Quero associar a minha marca',
};

/** Doação incentivada: a faixa de decisão */
export const decisaoIncentivada = {
  titulo: 'Quer ver os projetos que combinam com a sua empresa?',
  texto: 'Apresentamos projetos aprovados e em captação e acompanhamos tudo até o recibo.',
};

/** O papel consultivo da DuGood na doação incentivada */
export const consultivo: Secao & { botao: string } = {
  rotulo: 'Consultivo',
  titulo: 'Não só encontramos o projeto: estamos com você em cada passo.',
  lead: 'Na DuGood, ajudamos a empresa a encontrar o projeto e acompanhamos todo o passo a passo burocrático, com transparência e segurança. E, como também falamos de presença de marca, entendemos em que contexto a sua empresa se sai melhor: o público, a causa e a cota que trazem o maior ganho para ela.',
  botao: 'Quero apoiar o que faz mais sentido para mim',
};

/** O que a DuGood faz na doação incentivada */
export const pilares: ItemIcone[] = [
  { icone: 'busca', titulo: 'Encontrar o projeto', texto: 'Curadoria de projetos aprovados e em captação, com a organização por trás de cada um verificada.' },
  { icone: 'recibo', titulo: 'Todo o passo a passo', texto: 'Do enquadramento na lei ao aporte e ao recibo assinado digitalmente, sem a empresa se perder na burocracia.' },
  { icone: 'escudo', titulo: 'Segurança e transparência', texto: 'Só projetos com aprovação no órgão responsável. O dinheiro vai para o projeto, e a empresa acompanha a execução.' },
  { icone: 'megafone', titulo: 'Presença de marca', texto: 'Entendemos o público e o contexto em que a sua marca se sai melhor, e indicamos as cotas que fazem sentido.' },
];

export const passos: Secao & { itens: Item[] } = {
  rotulo: 'Passo a passo',
  titulo: 'Da conversa ao recibo.',
  itens: [
    { titulo: 'Conversa', texto: 'Entendemos o regime tributário, o potencial de dedução e as causas que importam para a empresa.' },
    { titulo: 'Projetos', texto: 'Apresentamos projetos aprovados e em captação, com metas, contrapartidas e a organização por trás.' },
    { titulo: 'Aporte', texto: 'A empresa faz o aporte ao projeto escolhido e recebe o recibo, assinado digitalmente pela ONG, para a contabilidade.' },
    { titulo: 'Acompanhamento', texto: 'A empresa acompanha o projeto pelas atualizações da ONG e pode comunicar o apoio nas contrapartidas previstas.' },
  ],
};

export const painel: Secao & { abas: Aba[] } = {
  rotulo: 'Painel do lojista',
  titulo: 'Tudo em um painel simples.',
  lead: 'Sem integração nem instalação: o lojista cadastra os benefícios e acompanha os resgates pelo próprio painel da DuGood.',
  abas: [
    {
      aba: 'Visão geral',
      texto: 'Benefícios ativos, desbloqueios, usos na loja e clientes, com os desbloqueios mês a mês e os últimos clientes.',
      print: 'lojista-geral',
      pendente: 'Painel do lojista, tela "Visão geral", com os números e o gráfico de desbloqueios',
    },
    {
      aba: 'Meus benefícios',
      texto: 'Crie quantos benefícios quiser, escolha o nível ou badge exigido, o limite de usos e a validade. Pause e reative quando quiser.',
      print: 'lojista-beneficios',
      pendente: 'Painel do lojista, aba "Benefícios": lista de benefícios com status e o botão "Novo benefício"',
    },
    {
      aba: 'Informações da loja',
      texto: 'Nome, descrição, logo e contatos: é assim que os doadores conhecem a sua marca dentro do app.',
      print: 'lojista-informacoes',
      pendente: 'Painel do lojista, aba "Informações da Loja", com o perfil preenchido',
    },
    {
      aba: 'Validar resgates',
      texto: 'O doador mostra o QR Code do benefício e sua equipe confirma o uso na hora, pela câmera do celular.',
      print: 'lojista-scanner',
      pendente: 'Painel do lojista: scanner de QR Code do benefício e a tabela de resgates',
    },
    {
      aba: 'Clientes',
      texto: 'Quem resgatou seus benefícios e a composição desse público: região, faixa etária e escolaridade.',
      print: 'lojista-clientes',
      pendente: 'Painel do lojista, aba "Clientes" (use uma loja de teste: sem dados reais de doadores)',
    },
  ],
};

export const outras: Secao & { itens: (ItemIcone & { interesse?: string })[] } = {
  rotulo: 'Outras formas de participar',
  titulo: 'Cada empresa apoia do jeito que faz mais sentido.',
  itens: [
    { icone: 'calendario', titulo: 'Eventos sociais', texto: 'Patrocine corridas, torneios e jantares beneficentes, ou valide os ingressos no seu espaço. A arrecadação vai para ONGs da plataforma.', href: '/eventos' },
    { icone: 'codigo', titulo: 'Doação dentro do seu produto', texto: 'Pela API da DuGood, seu app, site ou checkout cria doações para ONGs aprovadas e recebe a confirmação automaticamente.', interesse: 'api' },
    { icone: 'coracao', titulo: 'Apoio direto a uma ONG', texto: 'Escolha uma ONG ou causa da plataforma e acompanhe o impacto pelas atualizações que ela envia a quem doa.' },
  ],
};

export const secaoPolitica: Secao & { itens: Item[] } = {
  rotulo: 'Nossa política',
  titulo: 'Transparência inegociável.',
  lead: 'É um dos valores da DuGood, e está nos Termos de Uso.',
  itens: [politica.recebimento, politica.verificacao, politica.semCusto, politica.prestacao, politica.dados],
};

export const contato = {
  titulo: 'Vamos conversar sobre a sua empresa.',
  lead: 'Conte o que vocês têm em mente. Respondemos com os projetos e as formas de apoio que fazem sentido para o seu caso.',
  itens: [
    { titulo: 'Doação incentivada:', texto: 'projetos aprovados e o potencial de dedução.' },
    { titulo: 'Apoiador da plataforma:', texto: 'como a sua marca entra no app.' },
    { titulo: 'Eventos e API:', texto: 'patrocínio e integração.' },
  ],
  formulario: 'Fale com a DuGood',
  whatsapp: 'Olá, DuGood! Quero saber como a minha empresa pode participar.',
};

const itens = (xs: Item[]) => lista(xs.map((i) => ({ titulo: `${i.titulo.replace(/\.$/, '')}:`, texto: i.texto })));

export const markdown = (site: URL | undefined) =>
  juntar(
    cabecalho(pagina, site),
    secao(
      heroi.pergunta,
      `Dois caminhos, sem custo para a empresa estar na plataforma: ${perfis.map((p) => `**${p.curto}** (${p.texto.replace(/\.$/, '')})`).join(' ou ')}.`,
    ),
    secao('Caminho 1: benefícios para quem doa', 'Apoiador da plataforma, por livre doação: para qualquer empresa, de qualquer segmento.'),
    secao(tese.apoiador.titulo, itens(tese.apoiador.itens)),
    secao(gamificacao.titulo, gamificacao.lead, `${gamificacao.ciclo.map((c) => `${c.titulo} (${c.texto.replace(/\.$/, '')})`).join(' → ')}.`, `Níveis: ${niveis.map((n) => `${n.nome} (${n.pontos})`).join(', ')}. Medalhas de causa, como ${gamificacao.medalhas.map((m) => m.nome.toLowerCase()).join(', ')}.`, `**${gamificacao.destaque.titulo}** ${gamificacao.destaque.texto}`),
    secao(
      oferta.titulo,
      oferta.lead,
      itens(oferta.tipos),
      `Para quem a marca libera: ${oferta.escada.map((e) => `${e.desconto}% para ${e.nivel}`).join(', ')}. ${oferta.escadaNota}`,
      `Como quem doa resgata:\n\n${numerada(oferta.resgate)}`,
    ),
    secao(ganhos.titulo, `### ${ganhos.vitrine.aba}: ${ganhos.vitrine.titulo}`, itens(ganhos.vitrine.itens), `### ${ganhos.verde.aba}: ${ganhos.verde.titulo}`, ganhos.verde.lead, itens(ganhos.verde.canais), `**${ganhos.verde.selo.titulo}** ${ganhos.verde.selo.texto}`, `### ${ganhos.eventos.aba}: ${ganhos.eventos.titulo}`, ganhos.eventos.lead, `**Case ${ganhos.eventos.caso.nome}:** ${ganhos.eventos.caso.texto} ${ganhos.eventos.caso.formato}`, itens(ganhos.eventos.formas)),
    secao(painel.titulo, painel.lead, lista(painel.abas.map((a) => ({ titulo: `${a.aba}:`, texto: a.texto })))),
    secao('Caminho 2: doação incentivada', 'Para empresas do lucro real, com a DuGood como apoio consultivo.'),
    secao(tese.incentivada.titulo, itens(tese.incentivada.itens)),
    secao(incentivada.titulo, incentivada.lead, itens(incentivada.itens)),
    secao(
      'Quanto a empresa pode direcionar',
      'Limites de dedução para empresas do lucro real, sobre o IRPJ devido à alíquota de 15% (sem o adicional de 10%):',
      lista(leisIncentivo.map((l) => `${l.nome}: até ${(l.limite * 100).toLocaleString('pt-BR')}% do IRPJ (${l.nota})`)),
      `Exemplo: com lucro real de ${brl(exemploIncentivada.lucro)}, o IRPJ a 15% é ${brl(exemploIncentivada.irpj)}, e o potencial somado das leis acima é de ${brl(exemploIncentivada.total)} por ano. É uma estimativa: as regras mudam conforme o projeto, e a contabilidade da empresa confirma os valores.`,
    ),
    secao(marca.titulo, marca.lead, itens(marca.itens), `**${marca.exemplo.rotulo}: ${marca.exemplo.titulo}** ${marca.exemplo.texto} (${marca.exemplo.nota})`),
    secao(consultivo.titulo, consultivo.lead, itens(pilares)),
    secao(passos.titulo, numerada(passos.itens)),
    secao(
      diagnostico.titulo,
      `${diagnostico.lead} Ferramenta em ${new URL('/empresas?perfil=incentivada#diagnostico', site).href}; perfis de empresa considerados: ${setores.filter((x) => x.id !== 'outro').map((x) => x.nome.toLowerCase()).join(', ')}.`,
    ),
    secao('Para os dois caminhos', 'Outras formas de participar, a política da DuGood e as perguntas frequentes.'),
    secao(outras.titulo, itens(outras.itens)),
    secao(secaoPolitica.titulo, lista(secaoPolitica.itens)),
    perguntas(pagina.perguntas),
    secao('Contato', `${contato.lead} Formulário em ${new URL('/empresas#contato', site).href}.`),
  );

/** Reais sem centavos, para o .md e a abertura */
export function brl(v: number) {
  return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
}
