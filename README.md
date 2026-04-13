# Portfolio Full Stack para Recrutadores

Projeto transformado para ter mais impacto visual e tecnico em processos seletivos:

- **Frontend React (Vite)** com multiplas telas:
  - Home
  - Projetos
  - Sobre
  - Contato
- **Backend Node.js + Express** com API dedicada de portfolio
- **Integracao real com GitHub API** para puxar perfil e repositorios publicos
- Estrutura pronta para evoluir com autenticacao, banco de dados e deploy

## Arquitetura

```text
/frontend  -> aplicacao React (UI, navegacao, consumo de API)
/backend   -> API Express (dados de portfolio + integracoes)
```

## Endpoints do backend

- `GET /api/health`
- `GET /api/profile`
- `GET /api/projects`
- `GET /api/integrations`
- `POST /api/contact`

## Como rodar localmente

### 1) Instalar dependencias

```bash
npm run setup
```

### 2) Configurar ambiente do backend

```bash
cp backend/.env.example backend/.env
```

Edite os valores se quiser personalizar:

- `PORT` (porta da API)
- `FRONTEND_ORIGIN` (origem permitida no CORS)
- `GITHUB_USERNAME` (usuario para exibir repositorios)

### 3) Iniciar backend e frontend

Terminal 1:

```bash
npm run dev:backend
```

Terminal 2:

```bash
npm run dev:frontend
```

Frontend: `http://localhost:5173`  
Backend: `http://localhost:3333`

## Scripts uteis

Na raiz:

- `npm run setup`
- `npm run dev:frontend`
- `npm run dev:backend`
- `npm run build:frontend`

No frontend:

- `npm run dev`
- `npm run build`
- `npm run lint`

No backend:

- `npm run dev`
- `npm run start`

## Como deixar ainda mais forte para recrutadores

1. Trocar os placeholders:
   - nome
   - bio
   - email
   - links de projetos
2. Subir deploy (Vercel/Netlify para frontend, Render/Railway/Fly para backend)
3. Adicionar capturas de tela e GIF do produto no README
4. Incluir testes automatizados (frontend e backend)
5. Adicionar pipeline CI no GitHub Actions
