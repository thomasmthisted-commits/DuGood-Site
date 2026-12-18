// Dados de cada momento da ONG nos vídeos (sobre os dados fictícios dos prints, dados.mjs)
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
