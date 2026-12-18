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

const semStripe = (nome, corpo, perfil) =>
  nome === 'createStripeConnectAccount' ? { connected: false, charges_enabled: false } : funcaoPadrao(nome, corpo, perfil);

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
