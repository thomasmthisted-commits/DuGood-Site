// Dados de cada momento da ONG nos vídeos (sobre os dados fictícios dos prints, dados.mjs)
import { readFileSync } from 'node:fs';
import * as D from '../prints/dados.mjs';
import { tabelasPadrao, funcaoPadrao } from '../prints/simulacao.mjs';

// ONG que acabou de entrar: sem logo nem descrição, sem Stripe, sem termo, sem documentos, sem causas nem doações
const orgNova = {
  ...D.org, created_date: D.hoje, logo_url: null, description: '', media_urls: [], address: '', stripe_account_id: null,
  terms_signatures: [], documents: [], total_raised: 0, fiscal_data: null,
};
// Rascunho de causa, como o "Nova causa" cria
export const rascunho = {
  id: 'rc1', title: '', organization_id: 'org1', organization: D.org.name, cause_type: 'permanent', status: 'draft',
  description: '', goal_amount: null, image_url: null, minimum_donation: 10, visibility: 'public', created_date: D.hoje,
};

const semStripe = (nome, corpo, perfil, tab) =>
  nome === 'createStripeConnectAccount' ? { connected: false, charges_enabled: false } : funcaoPadrao(nome, corpo, perfil, tab);

export const cenarios = {
  pronta: () => ({}),
  nova: () => ({ tabelas: { ...tabelasPadrao, Organization: [orgNova], Cause: [], Donation: [] }, funcao: semStripe }),
  // Perfil, Stripe e termo prontos, sem nenhuma causa ainda
  vazia: () => ({ tabelas: { ...tabelasPadrao, Organization: [{ ...D.org, created_date: D.hoje }], Cause: [], Donation: [] } }),
  // A causa enviada para a aprovação da DuGood
  enviada: () => ({ tabelas: { ...tabelasPadrao, Organization: [{ ...D.org, created_date: D.hoje }], Cause: [{ ...D.causas[0], id: 'rc1', status: 'pending', submitted_date: D.hoje, created_date: D.hoje }], Donation: [] } }),
  // Perfil preenchido, Stripe conectada e termo assinado, ainda sem causa
  quase: () => ({ tabelas: { ...tabelasPadrao, Organization: [{ ...D.org, created_date: D.hoje }], Cause: [rascunho], Donation: [] } }),
};

// Episódio 3: dois doadores a mais (uma 1ª doação hoje e um que não doa há 6 meses), dois aniversários perto
// e as tarefas que as mensagens automáticas criaram, com o texto pronto, mais uma da equipe
const renata = { id: 'pn1', user_email: 'renata.oliveira@exemplo.com', nome: 'Renata Oliveira', telefone: '(11) 98123-4567', estado: 'SP', cidade: 'São Paulo', data_nascimento: '1990-03-12', data_consent_accepted: true };
const paulo = { id: 'pn2', user_email: 'paulo.matos@exemplo.com', nome: 'Paulo Matos', telefone: '(11) 97654-3210', estado: 'SP', cidade: 'Campinas', data_nascimento: '1984-08-20', data_consent_accepted: true };
const doacao = (p, id, valor, data, causa = D.causas[0]) => ({ organization_id: 'org1', user_email: p.user_email, donor_name: p.nome, id, cause_id: causa.id,
  cause_title: causa.title, cause_category: causa.category, amount: valor, donation_type: 'one-time', payment_method: 'Pix', created_date: data, points_earned: valor });
const doacoesCuidar = [...D.doacoes, doacao(renata, 'dn1', 80, '2026-10-27T13:00:00.000Z'),
  doacao(paulo, 'dn2', 100, '2026-02-10T15:00:00.000Z'), doacao(paulo, 'dn3', 60, '2026-04-29T15:00:00.000Z')];
const perfisCuidar = [...D.perfis.map((p, i) => (i === 1 ? { ...p, data_nascimento: '1979-11-03' } : i === 2 ? { ...p, data_nascimento: '1983-10-27' } : p)), renata, paulo];
const tarefa = (n, p, extra) => ({
  id: `tk${n}`, organization_id: 'org1', status: 'a_fazer', donor_key: p.user_email, donor_email: p.user_email, donor_name: p.nome,
  donor_phone: p.telefone, due_date: '2026-10-27', anchor_date: '2026-10-27', channel: 'whatsapp', created_date: D.hoje,
  created_by_email: 'contato@institutoexemplo.org', ...extra,
});
const pn = (p) => p.nome.split(' ')[0];
const [bruno, carla] = [perfisCuidar[1], perfisCuidar[2]];
export const tarefas = [
  tarefa(1, renata, { cadence_name: 'Boas-vindas ao novo doador', trigger: 'first_donation', title: 'Agradecer a 1ª doação', reason: 'Fez a 1ª doação em 27/10.',
    body: `Oi, ${pn(renata)}! Aqui é da equipe Instituto Exemplo. Passando para agradecer de coração a sua doação para Reforço escolar para 80 crianças. É com apoio como o seu que o nosso trabalho acontece. Em breve contamos o que ela ajudou a realizar. 💚` }),
  tarefa(2, carla, { cadence_name: 'Aniversário do doador', trigger: 'birthday', title: 'Mandar parabéns', reason: 'Faz aniversário em 27/10 (43 anos).',
    body: `Feliz aniversário, ${pn(carla)}! 🎉 Toda a equipe Instituto Exemplo deseja um ano incrível para você. Obrigado por fazer parte da nossa história!` }),
  tarefa(3, bruno, { cadence_name: 'Aniversário do doador', trigger: 'birthday', title: 'Convidar para a doação de aniversário', reason: 'Faz aniversário em 03/11 (47 anos).', anchor_date: '2026-11-03',
    body: `Oi, ${pn(bruno)}! Seu aniversário está chegando e a equipe Instituto Exemplo queria fazer um convite: que tal pedir aos amigos e à família doações para o nosso trabalho no lugar dos presentes? É só compartilhar este link: dugood.com.br/instituto-exemplo\n\nCada doação vira um presente para muita gente. Se topar, conta pra gente que ajudamos a divulgar! 🎂💚` }),
  tarefa(4, paulo, { cadence_name: 'Sentimos sua falta', trigger: 'inactive', title: 'Contar as novidades e convidar a voltar', reason: 'Completou 180 dias sem doar (última doação em 29/04).',
    body: `Oi, ${pn(paulo)}, tudo bem? Aqui é da equipe Instituto Exemplo. Você já doou R$ 160,00 para o nosso trabalho e isso fez muita diferença. Faz 6 meses que não temos notícias suas e queríamos contar as novidades. Se puder apoiar de novo, o link é este: dugood.com.br/instituto-exemplo` }),
  { id: 'tk5', organization_id: 'org1', status: 'a_fazer', donor_key: '', title: 'Reunião de planejamento do bazar de Natal', channel: 'tarefa',
    due_date: '2026-10-30', due_time: '10:00', created_date: D.hoje, created_by_email: 'contato@institutoexemplo.org' },
];
cenarios.cuidar = () => ({ tabelas: { ...tabelasPadrao, Donation: doacoesCuidar, UserProfile: perfisCuidar, CrmTask: tarefas,
  OrgCrmSettings: [{ id: 'cs1', organization_id: 'org1', cadences_seeded_at: D.hoje }] } });

// Episódio 5: a corrida dos prints como evento da própria ONG (sem organizador) e um rascunho de evento já preenchido
const doOrganizador = ['created_by_organizer', 'ngo_approval_status', 'partner_organizer_id', 'partner_organizer_name', 'email_cover_url'];
const semOrganizador = (c) => Object.fromEntries(Object.entries(c).filter(([k]) => !doOrganizador.includes(k)));
const corrida = { ...semOrganizador(D.causas.find((c) => c.id === 'c3')), fee_coverage: 'optional',
  email_custom_message: 'Largada às 7h em ponto. Chegue 30 minutos antes para o aquecimento!' };
export const rascunhoEvento = { ...corrida, id: 're1', title: 'Jantar Beneficente de Natal', status: 'draft', raised_amount: 0,
  description: 'Uma noite com jantar, música ao vivo e sorteios. Toda a renda vai para o reforço escolar das crianças do Instituto Exemplo.',
  event_address: 'Salão Exemplo – Rua das Flores, 100 – São Paulo/SP', event_date: '2026-12-12', event_time: '20:00', registration_deadline: '2026-12-10',
  enable_teams: false, teams: [], created_date: D.hoje, draft_checked: [],
  ticket_options: [
    { id: 'jt', name: 'Jantar', kind: 'ticket', price: 150, description: 'Entrada, prato principal e sobremesa.', lots: [
      { id: 'j1', name: 'Lote promocional', price: 120, quantity: 50 }, { id: 'j2', name: 'Lote normal', price: 150 }] },
    { id: 'jm', name: 'Mesa para 8', kind: 'ticket', price: 1100, stock: 10, description: 'Mesa reservada para a sua família ou empresa.' },
  ] };
cenarios.evento = () => ({ tabelas: { ...tabelasPadrao, Cause: tabelasPadrao.Cause.map((c) => (c.id === 'c3' ? corrida : c)).concat(rascunhoEvento) } });

// Episódio 6: a fila de comunicados (um enviado, com o resultado, e um agendado) e o tamanho da base
const comunicados = [
  { id: 'b2', title: 'Faltam 15 dias para a Corrida do Bem!', message: 'Ainda dá tempo de se inscrever e levar a família.', channels: 'both', status: 'queued',
    scheduled_at: '2026-10-28T12:00:00.000Z', created_date: '2026-10-27T15:00:00.000Z', recipients_count: 0, processed_count: 0,
    link_cause_id: 'c3', link_cause_title: 'Corrida do Bem 5K', link_is_event: true },
  { id: 'b1', title: 'As aulas de reforço começaram!', message: 'Graças a vocês, 80 crianças já estão nas aulas de reforço, com lanche todos os dias.',
    channels: 'both', status: 'done', created_date: '2026-10-08T13:00:00.000Z', started_at: '2026-10-08T13:00:00.000Z', finished_at: '2026-10-08T13:20:00.000Z',
    recipients_count: 36, processed_count: 36, sent_count: 35, failed_count: 1, link_cause_id: 'c1', link_cause_title: 'Reforço escolar para 80 crianças' },
];
const estatisticas = { b1: { received: 35, unique_clicks: 14, donors_7d: 4, donors_30d: 6, amount_30d: 640, donations_30d: 7, link_amount: 380,
  link_donations: 4, reactivated: 1, recurring_started: 1, opted_out: 1 } };
const funcaoComunicados = (nome, corpo, perfil, tab) => {
  if (nome !== 'orgBroadcasts') return funcaoPadrao(nome, corpo, perfil, tab);
  switch (corpo?.action) {
    case 'list': return { broadcasts: comunicados, sending_now: true };
    case 'get_audience': return { recipients_count: 37, app_count: 22, opted_out_count: 1 };
    case 'get_stats': return { stats: estatisticas };
    case 'link_targets': return { targets: D.causas.filter((c) => c.status === 'active' && !c.is_tax_incentivized).map((c) => ({ id: c.id, title: c.title, is_event: c.cause_type === 'event' })), campaigns: [] };
    default: return { success: true };
  }
};
cenarios.comunicados = () => ({ funcao: funcaoComunicados });

// Episódio 7: campanhas com link e QR (Instagram, cartaz e empresa parceira) e o resultado de cada uma
const campanha = (id, extra) => ({ id, organization_id: 'org1', status: 'active', created_date: '2026-09-20T13:00:00.000Z', ...extra });
export const campanhas = [
  campanha('oc1', { name: 'Natal das crianças no Instagram', slug: 'natal-instagram', channel: 'instagram', cause_id: 'c1', cause_title: 'Reforço escolar para 80 crianças',
    goal_amount: 3000, starts_at: '2026-10-01', ends_at: '2026-12-24' }),
  campanha('oc2', { name: 'Cartaz na padaria do bairro', slug: 'cartaz-padaria', channel: 'impresso', cause_id: 'c2', cause_title: 'Escolinha de futebol do bairro',
    starts_at: '2026-10-05' }),
  campanha('oc3', { name: 'Semana do voluntariado na Exemplo Tech', slug: 'exemplo-tech', channel: 'empresa_parceira', partner_name: 'Exemplo Tech',
    goal_amount: 2000, starts_at: '2026-10-13', ends_at: '2026-10-20', status: 'ended' }),
];
const resultadoCampanhas = {
  oc1: { visits: 412, unique_visitors: 318, amount: 1860, donations: 23, donors: 21, new_donors: 12, reactivated_donors: 2, recurring_started: 3, messaged: 30, messaged_donated: 5 },
  oc2: { visits: 96, unique_visitors: 88, amount: 540, donations: 9, donors: 9, new_donors: 7, reactivated_donors: 0, recurring_started: 1 },
  oc3: { visits: 140, unique_visitors: 121, amount: 2150, donations: 18, donors: 17, new_donors: 15, reactivated_donors: 0, recurring_started: 2 },
};
const funcaoCampanhas = (nome, corpo, perfil, tab) =>
  nome === 'getOrgCampaignStats' ? { campaigns: resultadoCampanhas } : funcaoPadrao(nome, corpo, perfil, tab);
cenarios.campanhas = () => ({ tabelas: { ...tabelasPadrao, OrgCampaign: campanhas }, funcao: funcaoCampanhas });

// Episódio 8: duas fichas de doação para o site da ONG e a função pública que a ficha e a página completa leem
const ficha = (id, extra) => ({ id, organization_id: 'org1', status: 'active', donation_type: 'ambas', start_monthly: false, allow_custom_amount: true,
  language: '', show_logo: true, color: '#57BC2D', corners: 'arredondado', frame: true, payment_methods: [], donation_fields: [{ id: 'phone', required: false }],
  created_date: '2026-10-02T13:00:00.000Z', ...extra });
export const fichas = [
  ficha('f1', { name: 'Doação no site', title: 'Doe para o Instituto Exemplo', subtitle: 'A sua doação mantém o reforço escolar de 80 crianças.',
    amounts: [{ value: 30, label: 'Um mês de lanche para uma criança' }, { value: 60, label: 'Material escolar para duas crianças' }, { value: 120, label: 'Uma semana de aulas de reforço' }],
    preset_amount: 60, button_text: 'Quero doar', thanks_title: 'Obrigado!', thanks_message: 'A sua doação já está fazendo diferença.' }),
  ficha('f2', { name: 'Campanha de Natal', cause_id: 'c1', donation_type: 'unica', title: 'Natal das crianças', subtitle: 'Ajude a fechar o ano com todas as crianças nas aulas.',
    amounts: [{ value: 50 }, { value: 100 }, { value: 200 }], preset_amount: 100, button_text: 'Doar agora', campaign_slug: 'natal-instagram' }),
];
const funcaoSite = (nome, corpo, perfil, tab) => {
  if (nome !== 'orgWidget') return funcaoPadrao(nome, corpo, perfil, tab);
  const form = corpo?.form_id ? (tab.OrgDonationForm || []).find((f) => f.id === corpo.form_id) : null;
  return {
    organization: { id: D.org.id, name: D.org.name, description: D.org.description, cnpj: D.org.cnpj || '', logo_url: D.org.logo_url,
      photos: (D.org.media_urls || []).slice(0, 12), donation_fields: [{ id: 'phone', required: false }], payment_methods: ['card', 'pix'], accepts_donations: true },
    stripe_publishable_key: '',
    ...(form ? { form } : {}),
    causes: tab.Cause.filter((c) => c.organization_id === 'org1' && c.status === 'active').map((c) => ({ id: c.id, title: c.title, image_url: c.image_url,
      cause_type: c.cause_type === 'event' ? 'event' : 'permanent', goal_amount: c.goal_amount || 0, description: String(c.description || '').slice(0, 400),
      event_date: c.event_date || '', event_end_date: '', event_time: c.event_time || '', is_tax_incentivized: !!c.is_tax_incentivized,
      by_organizer: !!c.created_by_organizer, minimum_donation: c.minimum_donation || 0, fee_coverage: c.fee_coverage || 'optional', payment_methods: ['card', 'pix'] })),
  };
};
cenarios.site = () => ({ tabelas: { ...tabelasPadrao, OrgDonationForm: fichas }, funcao: funcaoSite });

// Episódio 9: um leilão no ar na Corrida do Bem, com um lote pago, um recebendo lances e dois na fila
const agora = new Date('2026-10-27T21:10:00-03:00');
const min = (n) => new Date(agora.getTime() - n * 60000).toISOString();
const lance = (id, nome, valor, m, email = '') => ({ id, bidder_name: nome, user_email: email, amount: valor, source: email ? 'app' : 'sala', voided: false, placed_at: min(m), late: false, phone: '' });
const leilao = { id: 'a1', title: 'Leilão da Corrida do Bem', description: 'Prêmios doados por parceiros, com a renda para o reforço escolar.', cause_id: 'c3',
  cause_title: 'Corrida do Bem 5K', organization_id: 'org1', status: 'live', current_lot_id: 'lt2', payment_minutes: 15, created_date: min(60 * 24 * 5), started_at: min(40) };
const lote = (id, position, title, start_amount, extra) => ({ id, auction_id: 'a1', cause_id: 'c3', position, title, description: '', image_url: '', start_amount, min_increment: 10,
  beneficiary_organization_id: 'org1', beneficiary_organization_name: D.org.name, passed_emails: [], bids_count: 0, bidders_count: 0, top_amount: null, min_next: start_amount, ...extra });
const lotesLeilao = [
  lote('lt1', 1, 'Camisa autografada pelo time da escolinha', 150, { status: 'paid', opened_at: min(30), closed_at: min(22), winner_name: 'Mariana Costa', winner_email: 'mariana@exemplo.com',
    winner_amount: 420, paid_at: min(15), bids_count: 7, bidders_count: 4, top_amount: 420 }),
  lote('lt2', 2, 'Bola oficial assinada pelos atletas', 200, { status: 'open', opened_at: min(4), bids_count: 4, bidders_count: 3, top_amount: 290, min_next: 300,
    bids: [lance('b4', 'Rafael Lima', 290, 0.5, 'rafael@exemplo.com'), lance('b3', 'Ana Souza', 260, 1.5, 'ana@exemplo.com'), lance('b2', 'Seu Jorge (sala)', 230, 2.5), lance('b1', 'Rafael Lima', 210, 3.5, 'rafael@exemplo.com')] }),
  lote('lt3', 3, 'Jantar para dois no Bistrô da Praça', 250, { status: 'pending' }),
  lote('lt4', 4, 'Quadro pintado pelos alunos', 100, { status: 'pending' }),
];
const funcaoLeilao = (nome, corpo, perfil, tab) => {
  if (nome !== 'auctions') return funcaoPadrao(nome, corpo, perfil, tab);
  if (corpo?.action === 'list') return { auctions: [leilao], events: [{ id: 'c3', title: 'Corrida do Bem 5K', event_date: '2026-11-15', status: 'active' }] };
  if (corpo?.action === 'get') return { auction: leilao, lots: lotesLeilao, beneficiaries: [{ id: 'org1', name: D.org.name }],
    summary: { lots: 4, sold: 1, paid_amount: 420, pending_amount: 0 }, server_time: agora.toISOString() };
  return { ok: true };
};
cenarios.leilao = () => ({ funcao: funcaoLeilao });

// Episódio 10: voluntários do Instituto Exemplo (vagas na página da ONG, uma candidatura esperando e as horas de outubro)
const vol = (id, name, extra) => ({ id, organization_id: 'org1', name, email: `${name.split(' ')[0].toLowerCase()}@exemplo.com`, phone: '(11) 98888-0000',
  city: 'São Paulo', state: 'SP', status: 'ativo', source: 'painel', availability: 'fim_de_semana', created_date: '2026-03-10T12:00:00.000Z', ...extra });
const voluntarios = [
  vol('v1', 'Juliana Prado', { areas: 'Reforço escolar, Matemática', started_at: '2026-03-14', term_status: 'assinado', term_signed_at: '2026-03-15T10:00:00.000Z' }),
  vol('v2', 'Thiago Martins', { areas: 'Esporte, Futebol', started_at: '2026-04-02', term_status: 'assinado', term_signed_at: '2026-04-03T10:00:00.000Z', availability: 'semana' }),
  vol('v3', 'Beatriz Almeida', { areas: 'Eventos, Bazar', started_at: '2026-05-20', term_status: 'enviado', term_sent_at: '2026-10-20T10:00:00.000Z', availability: 'pontual' }),
  vol('v4', 'Rodrigo Nunes', { areas: 'Reforço escolar, Português', started_at: '2026-06-01', term_status: 'assinado', term_signed_at: '2026-06-02T10:00:00.000Z' }),
  vol('v5', 'Camila Duarte', { areas: 'Comunicação, Fotografia', started_at: '2026-08-11', availability: 'flexivel' }),
  vol('v6', 'Lucas Ferreira', { status: 'interessado', source: 'pagina', application_pending: true, interest_opening_id: 'op1', areas: 'Matemática',
    notes: 'Sou estudante de engenharia e quero ajudar aos sábados.', created_date: '2026-10-26T18:20:00.000Z' }),
];
const vagas = [
  { id: 'op1', organization_id: 'org1', title: 'Reforço escolar de matemática', description: 'Ajudar as crianças com as tarefas de matemática, em grupos pequenos.',
    cause_id: 'c1', cause_title: 'Reforço escolar para 80 crianças', location: 'Sede do Instituto Exemplo', schedule: 'Sábados, das 9h às 12h', spots: 4, status: 'aberta',
    volunteer_ids: ['v1', 'v4'], created_date: '2026-09-01T12:00:00.000Z' },
  { id: 'op2', organization_id: 'org1', title: 'Equipe do bazar de Natal', description: 'Organizar as doações, montar as mesas e atender no dia do bazar.',
    location: 'Salão da paróquia', schedule: '12 e 13 de dezembro', starts_at: '2026-12-12', ends_at: '2026-12-13', spots: 10, status: 'aberta', volunteer_ids: ['v3'], created_date: '2026-10-10T12:00:00.000Z' },
  { id: 'op3', organization_id: 'org1', title: 'Treinos da escolinha de futebol', description: 'Apoiar o professor nos treinos das terças e quintas.', cause_id: 'c2',
    cause_title: 'Escolinha de futebol do bairro', location: 'Quadra do bairro', schedule: 'Terças e quintas, das 17h às 19h', spots: 2, status: 'aberta', volunteer_ids: ['v2'], created_date: '2026-04-01T12:00:00.000Z' },
];
const horas = [];
for (const [v, op, dias, h] of [['v1', 'op1', ['2026-10-03', '2026-10-10', '2026-10-17', '2026-10-24'], 3], ['v4', 'op1', ['2026-10-10', '2026-10-24'], 3],
  ['v2', 'op3', ['2026-10-06', '2026-10-08', '2026-10-13', '2026-10-15', '2026-10-20', '2026-10-22'], 2], ['v1', 'op1', ['2026-09-12', '2026-09-19', '2026-09-26'], 3]]) {
  for (const d of dias) horas.push({ id: `h-${v}-${d}`, organization_id: 'org1', volunteer_id: v, opening_id: op, date: d, attendance: 'presente', hours: h, points: h * 10, activity: '' });
}
const funcaoVoluntarios = (nome, corpo, perfil, tab) => (nome === 'volunteerSignup'
  ? { enabled: true, openings: vagas.map(({ volunteer_ids, created_by_email, ...o }) => o) }
  : funcaoPadrao(nome, corpo, perfil, tab));
cenarios.voluntarios = () => ({ funcao: funcaoVoluntarios, tabelas: { ...tabelasPadrao, OrgVolunteer: voluntarios, OrgVolunteerOpening: vagas, OrgVolunteerAssignment: horas, OrgVolunteerInteraction: [
  { id: 'vi1', organization_id: 'org1', volunteer_id: 'v1', channel: 'observacao', summary: 'Ótima com as crianças do 5º ano. Pode puxar um grupo sozinha.', occurred_at: '2026-10-17T13:00:00.000Z' },
] } });

// Episódio 11: o Calendário de publicação da ONG (as conexões Google e Meta ficam sem conectar, como numa ONG nova)
const post = (id, title, network, format, scheduled_date, status, extra) => ({ id, organization_id: 'org1', title, network, format, scheduled_date, scheduled_time: '18:00',
  status, caption: '', media_urls: [], link_url: '', utm_campaign: '', owner_email: D.org.email, created_date: '2026-10-01T12:00:00.000Z', ...extra });
const posts = [
  post('sp1', 'Bastidores do reforço escolar', 'instagram', 'reels', '2026-10-06', 'publicado', { published_at: '2026-10-06T21:00:00.000Z' }),
  post('sp2', 'Resultado do 1º bimestre', 'instagram', 'carrossel', '2026-10-13', 'publicado', { published_at: '2026-10-13T21:00:00.000Z' }),
  post('sp3', 'Convite para a Corrida do Bem', 'facebook', 'post', '2026-10-20', 'publicado', { published_at: '2026-10-20T21:00:00.000Z', link_url: 'https://dugood.com.br/CauseDetail?id=c3' }),
  post('sp4', 'Depoimento da mãe de um aluno', 'instagram', 'reels', '2026-10-29', 'pronto', { auto_publish: true,
    caption: 'A Dona Cida conta como o reforço mudou o ano do filho dela. Ajude mais crianças: link na bio.' }),
  post('sp5', 'Faltam 15 dias para a Corrida', 'instagram', 'story', '2026-10-31', 'produzindo'),
  post('sp6', 'Bazar de Natal: o que estamos juntando', 'instagram', 'carrossel', '2026-11-05', 'ideia'),
  post('sp7', 'Agradecimento aos voluntários', 'linkedin', 'post', '2026-11-10', 'ideia'),
];
// As conexões Google e Meta já liberadas para as ONGs (como no app desde dez/2026), mas ainda sem conectar
const funcaoMarketing = (nome, corpo, perfil, tab) => {
  if ((nome === 'googleConnect' || nome === 'metaConnect') && corpo?.action === 'status') {
    return { configurado: true, liberado: true, faltando: [], redirect_uri: 'https://dugood.com.br/' + (nome === 'googleConnect' ? 'GoogleConectado' : 'MetaConectada'), conexoes: [] };
  }
  return funcaoPadrao(nome, corpo, perfil, tab);
};
// As doações dos últimos 28 dias com a origem pelo link: campanhas (Instagram e cartaz) e um comunicado
const desde28 = new Date(Date.UTC(2026, 9, 27) - 28 * 86400000).toISOString();
let n28 = 0;
const doacoesMarketing = tabelasPadrao.Donation.map((d) => {
  if (d.created_date < desde28 || d.donation_type === 'recurring') return d;
  const i = n28++ % 5;
  if (i === 0 || i === 3) return { ...d, org_campaign_id: 'oc1', org_campaign_name: 'Natal das crianças no Instagram' };
  if (i === 1) return { ...d, org_broadcast_id: 'b1' };
  if (i === 2) return { ...d, org_campaign_id: 'oc2', org_campaign_name: 'Cartaz na padaria do bairro' };
  return d;
});
cenarios.marketing = () => ({ tabelas: { ...tabelasPadrao, SocialPost: posts, Donation: doacoesMarketing }, funcao: funcaoMarketing });

// Episódio 13: a tela Conectar IA com duas conexões (Claude e ChatGPT) e um pedido da IA esperando a aprovação. A resposta
// da lista foi gerada pelo próprio código do conector (manageConnections do repositório dugood, com dados fictícios),
// para os blocos e as ferramentas ficarem iguais aos do app: dados-ia.json.
const dadosIa = JSON.parse(readFileSync(new URL('./dados-ia.json', import.meta.url), 'utf8'));
const funcaoIa = (nome, corpo, perfil, tab) => (nome === 'mcp-connections'
  ? (corpo?.action === 'list' ? dadosIa : { ok: true })
  : funcaoPadrao(nome, corpo, perfil, tab));
cenarios.ia = () => ({ funcao: funcaoIa });

// ── Organizador (série "DuGood na prática · Organizadores") ─────────────────────────────────────────────────────────
// Vendas da Corrida Solidária Viva (cv), vendida em nome da assessoria com 4% para cada uma das duas ONGs: a venda cai
// na conta Stripe do organizador; a parte das ONGs e a taxa da DuGood (5%, a padrão de todo organizador) ficam retidas.
const TAXA_DUGOOD = 5;
const itensCv = [
  [{ option_id: 'v5', lot_id: 'v5a', name: 'Kit 5 km', kind: 'ticket', quantity: 1, unit_price: 79 }],
  [{ option_id: 'v10', lot_id: 'v10a', name: 'Kit 10 km', kind: 'ticket', quantity: 1, unit_price: 99 }],
  [{ option_id: 'v5', lot_id: 'v5a', name: 'Kit 5 km', kind: 'ticket', quantity: 2, unit_price: 79 }, { option_id: 'vcam', name: 'Camiseta extra', kind: 'product', quantity: 1, unit_price: 49 }],
  [{ option_id: 'v10', lot_id: 'v10a', name: 'Kit 10 km', kind: 'ticket', quantity: 1, unit_price: 99 }, { option_id: 'vcam', name: 'Camiseta extra', kind: 'product', quantity: 1, unit_price: 49 }],
];
const r2 = (v) => Math.round(v * 100) / 100;
const HOJE_MS = Date.parse(D.hoje);
export const vendasCv = D.usuarios.slice(0, 22).map((u, i) => {
  const itens = itensCv[i % 4];
  const valor = itens.reduce((s, it) => s + it.quantity * it.unit_price, 0);
  const extra = i % 5 === 0 ? 20 : 0;
  const pix = i % 3 === 0;
  const tarifa = pix ? r2((valor + extra) * 0.0119) : r2((valor + extra) * 0.0399 + 0.39);
  const ongs = r2(valor * 0.08 + extra);
  const taxa = r2(valor * TAXA_DUGOOD / 100);
  const quando = new Date(HOJE_MS - (i * 2.4 + 0.5) * 86400000).toISOString();
  return {
    id: `vv${i}`, cause_id: 'cv', cause_title: 'Corrida Solidária Viva', user_email: u.email, donor_name: u.full_name, amount: r2(valor + extra),
    event_items: itens, event_extra_amount: extra, social_split: true, social_amount: ongs, platform_fee_amount: taxa, processing_fee_amount: tarifa,
    payment_method: pix ? 'Pix' : 'Cartão', status: 'completed', created_date: quando, partner_organizer_id: 'o1', organizer_id: 'o1',
    _tarifa: tarifa, _ongs: ongs, _taxa: taxa,
  };
});
const contribuicoesCv = vendasCv.flatMap((v) => [
  { id: `sc${v.id}a`, donation_id: v.id, cause_id: 'cv', cause_title: 'Corrida Solidária Viva', organizer_id: 'o1', organization_id: 'sem', organization_name: 'Instituto Semear',
    transfer_amount: r2((v.amount - v.event_extra_amount) * 0.04 + v.event_extra_amount), transfer_status: Date.parse(v.created_date) < HOJE_MS - 7 * 86400000 ? 'paid' : 'pending', donation_date: v.created_date },
  { id: `sc${v.id}b`, donation_id: v.id, cause_id: 'cv', cause_title: 'Corrida Solidária Viva', organizer_id: 'o1', organization_id: 'aco', organization_name: 'Casa Acolher',
    transfer_amount: r2((v.amount - v.event_extra_amount) * 0.04), transfer_status: Date.parse(v.created_date) < HOJE_MS - 7 * 86400000 ? 'paid' : 'pending', donation_date: v.created_date },
]);
// Extrato do organizador (getOrgStatement com o organizador): cada venda com a tarifa e o valor retido, e os repasses
const cartoes = ['visa', 'mastercard', 'elo'];
const linhasCv = vendasCv.map((v, i) => {
  const bruto = r2(v.amount + v._tarifa);
  const liberado = Date.parse(v.created_date) + (v.payment_method === 'Pix' ? 2 : 30) * 86400000;
  return {
    id: `txn_${v.id}`, type: 'charge', type_label: 'Venda', created: v.created_date, description: 'Corrida Solidária Viva', cause_id: 'cv', cause_title: 'Corrida Solidária Viva',
    recurring: false, origin_type: 'event', team_name: null, donor_name: v.donor_name, donor_email: v.user_email,
    payment_method: v.payment_method === 'Pix' ? 'Pix' : `${cartoes[i % 3]} •••• 4242`, donor_covered_fee: v._tarifa,
    gross: bruto, stripe_fee: v._tarifa, dugood_fee: r2(v._ongs + v._taxa), net: r2(bruto - v._tarifa - v._ongs - v._taxa),
    status: liberado <= HOJE_MS ? 'available' : 'pending', available_on: new Date(liberado).toISOString(), receipt_url: null,
  };
});
const repassesCv = [4, 11, 18].map((d) => {
  const ate = HOJE_MS - d * 86400000;
  const valor = linhasCv.filter((l) => l.status === 'available' && Date.parse(l.available_on) <= ate && Date.parse(l.available_on) > ate - 7 * 86400000).reduce((s, l) => s + l.net, 0);
  return { id: `po_cv${d}`, type: 'payout', type_label: 'Repasse para a conta bancária', created: new Date(ate).toISOString(), description: 'Repasse para a conta bancária',
    gross: -r2(valor), stripe_fee: 0, dugood_fee: 0, net: -r2(valor), status: 'available', available_on: new Date(ate).toISOString() };
}).filter((r) => r.net < 0);
const saldoCv = {
  available: r2(linhasCv.filter((l) => l.status === 'available').reduce((s, l) => s + l.net, 0) + repassesCv.reduce((s, r) => s + r.net, 0)),
  pending: r2(linhasCv.filter((l) => l.status === 'pending').reduce((s, l) => s + l.net, 0)),
};
const relatorioOrganizador = () => ({
  organizer_name: D.organizador.organizer_name,
  events: [
    { id: 'cv', title: 'Corrida Solidária Viva', payout_mode: 'organizer', event_date: '2027-03-21', organization: 'Instituto Semear' },
    { id: 'c3', title: 'Corrida do Bem 5K', payout_mode: 'organization', event_date: '2026-11-29', organization: D.org.name },
  ],
  sales: [
    ...vendasCv.map((v) => ({ id: v.id, date: v.created_date, cause_id: 'cv', items: v.event_items.map((it) => ({ name: it.name, kind: it.kind, quantity: it.quantity, amount: it.quantity * it.unit_price })),
      extra: v.event_extra_amount, gross: v.amount, social: v._ongs, platform_fee: v._taxa, organizer: r2(v.amount - v._ongs - v._taxa), cancelled_tickets: 0, manual: false, courtesy: false })),
    ...D.doacoes.filter((d) => d.cause_id === 'c3').map((d) => ({ id: d.id, date: d.created_date, cause_id: 'c3',
      items: (d.event_items || []).map((it) => ({ name: it.name, kind: it.kind === 'product' ? 'product' : 'ticket', quantity: it.quantity, amount: it.quantity * it.unit_price })),
      extra: d.event_extra_amount || 0, gross: d.amount, social: d.amount, platform_fee: 0, organizer: 0, cancelled_tickets: 0, manual: false, courtesy: false })),
  ],
});
const funcaoOrganizador = (nome, corpo, perfil, tab) => {
  if (nome === 'organizerStripeAccount') {
    if (corpo?.action === 'get_payouts') {
      return { payouts_enabled: true, balance: saldoCv, schedule: { interval: 'weekly', weekly_anchor: 'monday' }, bank: { bank_name: 'Banco Exemplo', last4: '4321' },
        payouts: [{ id: 'po_prox', amount: saldoCv.available, status: 'pending', arrival_date: new Date(HOJE_MS + 5 * 86400000).toISOString() },
          ...repassesCv.map((r) => ({ id: r.id, amount: -r.net, status: 'paid', arrival_date: r.created }))] };
    }
    return { connected: true, charges_enabled: true, payouts_enabled: true, details_submitted: true, business_type: 'company', platform_fee_percent: TAXA_DUGOOD };
  }
  if (nome === 'getOrgStatement') {
    const ini = Date.parse(corpo.from); const fim = Date.parse(corpo.to);
    return { mode: 'stripe', owner: 'organizer', truncated: false, rows: [...linhasCv, ...repassesCv].filter((r) => Date.parse(r.created) >= ini && Date.parse(r.created) <= fim).sort((a, b) => b.created.localeCompare(a.created)) };
  }
  if (nome === 'getOrganizerReport') return relatorioOrganizador();
  return funcaoPadrao(nome, corpo, perfil, tab);
};
const tabelasOrganizador = { ...tabelasPadrao, Donation: [...tabelasPadrao.Donation, ...vendasCv.map(({ _tarifa, _ongs, _taxa, ...v }) => v)], SocialContribution: contribuicoesCv };
cenarios.organizador = () => ({ tabelas: tabelasOrganizador, funcao: funcaoOrganizador });
// Organizador com o leilão da Corrida do Bem (o mesmo do episódio 9 das ONGs)
cenarios.organizadorLeilao = () => ({ tabelas: tabelasOrganizador,
  funcao: (nome, corpo, perfil, tab) => (nome === 'auctions' ? funcaoLeilao(nome, corpo, perfil, tab) : funcaoOrganizador(nome, corpo, perfil, tab)) });
