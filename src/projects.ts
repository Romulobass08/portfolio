export type Project = {
  name: string
  icon: string
  color: string
  summary: string
  stack: string[]
  details: string[]
  status: 'Publicado' | 'Validado localmente'
  repository: string
  demo?: string
  screenshot?: string
  mobileScreenshot?: string
}

export const projects: Project[] = [
  {
    name: 'FinTrack',
    icon: 'chart',
    color: '#48e3aa',
    summary: 'Aplicação web para organizar finanças pessoais e acompanhar o saldo em um dashboard interativo.',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MySQL', 'TiDB', 'Chart.js'],
    details: ['Gestão de receitas e despesas', 'Dashboard financeiro', 'Transferências atômicas', 'Precisão monetária', 'Autenticação JWT', 'Isolamento por usuário', 'Testes automatizados'],
    status: 'Publicado',
    repository: 'https://github.com/Romulobass08/fintrack',
    demo: 'https://fintrack-romulobass08.vercel.app',
    screenshot: '/capturas/fintrack.png',
  },
  {
    name: 'HelpDesk Pro',
    icon: 'headset',
    color: '#7ab5ff',
    summary: 'Central de atendimento com chamados e chat em tempo real.',
    stack: ['React', 'Express', 'Socket.IO', 'TiDB'],
    details: ['Permissões por papel e titularidade', 'Mensagens persistidas e recibos de leitura'],
    status: 'Publicado',
    repository: 'https://github.com/Romulobass08/helpdesk-pro',
    demo: 'https://helpdesk-pro-romulobass08.vercel.app',
    screenshot: '/capturas/helpdesk.png',
  },
  {
    name: 'TaskManager',
    icon: 'board',
    color: '#c29aff',
    summary: 'Quadro Kanban colaborativo para organizar tarefas em equipe.',
    stack: ['React', 'TypeScript', 'MySQL', 'Socket.IO'],
    details: ['Controle de acesso por workspace', 'Ordenação e sincronização dos cartões'],
    status: 'Publicado',
    repository: 'https://github.com/Romulobass08/taskmanager',
    demo: 'https://taskmanager-romulobass08.vercel.app',
    screenshot: '/capturas/taskmanager.png',
  },
  {
    name: 'StockControl',
    icon: 'box',
    color: '#55dcd9',
    summary: 'Controle de estoque com entradas, saídas e trilha de auditoria.',
    stack: ['React', 'Express', 'MySQL', 'TypeScript'],
    details: ['Retiradas concorrentes com bloqueio', 'Movimentos idempotentes e exportação CSV'],
    status: 'Publicado',
    repository: 'https://github.com/Romulobass08/stockcontrol',
    demo: 'https://stockcontrol-romulobass08.vercel.app',
    screenshot: '/capturas/stockcontrol.png',
  },
  {
    name: 'DevOps Monitor',
    icon: 'pulse',
    color: '#86e89a',
    summary: 'Monitoramento de disponibilidade, latência e incidentes de serviços.',
    stack: ['Node.js', 'Redis', 'Docker', 'Socket.IO'],
    details: ['Histórico de incidentes e recuperação', 'Sondagens de destinos autorizados'],
    status: 'Validado localmente',
    repository: 'https://github.com/Romulobass08/devops-monitor',
  },
]
