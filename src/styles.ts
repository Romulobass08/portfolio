import styled, { createGlobalStyle } from 'styled-components'

export const Global = createGlobalStyle`
  :root {
    color-scheme: dark;
    font-family: 'Segoe UI', system-ui, sans-serif;
    color: #f1f6ff;
    background: #080f1b;
    --muted: #bdc9dd;
    --border: #263954;
    --panel: #0f1a2b;
    --accent: #65b7ff;
  }
  *, *::before, *::after { box-sizing: border-box; }
  body, h1, h2, h3, p, figure { margin: 0; }
  p { color: var(--muted); line-height: 1.52; }
  h2 { font-size: clamp(1.25rem, 2vw, 1.55rem); letter-spacing: -.025em; }
  h3 { font-size: 1.04rem; }
  a { color: inherit; text-decoration: none; }
  button { font: inherit; }
  :focus-visible { outline: 2px solid #9cdeff; outline-offset: 3px; }
  img { display: block; max-width: 100%; }
  svg, .brand-icon { flex-shrink: 0; }
  .brand-icon { display: inline-block; width: 19px; height: 19px; mask-size: contain; mask-repeat: no-repeat; mask-position: center; }
  main section[id] { scroll-margin-top: 82px; }
  .skip { position: fixed; top: 8px; left: 8px; z-index: 20; transform: translateY(-150%); padding: .6rem 1rem; background: #163d75; }
  .skip:focus { transform: none; }
  @media (prefers-reduced-motion: no-preference) { html { scroll-behavior: smooth; } }
`

export const Wrap = styled.div`
  width: min(100% - clamp(28px, 6.5vw, 112px), 1440px);
  margin-inline: auto;
`

export const Button = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: .45rem;
  min-height: 40px;
  padding: .5rem .85rem;
  border: 1px solid #3d86d1;
  border-radius: 7px;
  background: #1164ba;
  color: white;
  font-weight: 650;
  font-size: .87rem;
  .brand-icon { width: 16px; height: 16px; }
  &.secondary { border-color: #3b597d; background: #112038; }
  &:hover { background: #1a70c7; border-color: #77bbff; }
  &.secondary:hover { background: #1a2f4b; }
  &:active { filter: brightness(.87); }
`

export const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 3;
  background: #091321;
  border-bottom: 1px solid var(--border);
  ${Wrap} { display: flex; align-items: center; justify-content: space-between; min-height: 64px; gap: 1rem; }
  nav, .header-social, .mobile-social { display: flex; align-items: center; gap: clamp(.45rem, 1.25vw, 1.25rem); }
  .header-social, .mobile-social { gap: .45rem; }
  nav > a { color: var(--muted); font-size: .88rem; white-space: nowrap; padding: 1.25rem .35rem; border-bottom: 2px solid transparent; }
  nav > a:hover, nav > a[aria-current] { color: #edf6ff; border-bottom-color: var(--accent); }
  button, .mobile-social { display: none; }
  @media (max-width: 1080px) {
    button { display: inline-flex; align-items: center; gap: .4rem; min-height: 40px; color: inherit; background: var(--panel);
      border: 1px solid var(--border); padding: .45rem .65rem; border-radius: 7px; cursor: pointer; }
    .header-social { display: none; }
    nav { display: none; position: absolute; inset: 100% 0 auto; background: #111d30; border-bottom: 1px solid var(--border);
      padding: .7rem 1rem; align-items: stretch; }
    nav[data-open='true'] { display: flex; flex-direction: column; gap: .2rem; }
    nav > a { padding: .6rem .45rem; }
    .mobile-social { display: flex; flex-wrap: wrap; margin-top: .45rem; }
  }
`

export const Brand = styled.a`
  display: inline-flex;
  align-items: center;
  gap: .65rem;
  min-width: 0;
  line-height: 1.25;
  img { flex: none; border-radius: 7px; object-fit: cover; }
  strong { display: block; font-size: .98rem; }
  small { display: block; color: var(--muted); font-size: .76rem; }
`

export const Badge = styled.span`
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--accent);
  width: 36px;
  height: 36px;
  background: #142941;
  border: 1px solid #2a4868;
  border-radius: 8px;
`

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: .55rem;
`

export const Hero = styled.section`
  display: flex;
  align-items: center;
  gap: clamp(1.1rem, 3.3vw, 3rem);
  padding: clamp(1.1rem, 2.7vw, 2.3rem) 0;
  .intro { flex: 1 1 57%; min-width: 0; }
  h1 { font-size: clamp(2rem, 3.35vw, 3.25rem); line-height: 1.06; letter-spacing: -.045em; }
  .role { color: var(--accent); font-size: clamp(1.13rem, 1.9vw, 1.5rem); font-weight: 680; margin: .3rem 0 .6rem; }
  .lead { max-width: 60ch; font-size: clamp(.92rem, 1.2vw, 1.05rem); }
  ${Actions} { margin-top: 1.05rem; }
  @media (max-width: 760px) { flex-direction: column; align-items: stretch; }
`

export const Highlights = styled.ul`
  flex: 1 1 43%;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: center;
  gap: .42rem;
  margin: 0;
  padding: .75rem;
  list-style: none;
  border-radius: 12px;
  border: 1px solid #324d70;
  background: linear-gradient(90deg, #08162535, #091627a8), #0b182a url('/workstation.jpg') center / cover no-repeat;
  li { width: min(83%, 360px); display: flex; align-items: center; gap: .65rem; padding: .43rem .6rem;
    background: #101d30; border: 1px solid #355171; border-radius: 8px; }
  strong, small { display: block; }
  strong { font-size: .86rem; line-height: 1.25; }
  small { margin-top: .15rem; color: var(--muted); font-size: .75rem; line-height: 1.25; }
  ${Badge} { width: 31px; height: 31px; }
  @media (max-width: 470px) { li { width: 100%; } }
`

export const StackStrip = styled.section`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: .7rem 1.3rem;
  padding: .75rem 0 1.05rem;
  border-top: 1px solid var(--border);
  .stack-heading { display: flex; align-items: center; gap: .45rem; }
  .stack-heading svg { color: var(--accent); }
  h2 { font-size: 1.03rem; white-space: nowrap; }
  ul { flex: 1; display: flex; flex-wrap: wrap; gap: .38rem; list-style: none; padding: 0; margin: 0; }
  li { display: flex; align-items: center; gap: .38rem; border: 1px solid var(--border); border-radius: 7px;
    background: #0e1929; padding: .38rem .5rem; font-size: .74rem; white-space: nowrap; }
  @media (max-width: 650px) { ul { flex-basis: 100%; } }
`

export const Section = styled.section`
  margin-bottom: clamp(1.55rem, 3vw, 2.85rem);
  > h2 { margin-bottom: .75rem; }
  .section-heading { display: flex; align-items: center; gap: .55rem; margin-top: 1.1rem; }
  .section-heading svg { color: var(--accent); }
`

export const Tags = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: .32rem;
  list-style: none;
  padding: 0;
  margin: 0;
  li { color: #d4e8ff; background: #152844; border: 1px solid #284563; border-radius: 6px; padding: .23rem .4rem; font-size: .74rem; }
`

export const Media = styled.figure`
  display: flex;
  min-width: 0;
  align-items: center;
  justify-content: center;
  background: #090f19;
  border: 1px solid #344a68;
  border-radius: 8px;
  overflow: hidden;
  img { width: 100%; height: auto; object-fit: contain; }
`

export const Feature = styled.article`
  display: flex;
  align-items: center;
  gap: clamp(.7rem, 1.45vw, 1.35rem);
  padding: clamp(.8rem, 1.5vw, 1.4rem);
  background: #0e1b2e;
  border: 1px solid #2e5482;
  border-radius: 11px;
  > * { min-width: 0; }
  .feature-intro { flex: 1 1 26%; }
  .project-title { display: flex; align-items: center; gap: .6rem; margin: .55rem 0; }
  .feature-intro > p:not(.feature-label) { font-size: .87rem; margin-bottom: .65rem; }
  .feature-label { display: inline-flex; align-items: center; gap: .36rem; background: #17365d; color: #dceeff;
    border-radius: 6px; padding: .25rem .48rem; font-size: .75rem; font-weight: 650; }
  .feature-label svg { color: #87c5ff; }
  ${Media} { flex: 1 1 49%; }
  .feature-details { flex: 1 1 23%; }
  .feature-details ul { list-style: none; padding: 0; margin: 0 0 .75rem; }
  .feature-details li { display: flex; align-items: flex-start; gap: .42rem; font-size: .84rem; line-height: 1.35; margin-bottom: .4rem; }
  .feature-details li svg { color: #58dfa8; background: #183d3b; border-radius: 5px; padding: 2px; margin-top: .06rem; }
  @media (max-width: 1020px) {
    flex-wrap: wrap;
    .feature-intro { flex-basis: 32%; }
    ${Media} { flex-basis: 56%; }
    .feature-details { flex-basis: 100%; display: flex; flex-wrap: wrap; align-items: center; gap: .6rem; }
    .feature-details ul { flex: 1 1 350px; display: flex; flex-wrap: wrap; gap: .2rem .75rem; margin: 0; }
  }
  @media (max-width: 650px) { flex-direction: column; align-items: stretch; }
`

export const Cards = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: .85rem;
`

export const Card = styled.article`
  display: flex;
  flex-direction: column;
  flex: 1 1 calc(20% - .68rem);
  min-width: 0;
  padding: .75rem;
  gap: .5rem;
  border: 1px solid color-mix(in srgb, var(--project-color) 40%, #152034);
  border-radius: 10px;
  background: color-mix(in srgb, var(--project-color) 8%, #0e1623);
  .project-title { display: flex; align-items: center; gap: .45rem; }
  ${Badge} { width: 32px; height: 32px; background: color-mix(in srgb, var(--project-color) 22%, #142035); }
  p { font-size: .83rem; line-height: 1.43; flex: 1; }
  ${Media} { aspect-ratio: 2 / 1; }
  ${Media} img { height: 100%; }
  .card-links { display: flex; justify-content: space-between; align-items: center; gap: .4rem; }
  .card-links a { display: inline-flex; align-items: center; gap: .35rem; min-height: 34px; padding-inline: .15rem; font-size: .82rem; font-weight: 620; }
  .card-links a:hover { color: var(--accent); }
  @media (max-width: 1120px) { flex-basis: calc(33.33% - .85rem); }
  @media (max-width: 850px) { flex-basis: calc(50% - .85rem); }
  @media (max-width: 515px) { flex-basis: 100%; }
`

export const Panel = styled.div`
  padding: clamp(.9rem, 2.4vw, 1.45rem);
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: 10px;
  .timeline { display: flex; flex-wrap: wrap; gap: 1.25rem 2.5rem; list-style: none; margin: 0; padding: 0; }
  .timeline li { border-left: 2px solid var(--accent); padding-left: .9rem; }
  time { color: var(--accent); font-size: .8rem; }
  .timeline h3 { margin-block: .3rem; }
  .education { margin: 0; padding-left: 1.15rem; color: var(--muted); line-height: 1.65; }
  &.contact { display: flex; justify-content: space-between; align-items: center; gap: .8rem; flex-wrap: wrap; }
`

export const Footer = styled.footer`
  border-top: 1px solid var(--border);
  color: var(--muted);
  font-size: .84rem;
  ${Wrap} { padding-block: 1rem; display: flex; flex-wrap: wrap; justify-content: space-between; gap: .6rem; }
  a:hover { color: var(--accent); }
`
