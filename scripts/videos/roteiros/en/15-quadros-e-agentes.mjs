// English translation of roteiros/15-quadros-e-agentes.mjs (same scenes, same order).
export default {
  serie: 'DuGood in practice',
  titulo: 'Boards and agents',
  subtitulo: 'Your team organized, with an AI helping with the tasks',
  cenas: [
    {
      fala: 'Companies to prospect, grant calls, partnerships: organize it all in boards and put an AI agent to work helping your team with the tasks.',
    },
    {
      etapa: '1 · The boards',
      tomadas: [
        { fala: 'In Relationships, Boards, click New board, give it a name and set up the columns your way.' },
        { fala: 'Each card is a donor from your base or a free name, like a company or a grant call, with the next step, the date and the amount. Drag it between columns as it moves forward.' },
        { fala: 'The brain on each column holds who does it and the guideline for what to do. Cards from your columns show up in the Overview, under Needs your action.' },
      ],
    },
    {
      etapa: '2 · The calendar',
      tomadas: [
        { fala: 'The NGO calendar holds the team\'s meetings, events and tasks, and you can bring in your Google Calendar.' },
      ],
    },
    {
      etapa: '3 · The agent',
      tomadas: [
        { fala: 'In Home, Agents, create an AI agent: choose the model, paste the key from your account and write how it should work.' },
        { fala: 'In Roles, give it the task and where it works. This agent looks for local companies every Monday and creates the cards in the Mapear column.' },
        { fala: 'In History you see every step: it read the guidelines, did the research and created the card. It doesn\'t send messages: contact stays with the team.' },
        { fala: 'In Settings you choose what it can do in each part of the dashboard. Anything that needs permission becomes a request for you to approve.' },
      ],
    },
    {
      etapa: '4 · The guidelines',
      tomadas: [
        { fala: 'In Organization guidelines, write who you are, your voice and what never to do. The agent reads this, then the board\'s context and the column\'s guideline.' },
      ],
    },
    {
      lista: ['Boards your way', 'Who does it in each column', 'Agent with a scheduled task', 'You in control'],
      proximo: 'Episode 16 · Your team in the dashboard',
      fala: 'Boards your way, who does it in each column and an agent helping out, always with you in control. In the next episode: your team in the dashboard.',
    },
  ],
  // Textos da tela e o que se digita
  textos: {
    // a aba do agente (no menu também há Settings)
    "Ajustes": { "seletor": "button.border-b-2:has-text(\"Settings\")" },
  },
};
