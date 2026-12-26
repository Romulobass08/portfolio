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
  screenshot: string
  width: number
  height: number
  imageDescription: string
  localDemo?: string
}

export const projects: Project[] = [
  {
    name: 'FinTrack',
    icon: 'chart',
    color: '#48e3aa',
    summary: 'Organiza receitas, despesas e transferências de diferentes contas e mostra como o saldo evolui ao longo do mês.',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MySQL', 'TiDB', 'Chart.js'],
    details: ['Dashboard financeiro interativo', 'Gestão de receitas e despesas', 'Transferências atômicas',
      'Valores com precisão decimal', 'Dados isolados por usuário', 'Demonstração interativa'],
    status: 'Publicado',
    repository: 'https://github.com/Romulobass08/fintrack',
    demo: 'https://fintrack-romulobass08.vercel.app',
    localDemo: 'http://localhost:5174/demo',
    screenshot: '/capturas/fintrack.png',
    width: 1894,
    height: 903,
    imageDescription: 'Painel financeiro com saldo total, indicadores mensais, gráfico de evolução e despesas por categoria',
  },
  {
    name: 'HelpDesk Pro',
    icon: 'headset',
    color: '#ff8b3b',
    summary: 'Reúne fila de chamados, responsáveis e conversas em tempo real em uma central de atendimento.',
    stack: ['React', 'Express', 'Socket.IO', 'TiDB'],
    details: ['Permissões por papel e titularidade', 'Mensagens persistidas e recibos de leitura'],
    status: 'Publicado',
    repository: 'https://github.com/Romulobass08/helpdesk-pro',
    demo: 'https://helpdesk-pro-romulobass08.vercel.app',
    localDemo: 'http://localhost:5175/demo',
    screenshot: '/capturas/helpdesk.png',
    width: 1903,
    height: 914,
    imageDescription: 'Central de atendimento do HelpDesk Pro com indicadores e fila de chamados',
  },
  {
    name: 'TaskManager',
    icon: 'board',
    color: '#c29aff',
    summary: 'Organiza tarefas por equipe e projeto em um Kanban colaborativo com atualizações em tempo real.',
    stack: ['React', 'TypeScript', 'MySQL', 'Socket.IO'],
    details: ['Controle de acesso por workspace', 'Ordenação e sincronização dos cartões'],
    status: 'Publicado',
    repository: 'https://github.com/Romulobass08/taskmanager',
    demo: 'https://taskmanager-romulobass08.vercel.app',
    localDemo: 'http://localhost:5176/login',
    screenshot: '/capturas/taskmanager.png',
    width: 1251,
    height: 907,
    imageDescription: 'Interface do TaskManager com quadro Kanban e cartões de tarefas',
  },
  {
    name: 'StockControl',
    icon: 'box',
    color: '#ff648b',
    summary: 'Controla entradas e saídas de estoque e permite rastrear a origem de cada alteração de saldo.',
    stack: ['React', 'Express', 'MySQL', 'TypeScript'],
    details: ['Retiradas concorrentes com bloqueio', 'Movimentos idempotentes e exportação CSV'],
    status: 'Publicado',
    repository: 'https://github.com/Romulobass08/stockcontrol',
    demo: 'https://stockcontrol-romulobass08.vercel.app',
    localDemo: 'http://localhost:5177/login',
    screenshot: '/capturas/stockcontrol.png',
    width: 1916,
    height: 913,
    imageDescription: 'Interface do StockControl para gestão de estoque',
  },
  {
    name: 'DevOps Monitor',
    icon: 'pulse',
    color: '#d9b585',
    summary: 'Acompanha disponibilidade, latência e incidentes para facilitar o diagnóstico de falhas em serviços.',
    stack: ['Node.js', 'Redis', 'Docker', 'Socket.IO'],
    details: ['Histórico de incidentes e recuperação', 'Sondagens de destinos autorizados'],
    status: 'Validado localmente',
    repository: 'https://github.com/Romulobass08/devops-monitor',
    localDemo: 'http://localhost:5179/demo',
    screenshot: '/capturas/devopsmonitor.png',
    width: 1915,
    height: 911,
    imageDescription: 'Painel do DevOps Monitor para acompanhar serviços e incidentes',
  },
]

export function demoHref(project: Project, local: boolean) {
  if (local && project.localDemo) return project.localDemo
  return project.demo ? project.demo + '/login' : undefined
}
