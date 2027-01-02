import { execFileSync } from 'node:child_process';
import { createHmac, randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const SITE = process.env.BLOG_BASE_URL ?? 'https://blog.luminusos.org';
const POSTS = 'blog/src/content/posts/';
const X_API_URL = 'https://api.x.com/2/tweets';

const encodeOAuth = (value) =>
  encodeURIComponent(value).replace(/[!'()*]/g, (char) => `%${char.charCodeAt(0).toString(16).toUpperCase()}`);

const codePointLength = (text) => [...text].length;

function xLength(text) {
  let length = 0;
  for (const char of text) {
    const code = char.codePointAt(0);
    const light = code <= 4351
      || (code >= 8192 && code <= 8205)
      || (code >= 8208 && code <= 8223)
      || (code >= 8242 && code <= 8247);
    length += light ? 1 : 2;
  }
  return length;
}

function fit(text, max, measure) {
  if (max <= 0) return '';
  if (measure(text) <= max) return text;
  const chars = [...text];
  while (chars.length > 0 && measure(`${chars.join('')}…`) > max) chars.pop();
  return `${chars.join('').trimEnd()}…`;
}

export function composeStatus(post, limit, measure = codePointLength) {
  const tail = `\n\n${post.url}`;
  const title = fit(post.title, limit - measure(tail), measure);
  const head = `${title}\n\n`;
  const room = limit - measure(head) - measure(tail);
  const body = room > 0 ? fit(post.description, room, measure) : '';
  return body ? `${head}${body}${tail}` : `${title}${tail}`;
}

export function signOAuth1(method, url, parameters, consumerSecret, tokenSecret) {
  const params = Object.keys(parameters)
    .map((key) => [encodeOAuth(key), encodeOAuth(parameters[key])])
    .sort(([leftKey, leftValue], [rightKey, rightValue]) => {
      if (leftKey !== rightKey) return leftKey < rightKey ? -1 : 1;
      return leftValue < rightValue ? -1 : leftValue > rightValue ? 1 : 0;
    })
    .map(([key, value]) => `${key}=${value}`)
    .join('&');
  const base = `${method.toUpperCase()}&${encodeOAuth(url)}&${encodeOAuth(params)}`;
  const key = `${encodeOAuth(consumerSecret)}&${encodeOAuth(tokenSecret)}`;
  return createHmac('sha1', key).update(base).digest('base64');
}

async function errorFrom(service, response) {
  const detail = await response.text().catch(() => '');
  return new Error(`${service} answered ${response.status}${detail ? `: ${detail.slice(0, 300)}` : ''}`);
}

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

export async function postToX(post) {
  const { X_API_KEY: key, X_API_SECRET: secret, X_ACCESS_TOKEN: token, X_ACCESS_TOKEN_SECRET: tokenSecret } = process.env;
  if (!key || !secret || !token || !tokenSecret) return console.log('X: not configured, skipping');
  const oauth = {
    oauth_consumer_key: key,
    oauth_nonce: randomBytes(16).toString('hex'),
    oauth_signature_method: 'HMAC-SHA1',
    oauth_timestamp: String(Math.floor(Date.now() / 1000)),
    oauth_token: token,
    oauth_version: '1.0',
  };
  oauth.oauth_signature = signOAuth1('POST', X_API_URL, oauth, secret, tokenSecret);
  const authorization = `OAuth ${Object.keys(oauth).sort().map((name) => `${encodeOAuth(name)}="${encodeOAuth(oauth[name])}"`).join(', ')}`;
  const response = await fetch(X_API_URL, {
    method: 'POST',
    headers: { Authorization: authorization, 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: composeStatus(post, 280, xLength) }),
  });
  if (!response.ok) throw await errorFrom('X', response);
  console.log(`X: posted ${post.slug}`);
}

export async function postToMastodon(post) {
  const instance = process.env.MASTODON_INSTANCE_URL;
  const token = process.env.MASTODON_ACCESS_TOKEN;
  if (!instance || !token) return console.log('Mastodon: not configured, skipping');
  const response = await fetch(`${instance.replace(/\/+$/, '')}/api/v1/statuses`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ status: composeStatus(post, 500) }),
  });
  if (!response.ok) throw await errorFrom('Mastodon', response);
  console.log(`Mastodon: posted ${post.slug}`);
}

async function main() {
  const files = newPosts();
  if (files.length === 0) console.log('No new blog posts to announce.');
  for (const file of files) {
    const post = readPost(file);
    await waitUntilLive(post.url);
    const results = await Promise.allSettled([
      postToDiscord(post),
      postToReddit(post),
      postToX(post),
      postToMastodon(post),
    ]);
    const failed = results.filter((result) => result.status === 'rejected');
    failed.forEach((result) => console.error(result.reason.message));
    if (failed.length) process.exitCode = 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
