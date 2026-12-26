import styled, { createGlobalStyle } from 'styled-components'

export const Global = createGlobalStyle`
  :root {
    color-scheme: dark;
    font-family: Inter, 'Segoe UI', system-ui, sans-serif;
    color: #f5f2ff;
    background: #0b0b15;
    --muted: #b6b1c9;
    --border: #2c2644;
    --panel: #151222;
    --accent: #c4a4ff;
  }
  *, *::before, *::after { box-sizing: border-box; }
  body { margin: 0; }
  h1, h2, h3, p, figure { margin: 0; }
  p { color: var(--muted); line-height: 1.65; }
  h2 { font-size: clamp(1.55rem, 2.8vw, 2.15rem); letter-spacing: -.035em; margin-bottom: 1rem; }
  h3 { font-size: 1.12rem; }
  a { color: inherit; text-decoration: none; }
  button { font: inherit; }
  :focus-visible { outline: 2px solid #d0b6ff; outline-offset: 4px; }
  img { display: block; max-width: 100%; }
  svg { flex-shrink: 0; }
  .skip { position: fixed; top: 8px; left: 8px; z-index: 20; transform: translateY(-150%); padding: .6rem 1rem; background: #311960; }
  .skip:focus { transform: none; }
  @media (prefers-reduced-motion: no-preference) {
    html { scroll-behavior: smooth; }
  }
`

export const Wrap = styled.div`
  width: min(100% - clamp(2rem, 7vw, 7rem), 1392px);
  margin-inline: auto;
`

export const Header = styled.header`
  position: relative;
  z-index: 2;
  background: #0e0c19;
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
    nav { display: none; position: absolute; top: 100%; inset-inline: 0; background: #151222; border-bottom: 1px solid var(--border); padding: .75rem 1rem; align-items: stretch; }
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
  .brand-symbol { display: flex; align-items: center; justify-content: center; gap: 3px; width: 47px; height: 44px; background: linear-gradient(145deg, #7738da, #38329a); border: 1px solid #9a65ed; border-radius: 12px; }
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
  background: #211735;
  border: 1px solid #3d2c57;
  border-radius: 11px;
`

export const Button = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: .45rem;
  min-height: 42px;
  padding: .55rem .9rem;
  border: 1px solid #9867ed;
  border-radius: 8px;
  background: linear-gradient(110deg, #7739cd, #5241b7);
  color: white;
  font-weight: 650;
  font-size: .875rem;
  &.secondary { border-color: #493766; background: #1b142b; }
  &:hover { border-color: #d0b6ff; filter: brightness(1.12); }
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
  gap: clamp(1.25rem, 3.3vw, 3.25rem);
  padding-block: clamp(2rem, 5vw, 4.75rem);
  .intro { flex: 1 1 43%; min-width: 0; }
  .greeting { display: flex; align-items: center; gap: .55rem; color: #e2cfff; font-size: .96rem; font-weight: 650; }
  .greeting span { width: 8px; height: 8px; border-radius: 50%; background: #b67cff; box-shadow: 0 0 14px #b67cff; }
  h1 { margin-block: .5rem; font-size: clamp(3rem, 5.2vw, 5.3rem); line-height: .99; letter-spacing: -.065em; }
  em { display: block; color: #b37cff; font-style: normal; }
  .role { color: #f1e7ff; font-size: clamp(1.15rem, 2vw, 1.6rem); font-weight: 680; margin-bottom: .75rem; }
  .intro > p:not(.role) { max-width: 49ch; }
  ${Actions} { margin-top: 1.35rem; }
  @media (max-width: 780px) { flex-direction: column; align-items: stretch; }
`

export const HeroArt = styled.div`
  flex: 1 1 57%;
  min-width: 0;
  position: relative;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  isolation: isolate;
  min-height: clamp(305px, 28vw, 410px);
  padding: 1rem;
  border: 1px solid #37294f;
  border-radius: 20px;
  overflow: hidden;
  background: radial-gradient(ellipse at 20% 75%, #38205f, #131121);
  box-shadow: 0 16px 50px #03030a8c;
  img, &::after { position: absolute; inset: 0; width: 100%; height: 100%; z-index: -2; object-fit: cover; }
  &::after { content: ''; z-index: -1; background: linear-gradient(90deg, transparent, #100a20ba); }
  @media (max-width: 540px) { justify-content: stretch; align-items: end; min-height: 350px; padding: .7rem; }
`

export const Highlights = styled.ul`
  display: flex;
  flex-direction: column;
  gap: .5rem;
  list-style: none;
  padding: 0;
  margin: 0;
  li { display: flex; gap: .6rem; align-items: center; background: #171026ed; border: 1px solid #4b3766; border-radius: 10px; padding: .5rem .7rem; }
  strong, small { display: block; }
  strong { font-size: .81rem; }
  small { color: var(--muted); font-size: .72rem; margin-top: .2rem; }
  ${Badge} { width: 32px; height: 32px; }
  @media (max-width: 540px) {
    flex-direction: row;
    flex-wrap: wrap;
    width: 100%;
    li { flex: 1 1 calc(50% - .5rem); align-items: start; flex-direction: column; }
  }
`

export const Section = styled.section`
  margin-bottom: clamp(2.4rem, 5vw, 4rem);
  .next-heading { margin-top: clamp(2rem, 4vw, 3.4rem); }
`

export const Feature = styled.article`
  display: flex;
  overflow: hidden;
  background: var(--panel);
  border: 1px solid #3c2d5b;
  border-radius: 20px;
  box-shadow: 0 14px 48px #03030a75;
  > div { flex: 1 1 50%; min-width: 0; }
  h3 { font-size: clamp(1.65rem, 2.6vw, 2.3rem); }
  @media (max-width: 860px) { flex-direction: column; }
`

export const Devices = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: clamp(220px, 34vw, 390px);
  position: relative;
  padding: clamp(1.1rem, 5vw, 4rem);
  background: radial-gradient(ellipse at 25% 18%, #663ca2, transparent 65%), linear-gradient(130deg, #211139, #271648 58%, #20224e);
  .feature-icon { display: flex; flex-direction: column; align-items: center; gap: .8rem; color: #e1cdff; font-size: 1.6rem; font-weight: 700; }
  .laptop, .phone { border: 6px solid #151329; border-radius: 12px; box-shadow: 0 16px 35px #05020c99; background: #151329; }
  .laptop { position: relative; width: 100%; }
  .laptop::after { content: ''; position: absolute; inset-inline: -5%; height: 8px; background: linear-gradient(#736788, #343044); border-radius: 0 0 50% 50%; }
  .phone { position: absolute; width: 22%; right: 7%; bottom: 11%; overflow: hidden; }
  .laptop img, .phone img { width: 100%; height: auto; }
`

export const Cards = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
`

export const Card = styled.article`
  flex: 1 1 calc(25% - 1rem);
  min-width: 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: 15px;
  .preview { width: 100%; aspect-ratio: 16 / 8; object-fit: cover; object-position: top; border-bottom: 1px solid var(--border); }
  .emblem { display: flex; align-items: center; justify-content: center; background: radial-gradient(ellipse at center, #2c2251, #151222 80%); }
  ${Actions} { margin-top: auto; }
  @media (max-width: 1080px) { flex-basis: calc(50% - 1rem); }
  @media (max-width: 570px) { flex-basis: 100%; }
`

export const Tags = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: .37rem;
  list-style: none;
  margin: 0;
  padding: 0;
  li { color: #e0d0fd; background: #211831; border: 1px solid #3a2c50; border-radius: 6px; padding: .24rem .47rem; font-size: .76rem; }
`

export const ProjectBody = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: .85rem;
  padding: 1rem;
  ${Feature} & { padding: clamp(1.15rem, 3vw, 2.6rem); }
  .project-title { display: flex; align-items: center; gap: .65rem; }
  .caption { display: block; color: var(--muted); font-size: .8rem; }
  p, li { font-size: .88rem; }
  ${Tags} li { font-size: .73rem; }
  .details { display: flex; flex-wrap: wrap; gap: .4rem .95rem; list-style: none; margin: 0; padding: 0; }
  .details li { display: flex; align-items: baseline; gap: .37rem; color: #dfd7f1; }
  .details svg { color: #c4a4ff; align-self: start; margin-top: .18rem; }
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
  .timeline li { border-left: 2px solid #a274ea; padding-left: 1rem; }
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
