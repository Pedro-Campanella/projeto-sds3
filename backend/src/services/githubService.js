import axios from 'axios';

const githubApi = axios.create({
  baseURL: 'https://api.github.com',
  headers: {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'portfolio-showcase-app'
  },
  timeout: 8000
});

function mapRepo(repo) {
  return {
    id: repo.id,
    name: repo.name,
    fullName: repo.full_name,
    description: repo.description,
    htmlUrl: repo.html_url,
    homepage: repo.homepage,
    stargazersCount: repo.stargazers_count,
    forksCount: repo.forks_count,
    language: repo.language,
    updatedAt: repo.updated_at,
    topics: repo.topics || []
  };
}

async function fetchGithubProfile(username) {
  const response = await githubApi.get(`/users/${username}`);

  return {
    login: response.data.login,
    name: response.data.name,
    avatarUrl: response.data.avatar_url,
    bio: response.data.bio,
    blog: response.data.blog,
    company: response.data.company,
    location: response.data.location,
    followers: response.data.followers,
    publicRepos: response.data.public_repos,
    htmlUrl: response.data.html_url
  };
}

async function fetchGithubRepositories(username) {
  const response = await githubApi.get(`/users/${username}/repos`, {
    params: {
      sort: 'updated',
      per_page: 100
    }
  });

  return response.data
    .filter((repo) => !repo.fork)
    .sort((repoA, repoB) => {
      const scoreA = repoA.stargazers_count * 4 + repoA.forks_count * 2 + repoA.watchers_count;
      const scoreB = repoB.stargazers_count * 4 + repoB.forks_count * 2 + repoB.watchers_count;
      return scoreB - scoreA;
    })
    .slice(0, 6)
    .map(mapRepo);
}

export { fetchGithubProfile, fetchGithubRepositories };
