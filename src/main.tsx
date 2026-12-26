import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Icon } from './Icon.js'
import { projects, type Project } from './projects.js'
import { Global, Wrap, Header, Brand, Badge, Button, Hero, Portrait, Section,
  Feature, ProjectMedia, Cards, Card, ProjectBody, Tags, Actions, InfoCards, Panel, Footer } from './styles.js'

const github = 'https://github.com/Romulobass08'
const navigation = [
  ['inicio', 'Início'], ['projetos', 'Projetos'], ['sobre', 'Sobre'],
  ['tecnologias', 'Tecnologias'], ['experiencia', 'Experiência'], ['contato', 'Contato'],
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
        <img src="/rf.svg" width={36} height={36} alt="" />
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
      <h3>{project.name}</h3>
    </div>
    <p>{project.summary}</p>
    {featured && <p className="approach">{project.approach}</p>}
    <ul className="details">
      {project.details.map(detail => <li key={detail}><Icon name="check" size={15} />{detail}</li>)}
    </ul>
    <Tags aria-label={'Tecnologias de ' + project.name}>{project.stack.map(item => <li key={item}>{item}</li>)}</Tags>
    {!project.demo && <p className="caption">Validado localmente · sem demonstração pública homologada</p>}
    <Actions>
      {project.demo && <Button href={project.demo + '/login'} aria-label={'Acessar demonstração de ' + project.name}>
        {'Demo pública'} <Icon name="external" size={16} />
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
            <p className="role">Desenvolvedor Full Stack</p>
            <h1>Rômulo <em>Fernandes</em></h1>
            <p className="lead">Desenvolvo e mantenho aplicações web, da interface responsiva às APIs e ao banco de dados. Nos projetos autorais, exploro segurança, integridade dos dados e testes automatizados.</p>
            <Tags aria-label="Tecnologias principais">
              {['React', 'TypeScript', 'Node.js', 'Express', 'MySQL'].map(item => <li key={item}>{item}</li>)}
            </Tags>
            <Actions>
              <Button href="#projetos">Ver projetos <Icon name="arrow" size={18} /></Button>
              <Button className="secondary" href={github}><Icon name="github" size={17} /> GitHub</Button>
            </Actions>
          </div>
          <Portrait><img src="/romulo-fernandes.jpg" alt="Foto de Rômulo Fernandes" width={150} height={150} /></Portrait>
        </Hero>

        <Section id="projetos" tabIndex={-1} aria-labelledby="titulo-projetos">
          <h2 id="titulo-projetos">Projeto em destaque</h2>
          <Feature>
            <ProjectMedia>
              <img src={featured.screenshot} width={featured.width} height={featured.height} decoding="async"
                alt={featured.imageDescription} />
              <figcaption>Dashboard do FinTrack com dados fictícios</figcaption>
            </ProjectMedia>
            <ProjectDescription project={featured} featured />
          </Feature>

          <h2 className="next-heading">Outros projetos</h2>
          <Cards>
            {others.map(project => <Card key={project.name}>
              <ProjectMedia>
                <img src={project.screenshot} width={project.width} height={project.height} loading="lazy" decoding="async"
                  alt={project.imageDescription} />
              </ProjectMedia>
              <ProjectDescription project={project} />
            </Card>)}
          </Cards>
        </Section>

        <Section id="sobre" tabIndex={-1} aria-labelledby="titulo-sobre">
          <h2 id="titulo-sobre">Sobre mim</h2>
          <Panel>
            <p>Atuo em tecnologia desde agosto de 2021 e em desenvolvimento de software desde março de 2022. Minha experiência inclui desenvolvimento e manutenção de sistemas em produção, com interfaces React, APIs REST em Node.js e Express e persistência em MySQL.</p>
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
