import { createRoot } from 'react-dom/client'
import { projects, type Project } from './projects.js'
import { About, Action, Card, Cards, Description, Feature, Foot, Global, Hero, Intro, Lead,
  Links, Mark, Role, Section, Skip, Status, Tags, Top, Wrap } from './styles.js'

const github = 'https://github.com/Romulobass08'

function ProjectDescription({ project }: { project: Project }) {
  return <Description>
    <Status>{project.status}</Status>
    <h3>{project.name}</h3>
    <p>{project.summary}</p>
    <ul>{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
    <Tags aria-label={'Tecnologias de ' + project.name}>{project.stack.map(item => <li key={item}>{item}</li>)}</Tags>
    {(project.demo || project.repository) && <Links>
      {project.demo && <Action href={project.demo + '/login'}>Experimentar {project.name} <span aria-hidden>↗</span></Action>}
      {project.repository && <a href={project.repository}>Código de {project.name}</a>}
    </Links>}
  </Description>
}

function App() {
  const [featured, ...others] = projects
  return <>
    <Global />
    <Skip href="#conteudo">Pular para o conteúdo</Skip>
    <Top><Wrap>
      <Mark href="#inicio">Rômulo Fernandes</Mark>
      <nav aria-label="Navegação principal"><a href="#projetos">Projetos</a><a href="#sobre">Sobre</a><a href={github}>GitHub ↗</a></nav>
    </Wrap></Top>
    <main id="conteudo">
      <Wrap>
        <Hero id="inicio">
          <Intro><Role>Desenvolvedor Full Stack</Role><h1>Rômulo Fernandes</h1></Intro>
          <Lead>
            <p>Desenvolvo aplicações web com React, Node.js e MySQL. Este portfólio reúne projetos que vão da interface à modelagem do banco, com testes e operação em nuvem.</p>
            <Action href="#projetos">Ver projetos <span aria-hidden>↓</span></Action>
          </Lead>
        </Hero>
        <Section id="projetos" aria-labelledby="titulo-projetos">
          <h2 id="titulo-projetos">Projetos selecionados</h2>
          <p>Abra uma demonstração para explorar dados fictícios em modo somente leitura, sem cadastro.</p>
          <Feature>
            <ProjectDescription project={featured} />
            {featured.screenshot && <figure><img src={featured.screenshot} width={1366} height={768}
              alt="Captura real do TaskManager com navegação de workspaces e quadro de tarefas" /></figure>}
          </Feature>
          <Cards>{others.map(project => <Card key={project.name}><ProjectDescription project={project} /></Card>)}</Cards>
        </Section>
        <About id="sobre" aria-labelledby="titulo-sobre">
          <h2 id="titulo-sobre">Sobre o meu trabalho</h2>
          <div>
            <article><h3>Experiência profissional</h3><p>Atuo com desenvolvimento Full Stack, usando React, Node.js, Express e MySQL. Nos projetos autorais, trabalho com TypeScript, autenticação, integração de APIs e validação de dados.</p></article>
            <article><h3>Desenvolvimento assistido por IA</h3><p>Uso IA para apoiar implementação, testes e documentação. As decisões técnicas e a revisão do código orientam o que entra no projeto e como ele será mantido.</p></article>
          </div>
        </About>
      </Wrap>
    </main>
    <Foot><Wrap><span>Rômulo Fernandes</span><a href={github}>Perfil e contato no GitHub ↗</a></Wrap></Foot>
  </>
}

createRoot(document.getElementById('root')!).render(<App />)
