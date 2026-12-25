import { createGlobalStyle, styled } from 'styled-components'

export const Global = createGlobalStyle`
  :root { background: #f7f4ed; color: #211e18; font-family: "Segoe UI", system-ui, sans-serif; scroll-behavior: smooth; }
  *, *::before, *::after { box-sizing: border-box; }
  body { margin: 0; }
  a { color: inherit; }
  a:focus-visible { outline: 3px solid #6655af; outline-offset: 4px; }
  img { max-width: 100%; height: auto; display: block; }
  h1, h2, h3, p { margin: 0; }
  @media (prefers-reduced-motion: reduce) { :root { scroll-behavior: auto; } }
`
export const Wrap = styled.div`
  width: min(1120px, 100% - clamp(36px, 10vw, 112px)); margin: auto;
`
export const Skip = styled.a`
  position: absolute; top: 8px; left: 8px; padding: 8px; background: #fff; transform: translateY(-150%);
  &:focus { transform: none; }
`
export const Top = styled.header`
  border-bottom: 1px solid #d8d1c3;
  > div { display: flex; align-items: center; justify-content: space-between; padding: 22px 0; gap: 14px; flex-wrap: wrap; }
  nav { display: flex; align-items: center; gap: clamp(12px, 3vw, 30px); flex-wrap: wrap; font-size: .94rem; }
  a { text-decoration-thickness: 1px; text-underline-offset: 4px; }
`
export const Mark = styled.a`
  font-weight: 720; text-decoration: none; letter-spacing: -.025em;
  &::before { content: ""; display: inline-block; width: 10px; height: 10px; margin-right: 9px; background: #74491c; border-radius: 50%; }
`
export const Hero = styled.section`
  display: flex; justify-content: space-between; align-items: flex-end; gap: clamp(20px, 7vw, 82px);
  padding: clamp(62px, 11vw, 134px) 0 clamp(56px, 8vw, 104px); border-bottom: 1px solid #d8d1c3;
  > div { flex: 1 1 640px; }
  h1 { font-family: Georgia, serif; font-size: clamp(3rem, 10vw, 7.6rem); font-weight: 400; line-height: .87;
    letter-spacing: -.075em; max-width: 750px; }
  p { color: #534c42; font-size: clamp(1rem, 2vw, 1.15rem); line-height: 1.55; }
  @media (max-width: 760px) { flex-direction: column; align-items: flex-start; > div { flex-basis: auto; } }
`
export const Intro = styled.div`display: flex; flex-direction: column; gap: 18px;`
export const Role = styled.p`font-weight: 650; color: #74491c !important;`
export const Lead = styled.aside`display: flex; flex-direction: column; gap: 20px; max-width: 310px;`
export const Action = styled.a`
  width: fit-content; display: inline-flex; align-items: center; gap: 8px; padding: 11px 15px;
  text-decoration: none; font-size: .94rem; font-weight: 660; border: 1px solid #27221a; border-radius: 4px;
  &:hover { background: #27221a; color: #f7f4ed; }
`
export const Section = styled.section`
  display: flex; flex-direction: column; gap: 24px; padding: clamp(38px, 7vw, 76px) 0;
  h2 { font: 400 clamp(2.2rem, 6vw, 4.3rem)/1 Georgia, serif; letter-spacing: -.048em; }
`
export const Feature = styled.article`
  display: flex; align-items: stretch; min-width: 0; overflow: hidden; background: #eae4f6;
  border-radius: 12px; border: 1px solid #d2c8e4;
  figure { flex: 1.3 1 52%; margin: 0; min-width: 0; display: flex; align-items: center;
    padding: clamp(16px, 3.5vw, 44px); background: #ddd4ef; }
  img { object-fit: contain; border-radius: 6px; box-shadow: 0 8px 22px #30204b26; }
  @media (max-width: 740px) { flex-direction: column; }
`
export const Cards = styled.div`display: flex; flex-wrap: wrap; gap: 16px;`
export const Card = styled.article`
  display: flex; background: #fffdf8; border: 1px solid #d8d1c3; border-radius: 12px;
  flex: 1 1 275px; min-width: 0;
`
export const Description = styled.div`
  flex: 1 1 300px; display: flex; flex-direction: column; align-items: flex-start;
  gap: 14px; padding: clamp(21px, 4vw, 35px);
  h3 { font: 400 2rem/1 Georgia, serif; letter-spacing: -.035em; }
  p, li { color: #514b42; line-height: 1.55; }
  ul { padding-left: 17px; margin: 0; }
`
export const Tags = styled.ul`
  display: flex; flex-wrap: wrap; gap: 6px; padding: 0 !important; list-style: none;
  li { border: 1px solid #bcb2aa; border-radius: 20px; padding: 2px 8px; font-size: .8rem; }
`
export const Status = styled.p`font-size: .83rem; font-weight: 700; color: #554284 !important;`
export const Links = styled.div`
  display: flex; gap: 12px; flex-wrap: wrap; align-items: center; margin-top: auto; padding-top: 5px;
`
export const About = styled(Section)`
  border-top: 1px solid #d8d1c3;
  > div { display: flex; flex-wrap: wrap; gap: 28px; }
  article { flex: 1 1 280px; display: flex; flex-direction: column; gap: 12px; }
  p { line-height: 1.6; color: #534c42; }
`
export const Foot = styled.footer`
  border-top: 1px solid #d8d1c3;
  > div { padding: 25px 0; display: flex; gap: 12px; flex-wrap: wrap; justify-content: space-between; }
`
