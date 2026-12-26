const paths: Record<string, string> = {
  code: 'm8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18',
  calendar: 'M4 6h16v15H4zM4 10h16M8 3v5m8-5v5',
  layers: 'm12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  star: 'm12 3 2.7 5.6 6.3.9-4.5 4.3 1 6.2-5.5-3-5.5 3 1-6.2L3 9.5l6.3-.9z',
  chart: 'M3 3v18h18M8 16v-4m5 4V8m5 8V5',
  headset: 'M3 14v-2a9 9 0 0 1 18 0v2m-18 0v4h4v-6H3m18 2v4h-4v-6h4v6a3 3 0 0 1-3 3h-5',
  board: 'M3 4h18v16H3zm6 0v16m6-16v16M5 8h2m4 0h2m4 0h2m-14 4h2m4 0h2',
  box: 'm12 2 9 5v10l-9 5-9-5V7zm-9 5 9 5 9-5m-9 5v10M7.5 4.5l9 5',
  pulse: 'M2 12h5l3-8 4 16 3-8h5',
  cloud: 'M6 19a5 5 0 1 1 1.2-9.9A6 6 0 0 1 19 11a4 4 0 0 1 0 8z',
  shield: 'm12 2 8 4v6c0 4-3 7-8 10-5-3-8-6-8-10V6zm-4 10 3 3 5-6',
  screen: 'M3 4h18v13H3zm6 17h6m-3-4v4',
  server: 'M3 3h18v7H3zm0 11h18v7H3zm3-7h1m-1 11h1',
  database: 'M4 6a8 3 0 0 0 16 0 8 3 0 0 0-16 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0',
  test: 'M9 3h6m-5 0v7l-5 8a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-8V3M8 15h8',
  arrow: 'M5 12h14m-6-6 6 6-6 6',
  external: 'M7 17 17 7M7 7h10v10',
  check: 'm5 12 4 4L19 6',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'm5 5 14 14M19 5 5 19',
  github: 'M9 19c-4 1-4-2-6-2m12 5v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.2-1.5 6.2-7A5.4 5.4 0 0 0 19 5c.1-.3.6-1.6-.2-3.4 0 0-1.2-.4-3.8 1.4a13 13 0 0 0-7 0C5.4 1.2 4.2 1.6 4.2 1.6 3.4 3.4 3.9 4.7 4 5a5.4 5.4 0 0 0-1.3 3.5c0 5.5 3.2 6.7 6.2 7a3.4 3.4 0 0 0-.9 2.6V22',
}

export function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={paths[name]} />
  </svg>
}
