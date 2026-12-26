import styled, { createGlobalStyle } from 'styled-components'

export const Global = createGlobalStyle`
  :root {
    color-scheme: dark;
    font-family: Inter, 'Segoe UI', system-ui, sans-serif;
    color: #f1f7ff;
    background: #080F1C;
    --muted: #b5c6dc;
    --border: #283950;
    --panel: #101b2c;
    --accent: #70b5ff;
  }
  *, *::before, *::after { box-sizing: border-box; }
  body { margin: 0; }
  h1, h2, h3, p, figure { margin: 0; }
  p { color: var(--muted); line-height: 1.65; }
  h2 { font-size: clamp(1.55rem, 2.8vw, 2.15rem); letter-spacing: -.035em; margin-bottom: 1rem; }
  h3 { font-size: 1.12rem; }
  a { color: inherit; text-decoration: none; }
  button { font: inherit; }
  :focus-visible { outline: 2px solid #9cdeff; outline-offset: 4px; }
  img { display: block; max-width: 100%; }
  svg { flex-shrink: 0; }
  .skip { position: fixed; top: 8px; left: 8px; z-index: 20; transform: translateY(-150%); padding: .6rem 1rem; background: #163d75; }
  .skip:focus { transform: none; }
  @media (prefers-reduced-motion: no-preference) {
    html { scroll-behavior: smooth; }
  }
`

export const Wrap = styled.div`
  width: min(100% - clamp(2rem, 7vw, 7rem), 1200px);
  margin-inline: auto;
`

export const Header = styled.header`
  position: relative;
  z-index: 2;
  background: #0a1322;
  border-bottom: 1px solid var(--border);
  ${Wrap} { display: flex; align-items: center; justify-content: space-between; min-height: 76px; gap: 1.15rem; }
  nav { display: flex; align-items: center; gap: clamp(.75rem, 1.6vw, 1.6rem); }
  nav a { color: var(--muted); font-size: .9rem; white-space: nowrap; }
  nav a:hover { color: var(--accent); }
  .header-github, button, .mobile-github { align-items: center; gap: .5rem; }
  .header-github { display: inline-flex; white-space: nowrap; }
  button, .mobile-github { display: none; }
  @media (max-width: 940px) {
    button { display: inline-flex; color: inherit; background: var(--panel); border: 1px solid var(--border); padding: .52rem .65rem; border-radius: 8px; cursor: pointer; }
    .header-github { display: none; }
    nav { display: none; position: absolute; top: 100%; inset-inline: 0; background: #111D30; border-bottom: 1px solid var(--border); padding: .75rem 1rem; align-items: stretch; }
    nav[data-open='true'] { display: flex; flex-direction: column; gap: 0; }
    nav a { padding: .7rem 1rem; }
    .mobile-github { display: inline-flex; }
  }
`

export const Brand = styled.a`
  display: inline-flex;
  align-items: center;
  gap: .7rem;
  line-height: 1.3;
  small { display: block; color: var(--muted); font-size: .75rem; }
`

export const Badge = styled.span`
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--accent);
  width: 41px;
  height: 41px;
  background: #142941;
  border: 1px solid #2a4868;
  border-radius: 11px;
`

export const Button = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: .45rem;
  min-height: 42px;
  padding: .55rem .9rem;
  border: 1px solid #70b4ff;
  border-radius: 8px;
  background: #7abaff;
  color: #081424;
  font-weight: 650;
  font-size: .875rem;
  &.secondary { border-color: #42688d; background: #13243b; color: #f1f7ff; }
  &:hover { border-color: #b1d9ff; filter: brightness(1.12); }
  &:active { filter: brightness(.9); }
  @media (prefers-reduced-motion: no-preference) { transition: filter .18s, border-color .18s; }
`

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: .58rem;
`

export const Hero = styled.section`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: clamp(1.2rem, 5vw, 4rem);
  padding-block: clamp(2rem, 5vw, 4.7rem);
  .intro { flex: 1; min-width: 0; }
  .role { color: var(--accent); font-size: clamp(1rem, 1.65vw, 1.2rem); font-weight: 650; }
  .lead { max-width: 63ch; margin: .85rem 0 1.25rem; }
  h1 { margin-top: .55rem; font-size: clamp(2.35rem, 6.2vw, 5.25rem); line-height: 1.03; letter-spacing: -.065em; }
  em { color: #bddbff; font-style: normal; }
  ${Actions} { margin-top: 1.2rem; }
  @media (max-width: 600px) {
    flex-direction: column-reverse;
    align-items: flex-start;
    h1 { font-size: clamp(2.4rem, 9vw, 3.6rem); }
  }
`

export const Portrait = styled.figure`
  flex: 0 0 23%;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 1.4rem;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: #0e1a2b;
  img { width: min(100%, 150px); height: auto; border-radius: 9px; }
  @media (max-width: 600px) { padding: .35rem; img { width: 92px; } }
`

export const Section = styled.section`
  margin-bottom: clamp(2.4rem, 5vw, 4rem);
  .next-heading { margin-top: clamp(2rem, 4vw, 3.4rem); }
`

export const Feature = styled.article`
  display: flex;
  overflow: hidden;
  align-items: stretch;
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: 12px;
  > div { flex: 1 1 40%; min-width: 0; }
  > figure { flex: 1 1 60%; min-width: 0; }
  h3 { font-size: clamp(1.65rem, 2.6vw, 2.3rem); }
  @media (max-width: 860px) { flex-direction: column; }
`

export const ProjectMedia = styled.figure`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: center;
  background: #0a1320;
  img { width: 100%; height: auto; object-fit: contain; }
  figcaption { padding: .6rem .85rem; color: var(--muted); font-size: .78rem; }
  ${Feature} & { border-right: 1px solid var(--border); }
  @media (max-width: 860px) { ${Feature} & { border-right: 0; border-bottom: 1px solid var(--border); } }
`

export const Cards = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
`

export const Card = styled.article`
  flex: 1 1 calc(50% - 1rem);
  min-width: 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: 15px;
  ${ProjectMedia} { aspect-ratio: 2 / 1; border-bottom: 1px solid var(--border); }
  ${ProjectMedia} img { height: 100%; }
  ${Actions} { margin-top: auto; }
  @media (max-width: 570px) { flex-basis: 100%; }
`

export const Tags = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: .37rem;
  list-style: none;
  margin: 0;
  padding: 0;
  li { color: #cde9ff; background: #142942; border: 1px solid #304c6b; border-radius: 6px; padding: .24rem .47rem; font-size: .76rem; }
`

export const ProjectBody = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: .85rem;
  padding: 1rem;
  .approach { border-left: 2px solid #58cfa6; padding-left: .7rem; }
  ${Feature} & { padding: clamp(1.15rem, 3vw, 2.6rem); }
  .project-title { display: flex; align-items: center; gap: .65rem; }
  .caption { display: block; color: var(--muted); font-size: .8rem; }
  p, li { font-size: .88rem; }
  ${Tags} li { font-size: .73rem; }
  .details { display: flex; flex-wrap: wrap; gap: .4rem .95rem; list-style: none; margin: 0; padding: 0; }
  .details li { display: flex; align-items: baseline; gap: .37rem; color: #dae8f7; }
  .details svg { color: #38BDF8; align-self: start; margin-top: .18rem; }
  ${Card} & .details li { width: 100%; }
`

export const Panel = styled.div`
  padding: clamp(1rem, 2.4vw, 1.7rem);
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: 15px;
  > p + p { margin-top: .75rem; }
  .project-title { display: flex; align-items: center; gap: .65rem; }
  .caption { font-size: .78rem; margin-block: .65rem .35rem; }
  .timeline { display: flex; flex-wrap: wrap; gap: 1.5rem 3rem; list-style: none; margin: 0; padding: 0; }
  .timeline li { border-left: 2px solid #38BDF8; padding-left: 1rem; }
  time { color: var(--accent); font-size: .82rem; }
  .timeline h3 { margin-block: .35rem; }
  &.contact { display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap: wrap; }
  &.contact h2 { margin-bottom: .35rem; }
`

export const InfoCards = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: .9rem;
  ${Panel} { flex: 1 1 calc(33% - 1rem); min-width: min(100%, 240px); }
`

export const Footer = styled.footer`
  border-top: 1px solid var(--border);
  color: var(--muted);
  font-size: .85rem;
  ${Wrap} { padding-block: 1.2rem; display: flex; flex-wrap: wrap; justify-content: space-between; gap: .8rem; }
  a:hover { color: var(--accent); }
`
