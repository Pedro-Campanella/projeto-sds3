import { NavLink, Route, Routes } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'

import './App.css'

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3333'

function MenuLink({ to, children }) {
  return (
    <NavLink className={({ isActive }) => (isActive ? 'active' : '')} to={to}>
      {children}
    </NavLink>
  )
}

function usePortfolioData() {
  const [state, setState] = useState({
    loading: true,
    error: '',
    profile: null,
    projects: [],
    integrations: []
  })

  useEffect(() => {
    let ignore = false

    async function loadData() {
      setState((currentState) => ({ ...currentState, loading: true, error: '' }))

      try {
        const [profileResponse, projectsResponse, integrationsResponse] = await Promise.all([
          fetch(`${apiBaseUrl}/api/profile`),
          fetch(`${apiBaseUrl}/api/projects`),
          fetch(`${apiBaseUrl}/api/integrations`)
        ])

        if (!profileResponse.ok || !projectsResponse.ok || !integrationsResponse.ok) {
          throw new Error('Falha ao carregar os dados do portfolio')
        }

        const [profile, projects, integrations] = await Promise.all([
          profileResponse.json(),
          projectsResponse.json(),
          integrationsResponse.json()
        ])

        if (!ignore) {
          setState({
            loading: false,
            error: '',
            profile,
            projects,
            integrations
          })
        }
      } catch {
        if (!ignore) {
          setState({
            loading: false,
            error: 'Nao foi possivel carregar os dados. Verifique se o backend esta rodando.',
            profile: null,
            projects: [],
            integrations: []
          })
        }
      }
    }

    loadData()

    return () => {
      ignore = true
    }
  }, [])

  return state
}

function Layout({ children }) {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Portfolio Full Stack</p>
          <strong className="brand">Seu Nome</strong>
        </div>
        <nav>
          <MenuLink to="/">Home</MenuLink>
          <MenuLink to="/projetos">Projetos</MenuLink>
          <MenuLink to="/sobre">Sobre</MenuLink>
          <MenuLink to="/contato">Contato</MenuLink>
        </nav>
      </header>
      <main>{children}</main>
      <footer>
        <p>Construido com React + Node.js + Integracao GitHub API.</p>
      </footer>
    </div>
  )
}

function HomePage({ profile, projects }) {
  return (
    <section className="page">
      <h1>{profile?.role || 'Desenvolvedor Full Stack'}</h1>
      <p className="lead">{profile?.bio}</p>

      <div className="cards stats-grid">
        {(profile?.stats || []).map((item) => (
          <article key={item.label} className="card">
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </article>
        ))}
      </div>

      <div className="cards">
        <article className="card highlight-card">
          <h2>Projetos em destaque</h2>
          <p>Mostrando os projetos com maior impacto para entrevistas.</p>
          <ul>
            {projects.slice(0, 3).map((project) => (
              <li key={project.id}>
                <strong>{project.name}</strong> - {project.stack.join(', ')}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  )
}

function ProjectsPage({ projects, repositories }) {
  return (
    <section className="page">
      <h1>Projetos</h1>
      <p className="lead">Combine projetos autorais com contribuicoes e repositorios ativos.</p>

      <div className="cards projects-grid">
        {projects.map((project) => (
          <article key={project.id} className="card">
            <p className="tag">{project.status}</p>
            <h2>{project.name}</h2>
            <p>{project.description}</p>
            <p className="stack">{project.stack.join(' | ')}</p>
            <div className="links">
              <a href={project.repoUrl} target="_blank" rel="noreferrer">
                Repositorio
              </a>
              <a href={project.demoUrl} target="_blank" rel="noreferrer">
                Demo
              </a>
            </div>
          </article>
        ))}
      </div>

      <h2>Repositorios publicos do GitHub</h2>
      <div className="cards projects-grid">
        {repositories.length === 0 ? (
          <p className="card">Nenhum repositorio retornado no momento.</p>
        ) : (
          repositories.map((repository) => (
            <article key={repository.id} className="card">
              <h3>{repository.name}</h3>
              <p>{repository.description || 'Sem descricao.'}</p>
              <p className="stack">
                {repository.language || 'Sem linguagem principal'} | stars: {repository.stargazersCount}
              </p>
              <a href={repository.htmlUrl} target="_blank" rel="noreferrer">
                Ver no GitHub
              </a>
            </article>
          ))
        )}
      </div>
    </section>
  )
}

function AboutPage({ profile, integrations }) {
  const integrationSummary = useMemo(
    () => integrations.map((integration) => integration.name).join(', '),
    [integrations]
  )

  return (
    <section className="page">
      <h1>Sobre</h1>
      <div className="cards">
        <article className="card">
          <h2>{profile?.name}</h2>
          <p>
            {profile?.location} | {profile?.email}
          </p>
          <p>
            Perfil GitHub:{' '}
            {profile?.github?.htmlUrl ? (
              <a href={profile.github.htmlUrl} target="_blank" rel="noreferrer">
                {profile.github.htmlUrl}
              </a>
            ) : (
              'indisponivel no momento'
            )}
          </p>
        </article>

        <article className="card">
          <h2>Integracoes tecnicas</h2>
          <p>{integrationSummary || 'Nenhuma integracao carregada.'}</p>
          <ul>
            {integrations.map((integration) => (
              <li key={integration.id}>
                <strong>{integration.name}</strong>: {integration.description}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  )
}

function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState({ loading: false, message: '', error: '' })

  async function handleSubmit(event) {
    event.preventDefault()
    setStatus({ loading: true, message: '', error: '' })

    try {
      const response = await fetch(`${apiBaseUrl}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Falha ao enviar contato.')
      }

      setStatus({
        loading: false,
        message: result.message,
        error: ''
      })
      setFormData({ name: '', email: '', message: '' })
    } catch (error) {
      setStatus({
        loading: false,
        message: '',
        error: error.message
      })
    }
  }

  return (
    <section className="page">
      <h1>Contato</h1>
      <p className="lead">Use este formulario para simular uma integracao com CRM/email.</p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label>
          Nome
          <input
            type="text"
            value={formData.name}
            onChange={(event) => setFormData({ ...formData, name: event.target.value })}
            required
          />
        </label>

        <label>
          Email
          <input
            type="email"
            value={formData.email}
            onChange={(event) => setFormData({ ...formData, email: event.target.value })}
            required
          />
        </label>

        <label>
          Mensagem
          <textarea
            rows={4}
            value={formData.message}
            onChange={(event) => setFormData({ ...formData, message: event.target.value })}
            required
          />
        </label>

        <button type="submit" disabled={status.loading}>
          {status.loading ? 'Enviando...' : 'Enviar mensagem'}
        </button>
      </form>

      {status.message && <p className="success">{status.message}</p>}
      {status.error && <p className="error">{status.error}</p>}
    </section>
  )
}

function App() {
  const { loading, error, profile, projects, integrations } = usePortfolioData()

  if (loading) {
    return (
      <Layout>
        <section className="page">
          <p>Carregando portfolio...</p>
        </section>
      </Layout>
    )
  }

  if (error) {
    return (
      <Layout>
        <section className="page">
          <p className="error">{error}</p>
        </section>
      </Layout>
    )
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage profile={profile} projects={projects} />} />
        <Route
          path="/projetos"
          element={<ProjectsPage projects={projects} repositories={profile?.highlightedRepositories || []} />}
        />
        <Route path="/sobre" element={<AboutPage profile={profile} integrations={integrations} />} />
        <Route path="/contato" element={<ContactPage />} />
        <Route
          path="*"
          element={
            <section className="page">
              <h1>Pagina nao encontrada</h1>
              <p className="lead">Use o menu superior para navegar pelo portfolio.</p>
            </section>
          }
        />
      </Routes>
    </Layout>
  )
}

export default App
