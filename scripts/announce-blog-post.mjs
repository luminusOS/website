import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const SITE = process.env.BLOG_BASE_URL ?? 'https://luminusos.org/blog';
const POSTS = 'blog/src/content/posts/';

function newPosts() {
  const manual = process.env.POST_SLUG;
  if (manual) return [`${POSTS}${manual}.md`];
  const before = process.env.BEFORE_SHA;
  const after = process.env.AFTER_SHA;
  if (!before || /^0+$/.test(before)) return [];
  const out = execFileSync(
    'git',
    ['diff', '--name-only', '--diff-filter=A', before, after, '--', POSTS],
    { encoding: 'utf8' },
  );
  return out.split('\n').filter((file) => file.endsWith('.md'));
}

function readPost(file) {
  const text = readFileSync(file, 'utf8');
  const match = text.match(/^---\n([\s\S]*?)\n---/);
  if (!match) throw new Error(`${file} has no frontmatter`);
  const fields = {};
  for (const line of match[1].split('\n')) {
    const pair = line.match(/^(\w+):\s*(.*)$/);
    if (pair) fields[pair[1]] = pair[2].replace(/^'(.*)'$/, '$1').replace(/^"(.*)"$/, '$1');
  }
  const slug = file.slice(POSTS.length).replace(/\.md$/, '');
  return {
    slug,
    title: fields.title,
    description: fields.description,
    image: fields.image,
    url: `${SITE}/posts/${slug}/`,
  };
}

async function waitUntilLive(url) {
  for (let attempt = 0; attempt < 40; attempt += 1) {
    const response = await fetch(url, { method: 'HEAD', redirect: 'follow' }).catch(() => null);
    if (response?.ok) return;
    await new Promise((resolve) => setTimeout(resolve, 15000));
  }
  throw new Error(`${url} did not come online in time`);
}

async function postToDiscord(post) {
  const hook = process.env.DISCORD_WEBHOOK_URL;
  if (!hook) return console.log('Discord: no webhook configured, skipping');
  const embed = {
    title: post.title,
    description: post.description,
    url: post.url,
    ...(post.image ? { image: { url: new URL(post.image, post.url).href } } : {}),
  };
  const response = await fetch(hook, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ embeds: [embed], allowed_mentions: { parse: [] } }),
  });
  if (!response.ok) throw new Error(`Discord answered ${response.status}`);
  console.log(`Discord: posted ${post.slug}`);
}

async function postToReddit(post) {
  const { REDDIT_CLIENT_ID: id, REDDIT_CLIENT_SECRET: secret, REDDIT_USERNAME: user, REDDIT_PASSWORD: pass, REDDIT_SUBREDDIT: sub } = process.env;
  if (!id || !secret || !user || !pass || !sub) return console.log('Reddit: not configured, skipping');
  const agent = `luminusos-blog-announcer/1.0 by u/${user}`;
  const tokenResponse = await fetch('https://www.reddit.com/api/v1/access_token', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString('base64')}`,
      'Content-Type': 'application/x-www-form-urlencoded',
      'User-Agent': agent,
    },
    body: new URLSearchParams({ grant_type: 'password', username: user, password: pass }),
  });
  const { access_token: token } = await tokenResponse.json();
  if (!token) throw new Error('Reddit login failed');
  const response = await fetch('https://oauth.reddit.com/api/submit', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'User-Agent': agent },
    body: new URLSearchParams({ api_type: 'json', kind: 'link', sr: sub, title: post.title, url: post.url, resubmit: 'false' }),
  });
  const result = await response.json();
  const errors = result?.json?.errors ?? [];
  if (!response.ok || errors.length) throw new Error(`Reddit refused the post: ${JSON.stringify(errors)}`);
  console.log(`Reddit: posted ${post.slug}`);
}

const files = newPosts();
if (files.length === 0) console.log('No new blog posts to announce.');
for (const file of files) {
  const post = readPost(file);
  await waitUntilLive(post.url);
  const results = await Promise.allSettled([postToDiscord(post), postToReddit(post)]);
  const failed = results.filter((result) => result.status === 'rejected');
  failed.forEach((result) => console.error(result.reason.message));
  if (failed.length) process.exitCode = 1;
}
