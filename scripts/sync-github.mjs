import fs from 'node:fs';
import path from 'node:path';

const USERNAME = 'aryan740';
const OUTPUT_PATH = path.resolve(process.cwd(), 'data', 'github-sync.json');
const EXCLUDED_OWNERS = new Set(['anikaag100']);
const EXCLUDED_REPOS = new Set([`${USERNAME}/${USERNAME}`]);

function isExcludedRepo(fullName) {
  if (!fullName) return true;
  const lower = fullName.toLowerCase();
  const [owner] = lower.split('/');
  return EXCLUDED_REPOS.has(fullName) || EXCLUDED_OWNERS.has(owner);
}

function summarizeEvent(event) {
  const repoName = event?.repo?.name || '';
  const shortRepo = repoName.replace(`${USERNAME}/`, '');
  const repoUrl = `https://github.com/${repoName}`;
  const date = event.created_at;

  switch (event.type) {
    case 'PushEvent': {
      const count = event.payload?.size || event.payload?.commits?.length || 1;
      const headMsg = event.payload?.commits?.[0]?.message?.split('\n')[0]?.trim();
      const label = count === 1 ? '1 commit' : `${count} commits`;
      return {
        repo: repoName,
        shortRepo,
        url: repoUrl,
        date,
        summary: headMsg ? `Pushed ${label} (${headMsg})` : `Pushed ${label}`
      };
    }
    case 'CreateEvent': {
      const refType = event.payload?.ref_type || 'branch';
      return {
        repo: repoName,
        shortRepo,
        url: repoUrl,
        date,
        summary: `Created ${refType}`
      };
    }
    case 'PullRequestEvent': {
      const action = event.payload?.action || 'updated';
      return {
        repo: repoName,
        shortRepo,
        url: repoUrl,
        date,
        summary: `${action.charAt(0).toUpperCase() + action.slice(1)} pull request`
      };
    }
    case 'WatchEvent':
      return {
        repo: repoName,
        shortRepo,
        url: repoUrl,
        date,
        summary: 'Starred repository'
      };
    case 'ForkEvent':
      return {
        repo: repoName,
        shortRepo,
        url: repoUrl,
        date,
        summary: 'Forked repository'
      };
    default:
      return null;
  }
}

function extractSummaryFromReadme(markdown) {
  if (!markdown) return { description: '', homepage: '' };
  const liveMatch = markdown.match(/https:\/\/aryan740\.github\.io\/[A-Za-z0-9_.-]+\/?/);
  const lines = markdown
    .split(/\r?\n/)
    .map(l => l.trim())
    .filter(l =>
      l &&
      !l.startsWith('#') &&
      !l.startsWith('<') &&
      !l.startsWith('!') &&
      !l.startsWith('[!') &&
      !l.startsWith('---') &&
      !l.startsWith('```') &&
      !l.startsWith('**Live') &&
      !l.startsWith('Live ') &&
      l.length > 30
    );

  const firstParagraph = (lines[0] || '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`]/g, '')
    .trim();

  return {
    description: firstParagraph.slice(0, 180),
    homepage: liveMatch ? liveMatch[0] : ''
  };
}

async function fetchJson(url, headers) {
  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`${url} -> HTTP ${res.status}`);
  }
  return res.json();
}

async function fetchReadmeMeta(fullName, branch, headers) {
  try {
    const res = await fetch(`https://raw.githubusercontent.com/${fullName}/${branch || 'main'}/README.md`, {
      headers: { 'User-Agent': headers['User-Agent'] }
    });
    if (!res.ok) return { description: '', homepage: '' };
    const text = await res.text();
    return extractSummaryFromReadme(text);
  } catch {
    return { description: '', homepage: '' };
  }
}

async function main() {
  const headers = {
    'User-Agent': 'aryan740-portfolio-sync',
    Accept: 'application/vnd.github+json'
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const [user, reposRaw, eventsRaw] = await Promise.all([
    fetchJson(`https://api.github.com/users/${USERNAME}`, headers),
    fetchJson(`https://api.github.com/users/${USERNAME}/repos?sort=pushed&per_page=30`, headers),
    fetchJson(`https://api.github.com/users/${USERNAME}/events/public?per_page=30`, headers)
  ]);

  const filteredRepos = (Array.isArray(reposRaw) ? reposRaw : []).filter(r => !r.fork && !r.archived);

  const repos = await Promise.all(filteredRepos.map(async (r, index) => {
    let description = r.description || '';
    let homepage = r.homepage || '';

    if (index < 6 && r.name !== USERNAME && r.name !== 'Portfolio' && (!description || !homepage)) {
      const readmeMeta = await fetchReadmeMeta(r.full_name, r.default_branch, headers);
      if (!description) description = readmeMeta.description;
      if (!homepage) homepage = readmeMeta.homepage;
    }

    return {
      name: r.name,
      fullName: r.full_name,
      description,
      language: r.language || '',
      stars: r.stargazers_count || 0,
      forks: r.forks_count || 0,
      homepage,
      topics: Array.isArray(r.topics) ? r.topics : [],
      pushedAt: r.pushed_at,
      updatedAt: r.updated_at,
      url: r.html_url
    };
  }));

  const activity = [];
  const seenActivity = new Set();

  for (const event of Array.isArray(eventsRaw) ? eventsRaw : []) {
    if (!event?.repo?.name || isExcludedRepo(event.repo.name)) continue;
    const item = summarizeEvent(event);
    if (!item) continue;
    const dedupeKey = `${item.repo}:${item.date?.slice(0, 10)}:${item.summary}`;
    if (seenActivity.has(dedupeKey)) continue;
    seenActivity.add(dedupeKey);
    activity.push(item);
    if (activity.length >= 6) break;
  }

  if (activity.length < 6) {
    for (const repo of repos) {
      if (repo.name === USERNAME || seenActivity.has(repo.fullName)) continue;
      if (activity.some(a => a.repo === repo.fullName)) continue;
      activity.push({
        repo: repo.fullName,
        shortRepo: repo.name,
        url: repo.url,
        date: repo.pushedAt,
        summary: repo.language ? `Updated ${repo.language} project` : 'Updated repository'
      });
      if (activity.length >= 6) break;
    }
  }

  const payload = {
    syncedAt: new Date().toISOString(),
    user: {
      login: user.login,
      name: user.name || USERNAME,
      bio: user.bio || null,
      location: user.location || null,
      blog: user.blog || '',
      publicRepos: user.public_repos || repos.length,
      followers: user.followers || 0
    },
    repos,
    activity
  };

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  console.log(`Synced ${repos.length} repositories and ${activity.length} activity entries.`);
}

main().catch(err => {
  console.error('GitHub sync failed:', err.message);
  process.exitCode = 1;
});
