import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';

import { integrations, portfolioProfile, portfolioProjects, portfolioStats } from './data/portfolio.js';
import { fetchGithubProfile, fetchGithubRepositories } from './services/githubService.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 3333;
const frontendOrigin = process.env.FRONTEND_ORIGIN || 'http://localhost:5173';
const githubUsername = process.env.GITHUB_USERNAME || 'octocat';

app.use(
  cors({
    origin: frontendOrigin
  })
);
app.use(express.json());

app.get('/api/health', (_request, response) => {
  response.json({
    ok: true,
    service: 'portfolio-api',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/profile', async (_request, response) => {
  const [profileResult, repositoriesResult] = await Promise.allSettled([
    fetchGithubProfile(githubUsername),
    fetchGithubRepositories(githubUsername)
  ]);

  response.json({
    ...portfolioProfile,
    stats: portfolioStats,
    github:
      profileResult.status === 'fulfilled'
        ? profileResult.value
        : {
            message: 'Nao foi possivel carregar o perfil GitHub no momento.'
          },
    highlightedRepositories: repositoriesResult.status === 'fulfilled' ? repositoriesResult.value : [],
    integrationStatus: {
      githubProfile: profileResult.status,
      githubRepositories: repositoriesResult.status
    }
  });
});

app.get('/api/projects', (_request, response) => {
  response.json(portfolioProjects);
});

app.get('/api/integrations', (_request, response) => {
  response.json(integrations);
});

app.post('/api/contact', (request, response) => {
  const { name, email, message } = request.body;

  if (!name || !email || !message) {
    response.status(400).json({
      message: 'Nome, email e mensagem sao obrigatorios.'
    });
    return;
  }

  response.status(201).json({
    message: 'Mensagem recebida com sucesso! Em uma versao real, isso iria para um CRM ou servico de email.',
    contactPreview: {
      name,
      email,
      message
    }
  });
});

app.listen(port, () => {
  console.log(`Portfolio API running on http://localhost:${port}`);
});
