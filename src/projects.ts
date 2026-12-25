export type Project = {
  name: string
  summary: string
  stack: string[]
  details: string[]
  status: 'Publicado' | 'Validado localmente'
  repository?: string
  demo?: string
  screenshot?: string
}

export const projects: Project[] = [
  {
    name: 'TaskManager',
    summary: 'Organiza o trabalho de equipes com workspaces isolados e um quadro Kanban colaborativo.',
    stack: ['React', 'TypeScript', 'MySQL', 'Socket.IO'],
    details: ['Controle de acesso por workspace', 'Ordenação de cartões e conflitos de edição', 'Reconexão com atualização pelo servidor'],
    status: 'Publicado',
    repository: 'https://github.com/Romulobass08/taskmanager',
    demo: 'https://taskmanager-romulobass08.vercel.app',
    screenshot: '/capturas/taskmanager.png',
  },
  {
    name: 'HelpDesk Pro',
    summary: 'Centraliza chamados de atendimento e a conversa de cada cliente com a equipe.',
    stack: ['React', 'Express', 'Socket.IO', 'TiDB'],
    details: ['Acesso por papel e titularidade do chamado', 'Mensagens persistidas, reenvio e recibos de leitura'],
    status: 'Publicado',
    repository: 'https://github.com/Romulobass08/helpdesk-pro',
    demo: 'https://helpdesk-pro-romulobass08.vercel.app',
  },
  {
    name: 'FinTrack',
    summary: 'Acompanha receitas, despesas e transferências em um painel de finanças pessoais.',
    stack: ['React', 'Node.js', 'MySQL', 'TiDB'],
    details: ['Demonstração com dados fictícios em modo somente leitura', 'Paginação e filtros no servidor'],
    status: 'Publicado',
    repository: 'https://github.com/Romulobass08/fintrack',
    demo: 'https://fintrack-romulobass08.vercel.app',
  },
  {
    name: 'StockControl',
    summary: 'Acompanha o estoque e registra entradas, saídas e ajustes com trilha de auditoria.',
    stack: ['React', 'Express', 'MySQL', 'TypeScript'],
    details: ['Bloqueio de produto em retiradas concorrentes', 'Movimentos idempotentes e relatórios CSV'],
    status: 'Publicado',
    repository: 'https://github.com/Romulobass08/stockcontrol',
    demo: 'https://stockcontrol-romulobass08.vercel.app',
  },
]
