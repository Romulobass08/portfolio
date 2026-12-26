import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { localDemos } from './local-demos.js'
import { Icon } from './Icon.js'
import { projects, demoHref, type Project } from './projects.js'
import { Actions, Badge, Brand, Button, Card, Cards, Feature, Footer, Global, Header, Hero,
  Highlights, Media, Panel, Section, StackStrip, Tags, Wrap } from './styles.js'

const github = 'https://github.com/Romulobass08'
const linkedin = 'https://www.linkedin.com/in/r%C3%B4mulo-fernandes-494150291/'
const navigation = [
  ['inicio', 'Início'], ['projetos', 'Projetos'], ['sobre', 'Sobre mim'],
  ['experiencia', 'Experiência'], ['formacao', 'Formação'], ['contato', 'Contato'],
]
const stack = [
  ['html5', 'HTML5', '#f16b4b'],
  ['css3', 'CSS3', '#66a8ff'],
  ['javascript', 'JavaScript', '#f7df1e'],
  ['typescript', 'TypeScript', '#79b7fa'],
  ['react', 'React', '#61dafb'],
  ['styledcomponents', 'Styled Components', '#f6a5d6'],
  ['nodedotjs', 'Node.js', '#83cd72'],
  ['express', 'Express', '#edf1f8'],
  ['mysql', 'MySQL', '#77b6dc'],
  ['docker', 'Docker', '#59b4fa'],
  ['redis', 'Redis', '#ff6b6b'],
  ['git', 'Git', '#ff805e'],
  ['githubactions', 'GitHub Actions', '#79b7fa'],
  ['vercel', 'Vercel', '#edf1f8'],
]

function BrandIcon({ name, color = 'currentColor' }: { name: string; color?: string }) {
  return <span className="brand-icon" aria-hidden="true" style={{
    backgroundColor: color, maskImage: 'url(/tecnologias/' + name + '.svg)',
  }} />
}

function SocialLinks() {
  return <>
    <Button href={github}><BrandIcon name="github" /> GitHub</Button>
    <Button className="secondary" href={linkedin}><BrandIcon name="linkedin" color="#85bfff" /> LinkedIn</Button>
  </>
}

function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('inicio')
  useEffect(() => {
    let frame = 0
    function update() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const current = [...navigation].reverse().find(([id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 130)
        const atBottom = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
        setActive(atBottom ? 'contato' : current?.[0] ?? 'inicio')
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return <Header onKeyDown={event => {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      document.getElementById('menu-toggle')?.focus()
    }
  }}>
    <Wrap>
      <Brand href="#inicio">
        <img src="/romulo-fernandes.jpg" width={42} height={42} alt="" />
        <span><strong>Rômulo Fernandes</strong><small>Desenvolvedor Full Stack</small></span>
      </Brand>
      <button type="button" id="menu-toggle" aria-controls="site-navigation" aria-expanded={open}
        onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} /> Menu</button>
      <nav id="site-navigation" aria-label="Navegação principal" data-open={open}>
        {navigation.map(([id, label]) => <a key={id} href={'#' + id}
          aria-current={active === id ? 'location' : undefined} onClick={() => {
            setActive(id)
            if (open) document.getElementById(id)?.focus({ preventScroll: true })
            setOpen(false)
          }}>{label}</a>)}
        <div className="mobile-social"><SocialLinks /></div>
      </nav>
      <div className="header-social"><SocialLinks /></div>
    </Wrap>
  </Header>
}

function ProjectTitle({ project, heading = 'h3' }: { project: Project; heading?: 'h2' | 'h3' }) {
  const Heading = heading
  return <div className="project-title">
    <Badge style={{ color: project.color }}><Icon name={project.icon} /></Badge>
    <Heading>{project.name}</Heading>
  </div>
}

function ProjectImage({ project, priority = false }: { project: Project; priority?: boolean }) {
  return <Media>
    <img src={project.screenshot} width={project.width} height={project.height} alt={project.imageDescription}
      loading={priority ? 'eager' : 'lazy'} decoding="async" />
  </Media>
}

function FeaturedProject({ project }: { project: Project }) {
  const demo = demoHref(project, import.meta.env.DEV ? localDemos[project.name] : undefined)
  return <Feature aria-label="Projeto em destaque">
    <div className="feature-intro">
      <p className="feature-label"><Icon name="star" size={16} /> Projeto em destaque</p>
      <ProjectTitle project={project} heading="h2" />
      <p>{project.summary}</p>
      <Tags aria-label="Tecnologias do FinTrack">{project.stack.map(item => <li key={item}>{item}</li>)}</Tags>
    </div>
    <ProjectImage project={project} priority />
    <div className="feature-details">
      <ul>{project.details.map(detail => <li key={detail}><Icon name="check" size={16} /> {detail}</li>)}</ul>
      {demo && <Button href={demo}><Icon name="external" size={16} /> Ver demonstração</Button>}
    </div>
  </Feature>
}

function ProjectCard({ project }: { project: Project }) {
  const demo = demoHref(project, import.meta.env.DEV ? localDemos[project.name] : undefined)
  return <Card style={{ '--project-color': project.color } as React.CSSProperties}>
    <ProjectTitle project={project} />
    <p>{project.summary}</p>
    <ProjectImage project={project} />
    <div className="card-links">
      {demo ? <a href={demo} aria-label={`Ver demonstração de ${project.name}`}>
        <Icon name="external" size={16} /> {project.status === 'Validado localmente' ? 'Demo local' : 'Ver demo'}
      </a> : <small>Validado localmente</small>}
      <a href={project.repository} aria-label={`Ver código de ${project.name} no GitHub`}><BrandIcon name="github" /></a>
    </div>
  </Card>
}

function App() {
  const featured = projects[0]
  const highlights = [
    ['calendar', '4+ anos de experiência', 'Desenvolvimento de software desde março de 2022'],
    ['layers', projects.length + ' projetos autorais completos', 'Aplicações implementadas e validadas'],
    ['code', 'Desenvolvimento Full Stack', 'Da interface ao banco de dados'],
    ['shield', 'Engenharia de software', 'Segurança, performance e integridade dos dados'],
  ]
  return <>
    <Global />
    <a className="skip" href="#conteudo">Pular para o conteúdo</a>
    <SiteHeader />
    <main id="conteudo" tabIndex={-1}>
      <Wrap>
        <Hero id="inicio" tabIndex={-1}>
          <div className="intro">
            <h1>Rômulo Fernandes</h1>
            <p className="role">Desenvolvedor Full Stack</p>
            <p className="lead">Desenvolvo e mantenho aplicações web em produção, da interface responsiva às APIs e ao banco de dados. Trabalho com React, Node.js, Express e MySQL.</p>
            <Actions>
              <Button href="#projetos"><Icon name="arrow" size={17} /> Conheça meus projetos</Button>
              <Button className="secondary" href="#contato"><Icon name="mail" size={17} /> Entrar em contato</Button>
            </Actions>
          </div>
          <Highlights aria-label="Resumo profissional">
            {highlights.map(([icon, title, description]) => <li key={title}>
              <Badge><Icon name={icon} size={18} /></Badge>
              <div><strong>{title}</strong><small>{description}</small></div>
            </li>)}
          </Highlights>
        </Hero>

        <StackStrip aria-labelledby="titulo-stack">
          <div className="stack-heading"><Icon name="code" /><h2 id="titulo-stack">Stack e tecnologias</h2></div>
          <ul>{stack.map(([slug, label, color]) => <li key={slug}><BrandIcon name={slug} color={color} />{label}</li>)}</ul>
        </StackStrip>

        <Section id="projetos" tabIndex={-1} aria-labelledby="titulo-projetos">
          <FeaturedProject project={featured} />
          <h2 id="titulo-projetos" className="section-heading"><Icon name="layers" /> Meus projetos</h2>
          <Cards>{[...projects].reverse().map(project => <ProjectCard key={project.name} project={project} />)}</Cards>
        </Section>

        <Section id="sobre" tabIndex={-1} aria-labelledby="titulo-sobre">
          <h2 id="titulo-sobre">Sobre mim</h2>
          <Panel><p>Atuo em tecnologia desde agosto de 2021. Nos meus projetos autorais, uso testes automatizados para validar regras de negócio, concorrência e controle de acesso.</p></Panel>
        </Section>

        <Section id="experiencia" tabIndex={-1} aria-labelledby="titulo-experiencia">
          <h2 id="titulo-experiencia">Experiência profissional</h2>
          <Panel><ol className="timeline">
            <li><time dateTime="2022-03">Desde março de 2022</time><h3>Desenvolvimento de software</h3><p>Desenvolvimento e manutenção de aplicações web em produção.</p></li>
            <li><time dateTime="2021-08">Desde agosto de 2021</time><h3>Atuação em tecnologia</h3></li>
          </ol></Panel>
        </Section>

        <Section id="formacao" tabIndex={-1} aria-labelledby="titulo-formacao">
          <h2 id="titulo-formacao">Formação</h2>
          <Panel><ul className="education">
            <li>Graduação em Análise e Desenvolvimento de Sistemas</li>
            <li>Pós-graduação em Segurança da Informação, em andamento</li>
            <li>Formação complementar em programação assistida por IA avançada</li>
          </ul></Panel>
        </Section>

        <Section id="contato" tabIndex={-1} aria-labelledby="titulo-contato">
          <Panel className="contact">
            <div><h2 id="titulo-contato">Contato</h2><p>Converse comigo no LinkedIn ou acompanhe meus projetos no GitHub.</p></div>
            <Actions><SocialLinks /></Actions>
          </Panel>
        </Section>
      </Wrap>
    </main>
    <Footer><Wrap><span>Rômulo Fernandes · Desenvolvedor Full Stack</span><a href="#inicio">Voltar ao início ↑</a></Wrap></Footer>
  </>
}

createRoot(document.getElementById('root')!).render(<App />)
