import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Icon } from './Icon.js'
import { projects, type Project } from './projects.js'
import { Global, Wrap, Header, Brand, Badge, Button, Hero, HeroArt, Highlights, Section,
  Feature, Devices, Cards, Card, ProjectBody, Tags, Actions, InfoCards, Panel, Footer } from './styles.js'

const github = 'https://github.com/Romulobass08'
const navigation = [
  ['inicio', 'Início'], ['projetos', 'Projetos'], ['sobre', 'Sobre'],
  ['tecnologias', 'Tecnologias'], ['experiencia', 'Experiência'], ['contato', 'Contato'],
]
const highlights = [
  ['board', 'Projetos autorais', 'Aplicações com demonstrações públicas'],
  ['code', 'Desenvolvimento Full Stack', 'Da interface ao banco de dados'],
  ['cloud', 'Publicação em nuvem', 'Vercel, Render e TiDB Cloud'],
  ['shield', 'Engenharia de software', 'Segurança, integridade e testes'],
]
const technologies = [
  {
    icon: 'screen',
    name: 'Frontend',
    work: [
      'HTML5', 'CSS3', 'JavaScript (ES6+)', 'React', 'Styled Components', 'Flexbox',
      'Axios', 'Highcharts', 'React Router', 'Context API', 'Desenvolvimento responsivo',
    ],
    personal: ['TypeScript', 'Vite', 'Styled Components', 'Chart.js'],
  },
  {
    icon: 'server',
    name: 'Backend',
    work: ['Node.js', 'Express', 'APIs REST'],
    personal: ['Socket.IO', 'Zod', 'Winston', 'Swagger/OpenAPI'],
  },
  {
    icon: 'database',
    name: 'Banco de dados',
    work: ['MySQL', 'SQL', 'MariaDB'],
    personal: ['TiDB Cloud', 'Redis'],
  },
  {
    icon: 'cloud',
    name: 'Infraestrutura e DevOps',
    work: ['Git', 'GitHub', 'Linux', 'PM2'],
    personal: ['Docker', 'Docker Compose', 'GitHub Actions', 'CI/CD', 'Vercel', 'Render'],
  },
  {
    icon: 'shield',
    name: 'Segurança',
    work: ['JWT', 'Autenticação', 'Controle de acesso'],
    personal: ['JWT', 'bcrypt', 'TLS', 'Controle de acesso', 'Proteção contra SSRF'],
  },
  {
    icon: 'test',
    name: 'Testes e qualidade',
    personal: ['Node.js Test Runner', 'Supertest', 'Testes de integração'],
  },
]


function SiteHeader() {
  const [open, setOpen] = useState(false)
  return <Header onKeyDown={event => {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      document.getElementById('menu-toggle')?.focus()
    }
  }}>
    <Wrap>
      <Brand href="#inicio">
        <span className="brand-symbol"><Icon name="code" size={13} /><b>RF</b></span>
        <span><strong>Rômulo Fernandes</strong><small>Desenvolvedor Full Stack</small></span>
      </Brand>
      <button type="button" id="menu-toggle" aria-controls="site-navigation" aria-expanded={open}
        onClick={() => setOpen(!open)}>
        <Icon name={open ? 'close' : 'menu'} /> Menu
      </button>
      <nav id="site-navigation" aria-label="Navegação principal" data-open={open}>
        {navigation.map(([id, label]) => <a key={id} href={'#' + id} onClick={() => {
          if (open) document.getElementById(id)?.focus()
          setOpen(false)
        }}>{label}</a>)}
        <a className="mobile-github" href={github}><Icon name="github" size={16} /> GitHub</a>
      </nav>
      <a className="header-github" href={github}><Icon name="github" size={16} /> GitHub</a>
    </Wrap>
  </Header>
}

function ProjectDescription({ project, featured = false }: { project: Project; featured?: boolean }) {
  return <ProjectBody>
    <div className="project-title">
      <Badge style={{ color: project.color }}><Icon name={project.icon} /></Badge>
      <div><h3>{project.name}</h3>
        {featured && <span className="caption">Gestão financeira pessoal</span>}
      </div>
    </div>
    <p>{project.summary}</p>
    <ul className="details">
      {project.details.map(detail => <li key={detail}><Icon name="check" size={15} />{detail}</li>)}
    </ul>
    <Tags aria-label={'Tecnologias de ' + project.name}>{project.stack.map(item => <li key={item}>{item}</li>)}</Tags>
    {!project.demo && <p className="caption">Validado localmente · sem demonstração pública homologada</p>}
    <Actions>
      {project.demo && <Button href={project.demo + '/login'} aria-label={'Acessar demonstração de ' + project.name}>
        {featured ? 'Acessar demonstração' : 'Demo'} <Icon name="external" size={16} />
      </Button>}
      <Button className="secondary" href={project.repository} aria-label={'Ver código de ' + project.name}>
        <Icon name="github" size={16} /> {featured ? 'Ver código' : 'GitHub'}
      </Button>
    </Actions>
  </ProjectBody>
}

function App() {
  const [featured, ...others] = projects
  return <>
    <Global />
    <a className="skip" href="#conteudo">Pular para o conteúdo</a>
    <SiteHeader />
    <main id="conteudo" tabIndex={-1}>
      <Wrap>
        <Hero id="inicio" tabIndex={-1}>
          <div className="intro">
            <p className="greeting"><span /> Olá, eu sou</p>
            <h1>Rômulo <em>Fernandes</em></h1>
            <p className="role">Desenvolvedor Full Stack</p>
            <p>Desenvolvo aplicações web com React, Node.js e MySQL. Nos meus projetos autorais, trabalho da interface à publicação, com foco em segurança, integridade dos dados e testes.</p>
            <Actions><Button href="#projetos">Ver meus projetos <Icon name="arrow" size={18} /></Button></Actions>
          </div>
          <HeroArt>
            <img src="/workstation.jpg" alt="" width={1120} height={630} fetchPriority="high" />
            <Highlights>
              {highlights.map(([icon, title, description]) => <li key={title}>
                <Badge><Icon name={icon} size={17} /></Badge><div><strong>{title}</strong><small>{description}</small></div>
              </li>)}
            </Highlights>
          </HeroArt>
        </Hero>

        <Section id="projetos" tabIndex={-1} aria-labelledby="titulo-projetos">
          <h2 id="titulo-projetos">Projeto em destaque</h2>
          <Feature>
            <Devices>
              {featured.screenshot ? <>
                <div className="laptop"><img src={featured.screenshot} width={1857} height={911} loading="lazy" decoding="async" alt="Dashboard de receitas e despesas do FinTrack no desktop" /></div>
                {featured.mobileScreenshot && <div className="phone"><img src={featured.mobileScreenshot} loading="lazy" decoding="async" alt="Dashboard web do FinTrack na versão mobile" /></div>}
              </> : <div className="feature-icon"><Icon name="chart" size={104} /><strong>FinTrack</strong></div>}
            </Devices>
            <ProjectDescription project={featured} featured />
          </Feature>

          <h2 className="next-heading">Outros projetos</h2>
          <Cards>
            {others.map(project => <Card key={project.name}>
              {project.screenshot
                ? <img className="preview" src={project.screenshot} loading="lazy" decoding="async" alt={'Captura da interface do ' + project.name} />
                : <div className="preview emblem" style={{ color: project.color }}><Icon name={project.icon} size={42} /></div>}
              <ProjectDescription project={project} />
            </Card>)}
          </Cards>
        </Section>

        <Section id="sobre" tabIndex={-1} aria-labelledby="titulo-sobre">
          <h2 id="titulo-sobre">Sobre mim</h2>
          <Panel>
            <p>Atuo em tecnologia desde agosto de 2021 e em desenvolvimento de software desde março de 2022. Minha experiência Full Stack inclui sistemas reais em produção, com React, Node.js, Express e MySQL.</p>
            <p>Sou graduado em Análise e Desenvolvimento de Sistemas, curso pós-graduação em Segurança da Informação e tenho formação complementar em programação assistida por IA avançada.</p>
          </Panel>
        </Section>

        <Section id="tecnologias" tabIndex={-1} aria-labelledby="titulo-tecnologias">
          <h2 id="titulo-tecnologias">Tecnologias</h2>
          <InfoCards>
            {technologies.map(({ icon, name, work, personal }) => <Panel key={name} as="article">
              <div className="project-title"><Badge><Icon name={icon} /></Badge><h3>{name}</h3></div>
              {work && <><p className="caption">Uso profissional</p><Tags>{work.map(item => <li key={item}>{item}</li>)}</Tags></>}
              <p className="caption">Projetos autorais</p><Tags>{personal.map(item => <li key={item}>{item}</li>)}</Tags>
            </Panel>)}
          </InfoCards>
        </Section>

        <Section id="experiencia" tabIndex={-1} aria-labelledby="titulo-experiencia">
          <h2 id="titulo-experiencia">Experiência profissional</h2>
          <Panel>
            <ol className="timeline">
              <li><time dateTime="2022-03">Desde março de 2022</time><h3>Desenvolvimento de software</h3><p>Desenvolvimento Full Stack e atuação com aplicações em produção.</p></li>
              <li><time dateTime="2021-08">Desde agosto de 2021</time><h3>Atuação em tecnologia</h3></li>
            </ol>
          </Panel>
        </Section>

        <Section id="contato" tabIndex={-1} aria-labelledby="titulo-contato">
          <Panel className="contact">
            <div><h2 id="titulo-contato">Contato</h2><p>Encontre meu perfil e meus projetos no GitHub.</p></div>
            <Button href={github}><Icon name="github" size={18} /> Rômulo no GitHub <Icon name="external" size={16} /></Button>
          </Panel>
        </Section>
      </Wrap>
    </main>
    <Footer><Wrap><span>Rômulo Fernandes · Desenvolvedor Full Stack</span><a href="#inicio">Voltar ao início ↑</a></Wrap></Footer>
  </>
}

createRoot(document.getElementById('root')!).render(<App />)
