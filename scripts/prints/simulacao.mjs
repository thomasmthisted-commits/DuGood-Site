// Simulação do Supabase para os prints e os vídeos tutoriais: o app de verdade roda no navegador e as chamadas ao banco,
// às funções e ao login são respondidas com os dados fictícios de dados.mjs (nenhum dado real de doador, ONG ou loja).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import * as D from './dados.mjs';

// Repositório do app: de lá vem o esquema que liga cada entidade à tabela do Supabase
const APP_DIR = process.env.APP_DIR ?? new URL('../../../dugood/', import.meta.url).pathname;
const esquema = JSON.parse(readFileSync(join(APP_DIR, 'supabase/functions/_shared/esquema.json'), 'utf8'));
const entidadeDaTabela = Object.fromEntries(Object.entries(esquema.entidades).map(([nome, def]) => [def.tabela, nome]));
const SUPABASE = 'supabase.exemplo';

export const tabelasPadrao = {
  Organization: [D.org, ...D.ongsVenda],
  Cause: [...D.causas, D.eventosOrganizador[1], D.rascunhoOrganizador, D.eventoVenda],
  Donation: D.doacoes,
  UserProfile: D.perfis,
  User: [...D.usuarios, ...Object.values(D.pessoas)],
  Merchant: [D.loja],
  Benefit: D.beneficios,
  UserBenefitQRCode: D.resgates,
  DonationQRCode: D.ingressos,
  EventOrganizer: [D.organizador],
  EventRegistration: [],
  ImportedDonation: D.historico,
  DonorNote: [],
  CauseUpdate: [],
  OrgMonthlyReport: [],
};


const telas = [
  'inicio', 'geral', 'causas', 'causas.institucionais', 'doadores.recorrentes', 'eventos.lista', 'eventos.escanear', 'eventos.como',
  'fiscal.dados', 'fiscal.projetos', 'fiscal.doacoes', 'fiscal.recibos', 'doadores.lista', 'doadores.crm', 'doadores.composicao',
  'doadores.sorteios', 'instituicao.perfil', 'instituicao.documentos', 'financeiro.extrato', 'relatorios',
  'beneficios', 'beneficios.clientes', 'doacoes', 'loja', 'eventos', 'eventos.sorteios', 'conta.perfil',
];

const casa = (linha, q) =>
  Object.entries(q).every(([k, v]) => {
    if (k.startsWith('$')) return true;
    const valor = linha[k];
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      if ('$in' in v) return v.$in.includes(valor);
      if ('$ne' in v) return valor !== v.$ne;
      return true;
    }
    return valor === v;
  });

function ordenar(linhas, sort) {
  if (!sort) return linhas;
  const desc = sort.startsWith('-');
  const campo = sort.replace(/^[-+]/, '');
  return [...linhas].sort((a, b) => ((a[campo] ?? '') > (b[campo] ?? '') ? 1 : -1) * (desc ? -1 : 1));
}

// Filtros do PostgREST que a camada do app usa: eq, in, is.null e gte (campos fora das colunas vêm em extra->>campo)
function casaPostgrest(linha, params) {
  for (const [chave, valor] of params) {
    if (['select', 'order', 'limit', 'offset'].includes(chave)) continue;
    const campo = chave.replace(/^extra->>?/, '');
    const atual = linha[campo] ?? linha.extra?.[campo];
    const [op, ...resto] = valor.split('.');
    const alvo = resto.join('.');
    if (op === 'eq' && String(atual ?? '') !== alvo) return false;
    if (op === 'in' && !alvo.replace(/^\(|\)$/g, '').split(',').map((v) => v.replace(/^"|"$/g, '')).includes(String(atual ?? ''))) return false;
    if (op === 'is' && alvo === 'null' && atual != null) return false;
    if (op === 'gte' && String(atual ?? '') < alvo) return false;
  }
  return true;
}


export function funcaoPadrao(nome, corpo, perfil, tab = tabelasPadrao) {
  switch (nome) {
    case 'createStripeConnectAccount':
      return { connected: true, charges_enabled: true, payouts_enabled: true, details_submitted: true, account_id: 'acct_demo' };
    case 'getMerchantStats': {
      const users = D.resgates.map((q) => ({
        userName: D.usuarios.find((u) => u.email === q.user_email)?.full_name,
        userEmail: q.user_email,
        userPhone: D.perfis.find((p) => p.user_email === q.user_email)?.telefone,
        benefitDescription: D.beneficios.find((b) => b.id === q.benefit_id)?.description,
        timesUsed: q.times_used,
        maxUses: q.max_uses,
        unlockedDate: q.unlocked_date,
      }));
      return { totalBenefits: D.beneficios.length, totalActivations: users.length, uniqueUsers: users.length, users };
    }
    case 'organizerEvents': {
      const ongs = [
        { id: 'org1', name: D.org.name, logo_url: D.org.logo_url, category: D.org.category, description: D.org.description, city: 'São Paulo/SP' },
        { id: 'org2', name: 'Associação Exemplo de Saúde', logo_url: D.org.logo_url, category: 'health', description: 'Apoio a pacientes e famílias durante o tratamento.', city: 'Santos/SP' },
      ];
      if (corpo?.action === 'list' || !corpo?.action) return { events: D.eventosOrganizador, causes: D.eventosOrganizador, organizations: ongs };
      if (corpo.action === 'list_organizations') return { organizations: ongs };
      // Vendas do evento (abas Estatísticas e Configurações): só o valor e os itens de cada compra
      if (corpo.action === 'sales_data') return { donations: D.doacoes.filter((d) => d.cause_id === corpo.data?.cause_id) };
      return { success: true };
    }
    case 'accountAccess':
      return corpo?.action === 'me' ? { member: { role: 'admin', permissions: {} } } : {};
    case 'organizerStripeAccount':
      // Conta Stripe do organizador pronta (a taxa da DuGood fica de fora dos prints: ela é combinada com cada organizador)
      return { connected: true, charges_enabled: true, payouts_enabled: true, details_submitted: true, business_type: 'company', platform_fee_percent: 0 };
    case 'eventStaff':
      return D.staff;
    case 'sendCauseUpdate':
      if (corpo?.action === 'recipients') {
        const doEvento = D.doacoes.filter((d) => d.cause_id === corpo.cause_id);
        return {
          opted_out_count: 0,
          recipients: doEvento.map((d, i) => ({
            email: d.user_email, name: d.donor_name, kinds: ['buyer'], has_app: i % 3 !== 0, validated: i % 3 === 0,
            teams: d.team_name ? [d.team_name] : [], tickets: (d.event_items || []).filter((it) => it.kind === 'ticket').map((it) => it.name), companies: i % 4 === 0 ? ['Empresa Exemplo'] : [],
          })),
        };
      }
      return { success: true };
    case 'getOrgDonorInsights': {
      const mapa = {};
      for (const d of tab.Donation) {
        const x = (mapa[d.user_email] ??= { email: d.user_email, name: d.donor_name, total_amount: 0, donation_count: 0, last_donation_date: null, is_guest: false });
        x.total_amount += d.amount;
        x.donation_count += 1;
        if (!x.last_donation_date || d.created_date > x.last_donation_date) x.last_donation_date = d.created_date;
      }
      const contacts = {};
      const donors = Object.values(mapa).map((x) => {
        const p = tab.UserProfile.find((p) => p.user_email === x.email) ?? {};
        contacts[x.email] = { telefone: p.telefone ?? null, cpf: null };
        return { ...x, estado: p.estado, cidade: p.cidade, data_nascimento: p.data_nascimento, telefone: p.telefone, cpf: null, nivel_educacao: p.nivel_educacao, declared_fields: ['estado', 'cidade', 'data_nascimento', 'telefone'] };
      });
      // Cada doação de cada doador (d = posição em donors), como a função devolve para a tela Doadores da ONG
      const posicao = new Map(donors.map((x, i) => [x.email, i]));
      const tipo = (d) => (d.donation_type === 'recurring' ? 'recurring' : d.is_tax_incentivized ? 'incentivized'
        : D.causas.find((c) => c.id === d.cause_id)?.cause_type === 'event' ? 'event' : d.cause_id ? 'cause' : 'institutional');
      const entries = tab.Donation.map((d) => ({ d: posicao.get(d.user_email), at: d.created_date, amount: d.amount, cause_id: d.cause_id || null, kind: tipo(d),
        campaign: d.org_campaign_name || null, broadcast: !!d.org_broadcast_id }));
      const causes = D.causas.map((c) => ({ id: c.id, title: c.title, category: c.category, type: c.cause_type }));
      return { donors, contacts, totalDonations: tab.Donation.length, entries, causes };
    }
    case 'scanBenefitQRCode': {
      const q = D.resgates[0];
      const u = D.usuarios.find((x) => x.email === q.user_email);
      return { benefit: { ...q, description: D.beneficios.find((b) => b.id === q.benefit_id).description }, user: { email: u.email, full_name: u.full_name } };
    }
    case 'scanDonationQRCode': {
      const t = D.ingressos[1];
      return { qrCode: t, donor: { full_name: t.participant_name, email: t.user_email } };
    }
    case 'runRaffle':
      if (corpo?.action !== 'list') return { raffles: [] };
      return perfil === 'organizador' ? D.sorteiosOrganizador : D.sorteios;
    case 'getOrgStatement':
      return D.extrato(corpo);
    case 'getOrgReport':
      return D.relatorio();
    case 'claimGuestDonations':
      return { claimed: 0 };
    case 'getPublicDonationStats':
      // Ingressos à venda no modal de inscrição: o lote aberto de cada ingresso e o estoque da camiseta
      if (corpo?.action === 'event_availability' && corpo.cause_id === 'cv') {
        return {
          remaining: { vcam: 120 },
          lots: {
            v5: [{ id: 'v5a', name: '1º lote', price: 79, left: 0 }, { id: 'v5b', name: '2º lote', price: 99, left: 240 }],
            v10: [{ id: 'v10a', name: '1º lote', price: 99, left: 0 }, { id: 'v10b', name: '2º lote', price: 119, left: 260 }],
          },
        };
      }
      if (corpo?.action === 'event_availability') {
        return {
          remaining: { cam: 58 },
          lots: { k5: [{ id: 'l1', name: '1º lote', price: 50, left: 92 }, { id: 'l2', name: '2º lote', price: 70, left: 150 }, { id: 'l3', name: '3º lote', price: 90 }] },
        };
      }
      return { total: 48750 };
    default:
      return null;
  }
}

// Prepara o contexto do navegador: data parada, telas já vistas, sessão de quem está logado e as respostas do Supabase.
// `tabelas` e `funcao` trocam os dados (os vídeos montam uma ONG que está começando, por exemplo). Devolve o que faltou.
// `gravar`: o que o app cria, altera ou apaga fica guardado enquanto o contexto existe (os vídeos mostram o efeito de
// um clique, como ligar uma mensagem automática e as tarefas aparecerem); sem ele, a gravação responde e não guarda.
export async function prepararContexto(ctx, { perfil, tabelas: tabelasBase = tabelasPadrao, funcao = funcaoPadrao, hoje = D.hoje, imagens = new URL('./imagens', import.meta.url).pathname, gravar = false, idioma = 'pt' }) {
  const tabelas = gravar ? Object.fromEntries(Object.entries(tabelasBase).map(([k, v]) => [k, [...v]])) : tabelasBase;
  let novos = 0;
  await ctx.clock.setFixedTime(new Date(hoje));
  await ctx.addInitScript(([telas, idioma]) => {
    for (const painel of ['org', 'merchant', 'organizer']) localStorage.setItem(`tours:${painel}`, JSON.stringify(telas));
    localStorage.setItem('language', idioma);
    localStorage.setItem('has_seen_tutorial', 'true');
    localStorage.setItem('app_banner_dismissed', String(Date.now()));
    localStorage.setItem('theme', 'light');
  }, [telas, idioma]);
  // Quem está logado: uma sessão fictícia do Supabase, que não expira na data parada dos prints
  const pessoa = D.pessoas[perfil];
  if (pessoa) {
    await ctx.addInitScript(([chave, sessao]) => localStorage.setItem(chave, JSON.stringify(sessao)), [
      `sb-${SUPABASE.split('.')[0]}-auth-token`,
      {
        access_token: 'demo', refresh_token: 'demo', token_type: 'bearer', expires_in: 3600, expires_at: 4102444800,
        user: { id: pessoa.id, email: pessoa.email, aud: 'authenticated', role: 'authenticated', app_metadata: {}, user_metadata: {} },
      },
    ]);
  }
  const faltando = new Set();
  await ctx.route((u) => u.hostname === 'imagens.exemplo', (route) =>
    route.fulfill({ path: `${imagens}${new URL(route.request().url()).pathname}` }));
  // Supabase: tabelas (PostgREST), rpc, funções e login, respondidos com os dados fictícios
  await ctx.route((u) => u.hostname === SUPABASE, async (route) => {
    const req = route.request();
    const url = new URL(req.url());
    const caminho = url.pathname;
    const json = (dados, status = 200) => route.fulfill({
      status, contentType: 'application/json', headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' }, body: JSON.stringify(dados ?? null),
    });
    if (req.method() === 'OPTIONS') return json({});
    if (caminho.startsWith('/auth/v1/')) return pessoa ? json({ id: pessoa.id, email: pessoa.email, aud: 'authenticated' }) : json({}, 401);
    const rpc = caminho.match(/^\/rest\/v1\/rpc\/(\w+)/);
    if (rpc) {
      if (rpc[1] === 'compat_me') return json(pessoa ? { ...pessoa, _acesso: {} } : null);
      if (rpc[1] === 'compat_protegidos') return json([]);
      faltando.add(`rpc ${rpc[1]}`);
      return json(null);
    }
    const tab = caminho.match(/^\/rest\/v1\/(\w+)/);
    if (tab) {
      const nome = entidadeDaTabela[tab[1]];
      if (gravar && nome && !tabelas[nome]) tabelas[nome] = [];
      const linhas = tabelas[nome] ?? (faltando.add(`entidade ${nome ?? tab[1]}`), []);
      if (req.method() !== 'GET' && gravar) {
        const params = [...url.searchParams];
        if (req.method() === 'POST') {
          const corpo = req.postDataJSON?.() ?? {};
          const criados = (Array.isArray(corpo) ? corpo : [corpo]).map((l) => ({ id: `novo${++novos}`, created_date: hoje, ...l }));
          linhas.push(...criados);
          return json(criados, 201);
        }
        const alvo = linhas.filter((l) => casaPostgrest(l, params));
        if (req.method() === 'PATCH') { alvo.forEach((l) => Object.assign(l, req.postDataJSON?.() ?? {}, { updated_date: new Date().toISOString() })); return json(alvo); }
        if (req.method() === 'DELETE') { for (const l of alvo) linhas.splice(linhas.indexOf(l), 1); return json(alvo); }
      }
      if (req.method() !== 'GET') return json([{ id: 'novo', ...(req.postDataJSON?.() ?? {}) }], 201);
      const params = [...url.searchParams];
      let out = linhas.filter((l) => casaPostgrest(l, params));
      const ordem = url.searchParams.get('order')?.split(',')[0];
      if (ordem && !ordem.startsWith('id.')) {
        const [campo, sentido] = ordem.replace(/^extra->>?/, '').split('.');
        out = ordenar(out, `${sentido === 'desc' ? '-' : ''}${campo}`);
      }
      const offset = Number(url.searchParams.get('offset') ?? 0);
      const limit = Number(url.searchParams.get('limit') ?? 0);
      out = out.slice(offset, limit ? offset + limit : undefined);
      if ((req.headers().accept ?? '').includes('vnd.pgrst.object')) return out.length ? json(out[0]) : json(null, 406);
      return json(out);
    }
    const fn = caminho.match(/^\/functions\/v1\/([\w-]+)/);
    if (fn) {
      const r = funcao(fn[1], req.postDataJSON?.(), perfil, tabelas);
      if (r === null) faltando.add(`função ${fn[1]} ${req.postData()?.slice(0, 80) ?? ''}`);
      return json(r ?? {});
    }
    faltando.add(`outro ${req.method()} ${caminho}`);
    return json({});
  });
  await ctx.route((u) => u.pathname.startsWith('/api/'), async (route) => {
    const req = route.request();
    const url = new URL(req.url());
    const caminho = url.pathname;
    const json = (dados, status = 200) => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(dados ?? {}) });
    if (caminho.includes('/analytics/') || caminho.includes('/app-logs/')) return json({});
    if (caminho.includes('/public-settings/')) return json({ id: 'demo', public_settings: { auth_required: false } });
    if (caminho.endsWith('/entities/User/me')) return json(D.pessoas[perfil]);
    const ent = caminho.match(/\/entities\/([A-Za-z]+)(?:\/([^/]+))?$/);
    if (ent) {
      const [, nome, id] = ent;
      const linhas = tabelas[nome] ?? (faltando.add(`entidade ${nome}`), []);
      if (req.method() === 'GET') {
        if (id) return json(linhas.find((l) => l.id === id) ?? null, linhas.some((l) => l.id === id) ? 200 : 404);
        const q = url.searchParams.get('q') ? JSON.parse(url.searchParams.get('q')) : {};
        let out = ordenar(linhas.filter((l) => casa(l, q)), url.searchParams.get('sort'));
        const skip = Number(url.searchParams.get('skip') ?? 0);
        const limit = Number(url.searchParams.get('limit') ?? 0);
        out = out.slice(skip, limit ? skip + limit : undefined);
        return json(out);
      }
      return json({ id: id ?? 'novo', ...(req.postDataJSON?.() ?? {}) });
    }
    const fn = caminho.match(/\/functions\/([A-Za-z-]+)/);
    if (fn) {
      const r = funcao(fn[1], req.postDataJSON?.(), perfil, tabelas);
      if (r === null) faltando.add(`função ${fn[1]} ${req.postData()?.slice(0, 80) ?? ''}`);
      return json(r ?? {});
    }
    faltando.add(`outro ${req.method()} ${caminho}`);
    return json({});
  });
  return faltando;
}
