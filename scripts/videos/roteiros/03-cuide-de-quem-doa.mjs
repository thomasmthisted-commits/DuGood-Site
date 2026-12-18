// Episódio 3 da série "DuGood na prática": agradecer e cuidar de quem doa (a base de doadores, as mensagens
// automáticas, que só criam a tarefa com o texto pronto, e as tarefas do dia). Formato das cenas no roteiro 01.
export default {
  id: '03-cuide-de-quem-doa',
  serie: 'DuGood na prática',
  episodio: 3,
  titulo: 'Agradeça e cuide de quem doa',
  subtitulo: 'Mensagens automáticas, tarefas do dia e o histórico de cada doador',
  cenas: [
    {
      tipo: 'abertura',
      fala: 'Quem é bem agradecido doa de novo. Vamos ver como a DuGood ajuda a sua equipe a não esquecer ninguém.',
    },
    {
      tipo: 'tela', cenario: 'cuidar', url: '/OrganizationDashboard?view=doadores.lista&aba=base', etapa: '1 · Seus doadores',
      tomadas: [
        {
          destaque: { area: { x: 292, y: 452, w: 1108, h: 428 } }, clique: { texto: 'Ana Souza' }, zoom: 1.15,
          fala: 'Em Relacionamento, Doadores, fica a sua base: quem doou, quanto, quando foi a última vez e como falar com cada pessoa.',
        },
        {
          antes: [{ texto: 'Ana Souza', esperar: 2500 }],
          destaque: { area: { x: 866, y: 4, w: 570, h: 892 } }, zoom: 1.2,
          fala: 'Clique num doador para abrir a ficha, com todas as doações e os contatos que a equipe já fez.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'pronta', url: '/OrganizationDashboard?view=relacionamento&crm=reguas', etapa: '2 · Mensagens automáticas',
      tomadas: [
        {
          destaque: { area: { x: 288, y: 190, w: 1112, h: 450 } }, clique: { seletor: '[role=switch]', nth: 4 }, zoom: 1.2,
          fala: 'Em Relacionamento com o doador, as Mensagens automáticas avisam a equipe na hora certa: uma primeira doação, um aniversário, alguém que parou de doar.',
        },
        {
          antes: [{ seletor: '[role=switch]', nth: 4 }, { seletor: '[role=switch]', nth: 6 }, { seletor: '[role=switch]', nth: 1, esperar: 2500 }],
          destaque: { area: { x: 296, y: 444, w: 1100, h: 60 } }, zoom: 1.5,
          fala: 'Ligue as que fazem sentido para vocês. Nada é enviado sozinho: cada mensagem vira uma tarefa, com o texto pronto.',
        },
      ],
    },
    {
      tipo: 'tela', cenario: 'cuidar', url: '/OrganizationDashboard?view=relacionamento&crm=tarefas', etapa: '3 · Tarefas do dia',
      tomadas: [
        {
          destaque: { area: { x: 290, y: 230, w: 366, h: 618 } }, clique: { texto: 'Agradecer a 1ª doação' }, zoom: 1.25,
          fala: 'Em Tarefas, a equipe vê o que fazer hoje: agradecer a primeira doação da Renata, dar parabéns à Carla, chamar o Paulo de volta.',
        },
        {
          antes: [{ texto: 'Agradecer a 1ª doação', esperar: 3000 }],
          destaque: { area: { x: 880, y: 108, w: 542, h: 462 } }, clique: { botao: 'WhatsApp' }, zoom: 1.45,
          fala: 'Abra a tarefa. A mensagem já vem escrita, com o nome da pessoa e a causa. Ajuste se quiser.',
        },
        {
          antes: [{ botao: 'WhatsApp', esperar: 1500 }],
          destaque: { texto: 'Enviou pelo WhatsApp?', caixa: true }, clique: { botao: 'Registrar e concluir' }, zoom: 1.5,
          fala: 'Toque em WhatsApp: a conversa abre com o texto pronto. Depois de enviar, registre o contato.',
        },
        {
          antes: [{ botao: 'Registrar e concluir', esperar: 2500 }],
          destaque: { area: { x: 876, y: 158, w: 554, h: 172 } }, zoom: 1.5,
          fala: 'A tarefa sai da lista e o contato entra no histórico da Renata. Assim toda a equipe sabe quem já recebeu um obrigado.',
        },
      ],
    },
    {
      tipo: 'fecho',
      lista: ['Agradeça cada 1ª doação', 'Lembre os aniversários', 'Chame de volta quem parou', 'Registre cada contato'],
      proximo: 'Episódio 4 · Doação mensal',
      fala: 'Agradeça cada primeira doação, lembre os aniversários, chame de volta quem parou de doar e registre cada contato. No próximo vídeo: a doação mensal.',
    },
  ],
};
