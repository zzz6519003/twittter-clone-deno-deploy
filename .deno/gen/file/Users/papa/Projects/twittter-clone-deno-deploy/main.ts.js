const appTitle = 'ChainBird';
const appDescription = '匿名发帖，像 Twitter 一样滚动信息流，但把每条回复都真正串成可追溯的链。';
const metricOrder = [
  'replies',
  'likes',
  'reposts',
  'bookmarks'
];
const engagementOrder = [
  'like',
  'repost',
  'bookmark'
];
const css = `
:root {
  color-scheme: light;
  --bg: #ffffff;
  --panel: #ffffff;
  --panel-muted: #f7f9f9;
  --line: #eff3f4;
  --text: #0f1419;
  --muted: #536471;
  --blue: #1d9bf0;
  --blue-soft: rgba(29, 155, 240, 0.12);
  --green: #00ba7c;
  --green-soft: rgba(0, 186, 124, 0.12);
  --pink: #f91880;
  --pink-soft: rgba(249, 24, 128, 0.12);
  --yellow: #ffd400;
  --shadow: 0 8px 24px rgba(15, 20, 25, 0.08);
  --radius: 16px;
  --max: 1265px;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font:
    400 15px/1.45 -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica,
    Arial, sans-serif;
}

a {
  color: inherit;
  text-decoration: none;
}

button,
input,
textarea {
  font: inherit;
}

button {
  cursor: pointer;
}

.page-shell {
  width: min(calc(100vw - 24px), var(--max));
  margin: 0 auto;
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr) 350px;
  gap: 24px;
}

.left-rail,
.right-rail {
  padding: 12px 0 32px;
}

.rail-sticky {
  position: sticky;
  top: 0;
  display: grid;
  gap: 16px;
}

.center-column {
  min-height: 100vh;
  border-left: 1px solid var(--line);
  border-right: 1px solid var(--line);
  background: var(--panel);
}

.brand {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  border-radius: 999px;
  font-size: 1.15rem;
  font-weight: 800;
  color: white;
  background: linear-gradient(135deg, #1d9bf0, #1a8cd8);
}

.nav-list {
  display: grid;
  gap: 4px;
}

.nav-link {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  width: fit-content;
  max-width: 100%;
  padding: 12px 18px;
  border-radius: 999px;
  font-size: 1.35rem;
  font-weight: 500;
}

.nav-link:hover {
  background: var(--panel-muted);
}

.nav-link.active {
  font-weight: 700;
}

.nav-icon {
  width: 28px;
  text-align: center;
}

.compose-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: min(100%, 228px);
  padding: 15px 24px;
  border: 0;
  border-radius: 999px;
  background: var(--blue);
  color: white;
  font-weight: 700;
  box-shadow: var(--shadow);
}

.identity-card,
.side-card {
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--panel);
  overflow: hidden;
}

.identity-card {
  display: grid;
  gap: 10px;
  padding: 16px;
}

.tiny-label {
  color: var(--muted);
  font-size: 0.88rem;
}

.side-card h3,
.header-title h1,
.header-title h2 {
  margin: 0;
}

.side-card-header {
  padding: 16px 16px 10px;
}

.side-card-body {
  display: grid;
}

.side-row {
  display: grid;
  gap: 4px;
  padding: 14px 16px;
  border-top: 1px solid var(--line);
}

.side-row:first-child {
  border-top: 0;
}

.side-row:hover {
  background: rgba(15, 20, 25, 0.03);
}

.header-bar {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 18px;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--line);
}

.header-title {
  display: grid;
  gap: 2px;
}

.tabs {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border-bottom: 1px solid var(--line);
}

.tab {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 54px;
  font-weight: 500;
  color: var(--muted);
}

.tab:hover {
  background: rgba(15, 20, 25, 0.03);
}

.tab.active {
  color: var(--text);
  font-weight: 700;
}

.tab.active::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: 0;
  width: 58px;
  height: 4px;
  border-radius: 999px;
  transform: translateX(-50%);
  background: var(--blue);
}

.composer {
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr);
  gap: 14px;
  padding: 16px 18px;
  border-bottom: 1px solid var(--line);
}

.avatar {
  width: 48px;
  height: 48px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #e7f5ff, #d5ecff);
  color: #0f6cbf;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.composer-body {
  display: grid;
  gap: 12px;
}

.composer-head {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.name-input {
  flex: 1 1 180px;
  border: 0;
  padding: 0;
  background: transparent;
  font-size: 1rem;
  font-weight: 600;
  color: var(--text);
}

.name-input::placeholder {
  color: var(--muted);
}

.composer textarea {
  width: 100%;
  min-height: 110px;
  resize: vertical;
  border: 0;
  outline: none;
  padding: 0;
  background: transparent;
  font-size: 1.25rem;
  line-height: 1.45;
  color: var(--text);
}

.composer-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 12px;
  border-top: 1px solid var(--line);
}

.composer-tools {
  display: flex;
  gap: 8px;
  color: var(--blue);
}

.tool-dot {
  width: 34px;
  height: 34px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--blue-soft);
}

.composer-meta {
  display: flex;
  align-items: center;
  gap: 14px;
}

.counter {
  color: var(--muted);
  font-size: 0.9rem;
}

.counter.over {
  color: #d93025;
}

.primary-button {
  border: 0;
  border-radius: 999px;
  padding: 10px 18px;
  background: var(--blue);
  color: white;
  font-weight: 700;
}

.feed {
  display: grid;
}

.tweet {
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr);
  gap: 12px;
  padding: 16px 18px;
  border-bottom: 1px solid var(--line);
}

.tweet:hover {
  background: rgba(15, 20, 25, 0.02);
}

.tweet-body {
  display: grid;
  gap: 8px;
}

.tweet-head {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
  min-width: 0;
}

.tweet-head strong,
.profile-link {
  font-weight: 700;
}

.tweet-meta,
.tweet-hint,
.subtle {
  color: var(--muted);
}

.tweet-text {
  font-size: 1.05rem;
  line-height: 1.55;
  white-space: normal;
  word-break: break-word;
}

.tweet-text a {
  color: var(--blue);
}

.reply-context {
  color: var(--muted);
  font-size: 0.92rem;
}

.reply-context a {
  color: var(--blue);
}

.tweet-card-line {
  margin-left: 23px;
  border-left: 2px solid var(--line);
}

.tweet-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  max-width: 520px;
  margin-top: 4px;
}

.action-form {
  margin: 0;
}

.action-btn,
.reply-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: 0;
  background: transparent;
  color: var(--muted);
  padding: 8px 10px;
  border-radius: 999px;
}

.reply-link:hover,
.action-btn:hover {
  background: rgba(29, 155, 240, 0.08);
  color: var(--blue);
}

.action-btn.active-like {
  color: var(--pink);
}

.action-btn.active-like:hover {
  background: var(--pink-soft);
}

.action-btn.active-repost {
  color: var(--green);
}

.action-btn.active-repost:hover {
  background: var(--green-soft);
}

.action-btn.active-bookmark {
  color: var(--blue);
}

.metric {
  min-width: 20px;
  text-align: left;
}

.chip-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 11px;
  border-radius: 999px;
  background: var(--panel-muted);
  color: var(--muted);
  font-size: 0.9rem;
}

.thread-section {
  display: grid;
}

.thread-column {
  padding-left: 24px;
  border-left: 2px solid var(--line);
  margin-left: 24px;
}

.empty-state {
  padding: 30px 18px 46px;
  color: var(--muted);
}

.search-form {
  position: sticky;
  top: 12px;
  z-index: 4;
}

.search-shell {
  display: flex;
  align-items: center;
  gap: 10px;
  border-radius: 999px;
  background: var(--panel-muted);
  border: 1px solid transparent;
  padding: 12px 16px;
}

.search-shell:focus-within {
  border-color: var(--blue);
  background: var(--panel);
}

.search-shell input {
  width: 100%;
  border: 0;
  background: transparent;
  outline: none;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  padding: 16px 18px;
  border-bottom: 1px solid var(--line);
}

.stat-box {
  padding: 14px;
  border-radius: 14px;
  background: var(--panel-muted);
}

.stat-box strong {
  display: block;
  font-size: 1.25rem;
}

.profile-hero {
  padding: 20px 18px 12px;
  border-bottom: 1px solid var(--line);
}

.profile-hero h1 {
  margin: 0;
  font-size: 1.35rem;
}

.profile-hero p {
  margin: 8px 0 0;
  color: var(--muted);
}

.show-more {
  padding: 14px 16px;
  color: var(--blue);
  font-weight: 500;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--blue);
}

.footer-note {
  padding: 18px 16px 0;
  color: var(--muted);
  font-size: 0.88rem;
}

@media (max-width: 1260px) {
  .page-shell {
    grid-template-columns: 88px minmax(0, 1fr) 320px;
  }

  .nav-link {
    padding: 12px;
  }

  .nav-label,
  .identity-card .tiny-label,
  .identity-card .subtle,
  .compose-button .compose-label {
    display: none;
  }

  .compose-button {
    width: 56px;
    height: 56px;
    padding: 0;
  }
}

@media (max-width: 1024px) {
  .page-shell {
    grid-template-columns: 88px minmax(0, 1fr);
  }

  .right-rail {
    display: none;
  }
}

@media (max-width: 720px) {
  .page-shell {
    width: 100%;
    grid-template-columns: 1fr;
    gap: 0;
  }

  .left-rail {
    display: none;
  }

  .center-column {
    border-left: 0;
    border-right: 0;
  }

  .composer,
  .tweet {
    grid-template-columns: 44px minmax(0, 1fr);
    padding-left: 14px;
    padding-right: 14px;
  }

  .tabs {
    position: sticky;
    top: 61px;
    z-index: 9;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(12px);
  }

  .thread-column {
    margin-left: 12px;
    padding-left: 14px;
  }
}
`;
function escapeHtml(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}
function authorToSlug(author) {
  return author.trim().toLowerCase().replaceAll(/\s+/g, '-').slice(0, 40) || 'anonymous';
}
function normalizeTweet(raw) {
  if (!raw) return null;
  return {
    ...raw,
    author: raw.author || '匿名飞友',
    authorSlug: raw.authorSlug || authorToSlug(raw.author || '匿名飞友')
  };
}
function pageTemplate(title, body) {
  return new Response(`<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="description" content="${escapeHtml(appDescription)}" />
    <meta name="theme-color" content="#ffffff" />
    <title>${escapeHtml(title)}</title>
    <style>${css}</style>
  </head>
  <body>
    ${body}
    <script>
      document.querySelectorAll('[data-composer]').forEach((composer) => {
        const textarea = composer.querySelector('textarea');
        const counter = composer.querySelector('[data-counter]');
        if (!textarea || !counter) return;
        const update = () => {
          const remain = 280 - textarea.value.length;
          counter.textContent = remain + ' 字剩余';
          counter.classList.toggle('over', remain < 0);
        };
        textarea.addEventListener('input', update);
        update();
      });
    </script>
  </body>
</html>`, {
    headers: {
      'content-type': 'text/html; charset=utf-8'
    }
  });
}
function redirect(location, cookies = []) {
  const headers = new Headers({
    location
  });
  for (const cookie of cookies){
    headers.append('set-cookie', cookie);
  }
  return new Response(null, {
    status: 303,
    headers
  });
}
function json(data, status = 200) {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8'
    }
  });
}
function getCookie(request, name) {
  const raw = request.headers.get('cookie');
  if (!raw) return null;
  for (const part of raw.split(';')){
    const [key, ...rest] = part.trim().split('=');
    if (key === name) return decodeURIComponent(rest.join('='));
  }
  return null;
}
function setCookie(name, value) {
  return `${name}=${encodeURIComponent(value)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=31536000`;
}
async function openKvForRuntime() {
  const deploymentId = Deno.env.get('DENO_DEPLOYMENT_ID');
  const kvPath = Deno.env.get('DENO_KV_PATH') ?? './data/chainbird.sqlite3';
  if (deploymentId) return await Deno.openKv();
  await Deno.mkdir('./data', {
    recursive: true
  });
  return await Deno.openKv(kvPath);
}
function toAuthor(value) {
  const clean = String(value ?? '').trim().slice(0, 24);
  return clean || '匿名飞友';
}
function toContent(value) {
  return String(value ?? '').trim().replaceAll('\r\n', '\n').slice(0, 280);
}
function viewerIdFromRequest(request) {
  return getCookie(request, 'chainbird_viewer');
}
function ensureViewerId(request) {
  const existing = viewerIdFromRequest(request);
  if (existing) return {
    viewerId: existing
  };
  const viewerId = crypto.randomUUID();
  return {
    viewerId,
    cookie: setCookie('chainbird_viewer', viewerId)
  };
}
function formatTime(timestamp) {
  const diff = Date.now() - timestamp;
  const minute = 60_000;
  const hour = 60 * minute;
  const day = 24 * hour;
  if (diff < hour) return `${Math.max(1, Math.floor(diff / minute))}m`;
  if (diff < day) return `${Math.floor(diff / hour)}h`;
  if (diff < 7 * day) return `${Math.floor(diff / day)}d`;
  return new Intl.DateTimeFormat('zh-CN', {
    month: 'short',
    day: 'numeric',
    timeZone: 'Asia/Shanghai'
  }).format(new Date(timestamp));
}
function formatFullDate(timestamp) {
  return new Intl.DateTimeFormat('zh-CN', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Shanghai'
  }).format(new Date(timestamp));
}
function formatCount(value) {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 10_000) return `${(value / 10_000).toFixed(1)}万`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}K`;
  return String(value);
}
function hashtagMatches(content) {
  return Array.from(content.matchAll(/#[\p{L}\p{N}_]+/gu)).map((match)=>match[0]);
}
function renderText(content) {
  const matches = Array.from(content.matchAll(/#[\p{L}\p{N}_]+/gu));
  let html = '';
  let cursor = 0;
  for (const match of matches){
    const start = match.index ?? 0;
    const tag = match[0];
    html += escapeHtml(content.slice(cursor, start)).replaceAll('\n', '<br />');
    html += `<a href="/search?q=${encodeURIComponent(tag)}">${escapeHtml(tag)}</a>`;
    cursor = start + tag.length;
  }
  html += escapeHtml(content.slice(cursor)).replaceAll('\n', '<br />');
  return html;
}
function initials(author) {
  return Array.from(author.trim()).slice(0, 2).join('').toUpperCase() || 'CB';
}
async function createTweet(author, content, parentId) {
  const id = crypto.randomUUID();
  const createdAt = Date.now();
  const authorSlug = authorToSlug(author);
  const tweet = {
    id,
    author,
    authorSlug,
    content,
    parentId,
    createdAt
  };
  const commit = await kv.atomic().set([
    'tweets',
    id
  ], tweet).set([
    'timeline',
    createdAt,
    id
  ], id).set([
    'author_timeline',
    authorSlug,
    createdAt,
    id
  ], id).set(parentId ? [
    'reply_timeline',
    createdAt,
    id
  ] : [
    'root_timeline',
    createdAt,
    id
  ], id).commit();
  if (!commit.ok) throw new Error('Failed to store tweet');
  if (parentId) {
    await kv.set([
      'children',
      parentId,
      createdAt,
      id
    ], id);
    await updateMetric('replies', parentId, 1);
  }
  return tweet;
}
async function getTweet(id) {
  const result = await kv.get([
    'tweets',
    id
  ]);
  return normalizeTweet(result.value);
}
async function listTimeline(prefix, limit) {
  const ids = [];
  for await (const entry of kv.list({
    prefix
  }, {
    reverse: true,
    limit
  })){
    ids.push(entry.value);
  }
  if (!ids.length) return [];
  const entries = await Promise.all(ids.map((id)=>kv.get([
      'tweets',
      id
    ])));
  return entries.flatMap((entry)=>normalizeTweet(entry.value) ? [
      normalizeTweet(entry.value)
    ] : []);
}
async function listChildren(parentId) {
  const ids = [];
  for await (const entry of kv.list({
    prefix: [
      'children',
      parentId
    ]
  })){
    ids.push(entry.value);
  }
  if (!ids.length) return [];
  const entries = await Promise.all(ids.map((id)=>kv.get([
      'tweets',
      id
    ])));
  return entries.flatMap((entry)=>normalizeTweet(entry.value) ? [
      normalizeTweet(entry.value)
    ] : []);
}
async function listAuthorTweets(authorSlug, limit) {
  return await listTimeline([
    'author_timeline',
    authorSlug
  ], limit);
}
async function listBookmarkedTweets(viewerId, limit) {
  const bookmarks = [];
  for await (const entry of kv.list({
    prefix: [
      'viewer_bookmarks',
      viewerId
    ]
  })){
    const id = String(entry.key[2]);
    bookmarks.push({
      id,
      ts: entry.value ?? 0
    });
  }
  bookmarks.sort((a, b)=>b.ts - a.ts);
  const ids = bookmarks.slice(0, limit).map((item)=>item.id);
  if (!ids.length) return [];
  const entries = await Promise.all(ids.map((id)=>kv.get([
      'tweets',
      id
    ])));
  return entries.flatMap((entry)=>normalizeTweet(entry.value) ? [
      normalizeTweet(entry.value)
    ] : []);
}
async function getAncestorChain(tweet) {
  const chain = [];
  let current = tweet;
  while(current.parentId){
    const parent = await getTweet(current.parentId);
    if (!parent) break;
    chain.unshift(parent);
    current = parent;
  }
  return chain;
}
async function buildThreadNode(tweet, viewerId) {
  const children = await listChildren(tweet.id);
  const childBundles = await hydrateTweets(children, viewerId);
  const nodes = [];
  for (const bundle of childBundles){
    nodes.push(await buildThreadNode(bundle.tweet, viewerId));
  }
  return {
    bundle: (await hydrateTweets([
      tweet
    ], viewerId))[0],
    children: nodes
  };
}
async function updateMetric(metric, tweetId, delta) {
  const key = [
    'metrics',
    metric,
    tweetId
  ];
  while(true){
    const current = await kv.get(key);
    const next = Math.max(0, (current.value ?? 0) + delta);
    const commit = await kv.atomic().check(current).set(key, next).commit();
    if (commit.ok) return next;
  }
}
async function toggleEngagement(tweetId, engagement, viewerId) {
  const metric = engagement === 'like' ? 'likes' : engagement === 'repost' ? 'reposts' : 'bookmarks';
  const engagementKey = [
    'engagement',
    engagement,
    tweetId,
    viewerId
  ];
  const metricKey = [
    'metrics',
    metric,
    tweetId
  ];
  const bookmarkKey = [
    'viewer_bookmarks',
    viewerId,
    tweetId
  ];
  while(true){
    const entries = await Promise.all([
      kv.get(engagementKey),
      kv.get(metricKey),
      kv.get(bookmarkKey)
    ]);
    const [engagementEntry, metricEntry] = entries;
    const isActive = Boolean(engagementEntry.value);
    const nextCount = Math.max(0, (metricEntry.value ?? 0) + (isActive ? -1 : 1));
    const atomic = kv.atomic().check(engagementEntry).check(metricEntry).set(metricKey, nextCount);
    if (isActive) {
      atomic.delete(engagementKey);
      if (engagement === 'bookmark') atomic.delete(bookmarkKey);
    } else {
      const ts = Date.now();
      atomic.set(engagementKey, ts);
      if (engagement === 'bookmark') atomic.set(bookmarkKey, ts);
    }
    const commit = await atomic.commit();
    if (commit.ok) return !isActive;
  }
}
async function hydrateTweets(tweets, viewerId) {
  if (!tweets.length) return [];
  const parentIds = [
    ...new Set(tweets.flatMap((tweet)=>tweet.parentId ? [
        tweet.parentId
      ] : []))
  ];
  const parentEntries = parentIds.length ? await Promise.all(parentIds.map((id)=>kv.get([
      'tweets',
      id
    ]))) : [];
  const parentMap = new Map();
  parentEntries.forEach((entry, index)=>{
    const parent = normalizeTweet(entry.value);
    if (parent) parentMap.set(parentIds[index], parent);
  });
  const metricKeys = tweets.flatMap((tweet)=>metricOrder.map((metric)=>[
        'metrics',
        metric,
        tweet.id
      ]));
  const metricEntries = metricKeys.length ? await Promise.all(metricKeys.map((key)=>kv.get(key))) : [];
  const viewerKeys = viewerId ? tweets.flatMap((tweet)=>engagementOrder.map((engagement)=>[
        'engagement',
        engagement,
        tweet.id,
        viewerId
      ])) : [];
  const viewerEntries = viewerKeys.length ? await Promise.all(viewerKeys.map((key)=>kv.get(key))) : [];
  return tweets.map((tweet, index)=>{
    const metrics = {
      replies: metricEntries[index * 4 + 0]?.value ?? 0,
      likes: metricEntries[index * 4 + 1]?.value ?? 0,
      reposts: metricEntries[index * 4 + 2]?.value ?? 0,
      bookmarks: metricEntries[index * 4 + 3]?.value ?? 0
    };
    const viewerOffset = index * 3;
    const viewer = {
      like: viewerId ? Boolean(viewerEntries[viewerOffset + 0]?.value) : false,
      repost: viewerId ? Boolean(viewerEntries[viewerOffset + 1]?.value) : false,
      bookmark: viewerId ? Boolean(viewerEntries[viewerOffset + 2]?.value) : false
    };
    return {
      tweet,
      metrics,
      viewer,
      parent: tweet.parentId ? parentMap.get(tweet.parentId) ?? null : null
    };
  });
}
async function searchTimeline(query, limit) {
  const feed = await listTimeline([
    'timeline'
  ], 180);
  const lowered = query.trim().toLowerCase();
  return feed.filter((tweet)=>{
    const haystack = `${tweet.author} ${tweet.content} #${hashtagMatches(tweet.content).join(' ')}`.toLowerCase();
    return haystack.includes(lowered);
  }).slice(0, limit);
}
async function collectTrends() {
  const recent = await listTimeline([
    'timeline'
  ], 120);
  const tagCounts = new Map();
  const authorCounts = new Map();
  for (const tweet of recent){
    authorCounts.set(tweet.authorSlug, (authorCounts.get(tweet.authorSlug) ?? 0) + 1);
    for (const tag of hashtagMatches(tweet.content)){
      tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
    }
  }
  const tags = [
    ...tagCounts.entries()
  ].sort((a, b)=>b[1] - a[1]).slice(0, 3).map(([label, count])=>({
      label,
      count,
      href: `/search?q=${encodeURIComponent(label)}`
    }));
  if (tags.length >= 3) return tags;
  const authors = recent.reduce((items, tweet)=>{
    if (items.find((item)=>item.label === `@${tweet.author}`)) return items;
    items.push({
      label: `@${tweet.author}`,
      count: authorCounts.get(tweet.authorSlug) ?? 1,
      href: `/u/${encodeURIComponent(tweet.authorSlug)}`
    });
    return items;
  }, []);
  return [
    ...tags,
    ...authors
  ].slice(0, 5);
}
function currentPath(request) {
  const url = new URL(request.url);
  return `${url.pathname}${url.search}`;
}
function renderNav(pathname, author) {
  const items = [
    {
      href: '/',
      label: '主页',
      icon: '⌂',
      active: pathname === '/'
    },
    {
      href: '/explore',
      label: '探索',
      icon: '#',
      active: pathname === '/explore' || pathname === '/search'
    },
    {
      href: '/?tab=threads',
      label: '线程',
      icon: '⋮',
      active: pathname === '/'
    },
    {
      href: '/bookmarks',
      label: '书签',
      icon: '✦',
      active: pathname === '/bookmarks'
    }
  ];
  return `
    <aside class="left-rail">
      <div class="rail-sticky">
        <a href="/" class="brand" aria-label="${escapeHtml(appTitle)}">cb</a>
        <nav class="nav-list">
          ${items.map((item)=>`
            <a class="nav-link ${item.active ? 'active' : ''}" href="${item.href}">
              <span class="nav-icon">${item.icon}</span>
              <span class="nav-label">${item.label}</span>
            </a>
          `).join('')}
        </nav>
        <a class="compose-button" href="#composer">
          <span>＋</span>
          <span class="compose-label">发帖</span>
        </a>
        <div class="identity-card">
          <div class="avatar">${escapeHtml(initials(author || '匿名'))}</div>
          <strong>${escapeHtml(author || '匿名飞友')}</strong>
          <div class="tiny-label">无需登录，名字只会保存在你的浏览器里。</div>
          <div class="subtle">把讨论链一路接下去，比单条时间线更重要。</div>
        </div>
      </div>
    </aside>
  `;
}
function renderSearchBox(query) {
  return `
    <form class="search-form" method="get" action="/search">
      <label class="search-shell">
        <span>⌕</span>
        <input name="q" value="${escapeHtml(query)}" placeholder="搜索推文、作者、话题" />
      </label>
    </form>
  `;
}
function renderRightRail(query, trends, activeAuthors) {
  const authorRows = activeAuthors.slice(0, 3).map((tweet)=>`
    <a class="side-row" href="/u/${encodeURIComponent(tweet.authorSlug)}">
      <strong>@${escapeHtml(tweet.author)}</strong>
      <span class="tiny-label">最近还在接龙 · ${escapeHtml(formatTime(tweet.createdAt))}</span>
    </a>
  `).join('');
  return `
    <aside class="right-rail">
      <div class="rail-sticky">
        ${renderSearchBox(query)}
        <section class="side-card">
          <div class="side-card-header">
            <h3>趋势</h3>
          </div>
          <div class="side-card-body">
            ${trends.length ? trends.map((trend)=>`
          <a class="side-row" href="${trend.href}">
            <span class="tiny-label">正在讨论</span>
            <strong>${escapeHtml(trend.label)}</strong>
            <span class="tiny-label">${escapeHtml(formatCount(trend.count))} 条相关内容</span>
          </a>
        `).join('') : `
          <div class="side-row">
            <strong>#chainbird</strong>
            <span class="tiny-label">发几条带话题的推文，这里就会开始滚动起来。</span>
          </div>
        `}
          </div>
        </section>
        <section class="side-card">
          <div class="side-card-header">
            <h3>值得串楼的人</h3>
          </div>
          <div class="side-card-body">${authorRows || `
            <div class="side-row">
              <strong>还没有活跃作者</strong>
              <span class="tiny-label">先从你的第一条链开始。</span>
            </div>
          `}</div>
        </section>
        <div class="footer-note">
          参考 Twitter/X 的三栏信息流结构重做，但保留匿名和链状回复作为核心玩法。
        </div>
      </div>
    </aside>
  `;
}
function renderHeader(title, subtitle, rightLabel = '') {
  return `
    <header class="header-bar">
      <div class="header-title">
        <h1>${escapeHtml(title)}</h1>
        <span class="tiny-label">${escapeHtml(subtitle)}</span>
      </div>
      ${rightLabel ? `<span class="tiny-label">${escapeHtml(rightLabel)}</span>` : ''}
    </header>
  `;
}
function renderTabs(activeTab) {
  const tabs = [
    {
      href: '/?tab=for-you',
      label: 'For you',
      key: 'for-you'
    },
    {
      href: '/?tab=threads',
      label: 'Threads',
      key: 'threads'
    },
    {
      href: '/?tab=replies',
      label: 'Replies',
      key: 'replies'
    }
  ];
  return `
    <div class="tabs">
      ${tabs.map((tab)=>`
        <a class="tab ${activeTab === tab.key ? 'active' : ''}" href="${tab.href}">
          ${tab.label}
        </a>
      `).join('')}
    </div>
  `;
}
function renderComposer(options) {
  return `
    <form id="composer" class="composer" method="post" action="${escapeHtml(options.action)}" data-composer>
      <div class="avatar">${escapeHtml(initials(options.defaultAuthor || '匿名'))}</div>
      <div class="composer-body">
        <div class="composer-head">
          <input
            class="name-input"
            name="author"
            value="${escapeHtml(options.defaultAuthor)}"
            maxlength="24"
            placeholder="起个名字，默认匿名"
          />
          <span class="chip">${escapeHtml(options.title)}</span>
        </div>
        <input type="hidden" name="redirectTo" value="${escapeHtml(options.redirectTo)}" />
        <textarea
          name="content"
          maxlength="280"
          placeholder="${escapeHtml(options.placeholder)}"
          required
        ></textarea>
        <div class="composer-toolbar">
          <div class="composer-tools">
            <span class="tool-dot">#</span>
            <span class="tool-dot">↳</span>
            <span class="tool-dot">◎</span>
          </div>
          <div class="composer-meta">
            <span class="counter" data-counter></span>
            <button class="primary-button" type="submit">${escapeHtml(options.submitLabel)}</button>
          </div>
        </div>
      </div>
    </form>
  `;
}
function renderActionForm(tweetId, action, active, count, redirectTo) {
  const labels = {
    like: {
      icon: '♡',
      activeIcon: '♥',
      className: 'active-like'
    },
    repost: {
      icon: '⟲',
      activeIcon: '⟲',
      className: 'active-repost'
    },
    bookmark: {
      icon: '⧉',
      activeIcon: '⧉',
      className: 'active-bookmark'
    }
  };
  const style = labels[action];
  return `
    <form class="action-form" method="post" action="/tweet/${tweetId}/${action}">
      <input type="hidden" name="redirectTo" value="${escapeHtml(redirectTo)}" />
      <button class="action-btn ${active ? style.className : ''}" type="submit">
        <span>${active ? style.activeIcon : style.icon}</span>
        <span class="metric">${escapeHtml(formatCount(count))}</span>
      </button>
    </form>
  `;
}
function renderTweet(bundle, redirectTo) {
  const { tweet, metrics, viewer, parent } = bundle;
  return `
    <article class="tweet">
      <a href="/u/${encodeURIComponent(tweet.authorSlug)}" class="avatar">
        ${escapeHtml(initials(tweet.author))}
      </a>
      <div class="tweet-body">
        ${parent ? `
          <div class="reply-context">
            回复给 <a href="/u/${encodeURIComponent(parent.authorSlug)}">@${escapeHtml(parent.author)}</a>
            · <a href="/t/${escapeHtml(parent.id)}">查看上条</a>
          </div>
        ` : ''}
        <div class="tweet-head">
          <a class="profile-link" href="/u/${encodeURIComponent(tweet.authorSlug)}">${escapeHtml(tweet.author)}</a>
          <span class="tweet-meta">@${escapeHtml(tweet.authorSlug)}</span>
          <span class="tweet-meta">·</span>
          <a class="tweet-meta" href="/t/${escapeHtml(tweet.id)}" title="${escapeHtml(formatFullDate(tweet.createdAt))}">
            ${escapeHtml(formatTime(tweet.createdAt))}
          </a>
        </div>
        <div class="tweet-text">${renderText(tweet.content)}</div>
        <div class="chip-row">
          ${parent ? `<span class="chip">链式回复</span>` : '<span class="chip">原创线程</span>'}
          <a class="chip" href="/t/${escapeHtml(tweet.id)}">进入详情</a>
        </div>
        <div class="tweet-actions">
          <a class="reply-link" href="/t/${escapeHtml(tweet.id)}#composer">
            <span>↩</span>
            <span class="metric">${escapeHtml(formatCount(metrics.replies))}</span>
          </a>
          ${renderActionForm(tweet.id, 'like', viewer.like, metrics.likes, redirectTo)}
          ${renderActionForm(tweet.id, 'repost', viewer.repost, metrics.reposts, redirectTo)}
          ${renderActionForm(tweet.id, 'bookmark', viewer.bookmark, metrics.bookmarks, redirectTo)}
        </div>
      </div>
    </article>
  `;
}
function renderFeed(bundles, redirectTo, emptyText) {
  if (!bundles.length) {
    return `<div class="empty-state">${escapeHtml(emptyText)}</div>`;
  }
  return `<div class="feed">${bundles.map((bundle)=>renderTweet(bundle, redirectTo)).join('')}</div>`;
}
function renderThreadTree(node, redirectTo) {
  const children = node.children.length ? `<div class="thread-column">${node.children.map((child)=>renderThreadTree(child, redirectTo)).join('')}</div>` : '';
  return `
    <div class="thread-section">
      ${renderTweet(node.bundle, redirectTo)}
      ${children}
    </div>
  `;
}
function renderLayout(request, center, rightQuery, trends, activeAuthors) {
  const pathname = new URL(request.url).pathname;
  const author = getCookie(request, 'chainbird_author') ?? '';
  return pageTemplate(`${appTitle} · 匿名链状推特`, `
      <main class="page-shell">
        ${renderNav(pathname, author)}
        <section class="center-column">${center}</section>
        ${renderRightRail(rightQuery, trends, activeAuthors)}
      </main>
    `);
}
async function renderHome(request) {
  const url = new URL(request.url);
  const tab = url.searchParams.get('tab') ?? 'for-you';
  const viewerId = viewerIdFromRequest(request);
  const author = getCookie(request, 'chainbird_author') ?? '';
  const redirectTo = currentPath(request);
  const tweets = tab === 'threads' ? await listTimeline([
    'root_timeline'
  ], 40) : tab === 'replies' ? await listTimeline([
    'reply_timeline'
  ], 40) : await listTimeline([
    'timeline'
  ], 60);
  const [bundles, trends, activeAuthors] = await Promise.all([
    hydrateTweets(tweets, viewerId),
    collectTrends(),
    listTimeline([
      'timeline'
    ], 6)
  ]);
  const center = `
    ${renderHeader('主页', '像 Twitter 一样滚动，但每条讨论都能顺着链追下去', `${bundles.length} 条结果`)}
    ${renderTabs(tab)}
    ${renderComposer({
    action: '/tweets',
    title: tab === 'replies' ? '发一条新回复' : '发一条新推文',
    defaultAuthor: author,
    submitLabel: 'Post',
    placeholder: '发生了什么？支持 #话题，点进详情页继续接成链。',
    redirectTo
  })}
    ${renderFeed(bundles, redirectTo, '这里还没有内容。发第一条试试，把整条回复链拉起来。')}
  `;
  return renderLayout(request, center, '', trends, activeAuthors);
}
async function renderThread(request, id) {
  const tweet = await getTweet(id);
  if (!tweet) {
    return pageTemplate('推文不存在', `<main class="page-shell"><section class="center-column">${renderHeader('推文不存在', '你打开了一个无效链接')}<div class="empty-state"><a class="back-link" href="/">← 返回首页</a></div></section></main>`);
  }
  const viewerId = viewerIdFromRequest(request);
  const author = getCookie(request, 'chainbird_author') ?? '';
  const redirectTo = currentPath(request);
  const [ancestors, children, currentBundle, trends, activeAuthors] = await Promise.all([
    getAncestorChain(tweet),
    listChildren(tweet.id),
    hydrateTweets([
      tweet
    ], viewerId),
    collectTrends(),
    listTimeline([
      'timeline'
    ], 6)
  ]);
  const ancestorBundles = await hydrateTweets(ancestors, viewerId);
  const childBundles = await hydrateTweets(children, viewerId);
  const childNodes = await Promise.all(childBundles.map((bundle)=>buildThreadNode(bundle.tweet, viewerId)));
  const center = `
    ${renderHeader('帖子', '链状详情', formatFullDate(tweet.createdAt))}
    <div class="feed">
      <div class="empty-state" style="padding-bottom: 10px;"><a class="back-link" href="/">← 返回主页</a></div>
      ${ancestorBundles.map((bundle)=>renderTweet(bundle, redirectTo)).join('')}
      ${renderTweet(currentBundle[0], redirectTo)}
    </div>
    <div class="stats-grid">
      <div class="stat-box"><span class="tiny-label">回复</span><strong>${escapeHtml(formatCount(currentBundle[0].metrics.replies))}</strong></div>
      <div class="stat-box"><span class="tiny-label">点赞</span><strong>${escapeHtml(formatCount(currentBundle[0].metrics.likes))}</strong></div>
      <div class="stat-box"><span class="tiny-label">转发</span><strong>${escapeHtml(formatCount(currentBundle[0].metrics.reposts))}</strong></div>
    </div>
    ${renderComposer({
    action: `/reply/${tweet.id}`,
    title: `回复 @${tweet.author}`,
    defaultAuthor: author,
    submitLabel: 'Reply',
    placeholder: '继续往下接，让这个线程长出新的分支。',
    redirectTo
  })}
    ${childNodes.length ? `<div class="feed">${childNodes.map((node)=>renderThreadTree(node, redirectTo)).join('')}</div>` : '<div class="empty-state">还没有回复。你可以先接上第一层。</div>'}
  `;
  return renderLayout(request, center, '', trends, activeAuthors);
}
async function renderProfile(request, authorSlug) {
  const viewerId = viewerIdFromRequest(request);
  const tweets = await listAuthorTweets(authorSlug, 50);
  const bundles = await hydrateTweets(tweets, viewerId);
  const authorName = tweets[0]?.author ?? decodeURIComponent(authorSlug);
  const rootCount = tweets.filter((tweet)=>!tweet.parentId).length;
  const replyCount = tweets.length - rootCount;
  const trends = await collectTrends();
  const activeAuthors = await listTimeline([
    'timeline'
  ], 6);
  const center = `
    ${renderHeader(authorName, '匿名资料页')}
    <section class="profile-hero">
      <div class="avatar">${escapeHtml(initials(authorName))}</div>
      <h1>${escapeHtml(authorName)}</h1>
      <p>@${escapeHtml(authorSlug)} · 这个匿名身份发过 ${tweets.length} 条内容，其中 ${replyCount} 条是回复。</p>
    </section>
    <div class="stats-grid">
      <div class="stat-box"><span class="tiny-label">全部内容</span><strong>${escapeHtml(formatCount(tweets.length))}</strong></div>
      <div class="stat-box"><span class="tiny-label">原创线程</span><strong>${escapeHtml(formatCount(rootCount))}</strong></div>
      <div class="stat-box"><span class="tiny-label">链式回复</span><strong>${escapeHtml(formatCount(replyCount))}</strong></div>
    </div>
    ${renderFeed(bundles, currentPath(request), '这个匿名身份还没有发过内容。')}
  `;
  return renderLayout(request, center, '', trends, activeAuthors);
}
async function renderSearch(request) {
  const url = new URL(request.url);
  const query = (url.searchParams.get('q') ?? '').trim();
  const viewerId = viewerIdFromRequest(request);
  const [results, trends, activeAuthors] = await Promise.all([
    query ? searchTimeline(query, 60) : listTimeline([
      'timeline'
    ], 40),
    collectTrends(),
    listTimeline([
      'timeline'
    ], 6)
  ]);
  const bundles = await hydrateTweets(results, viewerId);
  const center = `
    ${renderHeader(query ? `搜索：${query}` : '探索', query ? '匹配到的推文和链条' : '看看最近的热点与活跃讨论')}
    ${renderFeed(bundles, currentPath(request), query ? '没有搜到结果。试试作者名、关键词或 #话题。' : '还没有可探索的内容。')}
  `;
  return renderLayout(request, center, query, trends, activeAuthors);
}
async function renderBookmarks(request) {
  const viewerId = viewerIdFromRequest(request);
  const [trends, activeAuthors] = await Promise.all([
    collectTrends(),
    listTimeline([
      'timeline'
    ], 6)
  ]);
  if (!viewerId) {
    const center = `
      ${renderHeader('书签', '你还没有收藏任何内容')}
      <div class="empty-state">先去主页或线程里点一下收藏，再回来这里看。</div>
    `;
    return renderLayout(request, center, '', trends, activeAuthors);
  }
  const bundles = await hydrateTweets(await listBookmarkedTweets(viewerId, 60), viewerId);
  const center = `
    ${renderHeader('书签', '按你自己的浏览器维度保存')}
    ${renderFeed(bundles, currentPath(request), '还没有收藏的推文。')}
  `;
  return renderLayout(request, center, '', trends, activeAuthors);
}
async function handleCreateTweet(request, parentId) {
  const formData = await request.formData();
  const author = toAuthor(formData.get('author'));
  const content = toContent(formData.get('content'));
  const redirectTo = String(formData.get('redirectTo') ?? '/');
  const viewerState = ensureViewerId(request);
  if (!content) return new Response('内容不能为空', {
    status: 400
  });
  if (parentId && !await getTweet(parentId)) {
    return new Response('父推文不存在', {
      status: 404
    });
  }
  const tweet = await createTweet(author, content, parentId);
  const cookies = [
    setCookie('chainbird_author', author)
  ];
  if (viewerState.cookie) cookies.push(viewerState.cookie);
  return redirect(parentId ? `/t/${tweet.id}` : redirectTo, cookies);
}
async function handleToggleEngagement(request, tweetId, engagement) {
  const formData = await request.formData();
  const redirectTo = String(formData.get('redirectTo') ?? '/');
  if (!await getTweet(tweetId)) {
    return new Response('推文不存在', {
      status: 404
    });
  }
  const viewerState = ensureViewerId(request);
  await toggleEngagement(tweetId, engagement, viewerState.viewerId);
  return redirect(redirectTo, viewerState.cookie ? [
    viewerState.cookie
  ] : []);
}
function routeMatch(pathname, pattern) {
  const match = pathname.match(pattern);
  return match?.[1] ?? null;
}
const kv = await openKvForRuntime();
const port = Number(Deno.env.get('PORT') ?? '8000');
Deno.serve({
  port
}, async (request)=>{
  const url = new URL(request.url);
  const pathname = url.pathname;
  if (request.method === 'GET' && pathname === '/') {
    return await renderHome(request);
  }
  if (request.method === 'GET' && pathname === '/explore') {
    return await renderSearch(request);
  }
  if (request.method === 'GET' && pathname === '/search') {
    return await renderSearch(request);
  }
  if (request.method === 'GET' && pathname === '/bookmarks') {
    return await renderBookmarks(request);
  }
  if (request.method === 'GET' && pathname === '/api/timeline') {
    const viewerId = viewerIdFromRequest(request);
    const bundles = await hydrateTweets(await listTimeline([
      'timeline'
    ], 40), viewerId);
    return json(bundles);
  }
  const threadId = routeMatch(pathname, /^\/t\/([a-f0-9-]+)$/i);
  if (request.method === 'GET' && threadId) {
    return await renderThread(request, threadId);
  }
  const profileSlug = routeMatch(pathname, /^\/u\/([^/]+)$/i);
  if (request.method === 'GET' && profileSlug) {
    return await renderProfile(request, decodeURIComponent(profileSlug));
  }
  if (request.method === 'POST' && pathname === '/tweets') {
    return await handleCreateTweet(request, null);
  }
  const replyId = routeMatch(pathname, /^\/reply\/([a-f0-9-]+)$/i);
  if (request.method === 'POST' && replyId) {
    return await handleCreateTweet(request, replyId);
  }
  const actionMatch = pathname.match(/^\/tweet\/([a-f0-9-]+)\/(like|repost|bookmark)$/i);
  if (request.method === 'POST' && actionMatch) {
    return await handleToggleEngagement(request, actionMatch[1], actionMatch[2].toLowerCase());
  }
  return new Response('Not Found', {
    status: 404
  });
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImZpbGU6Ly8vVXNlcnMvcGFwYS9Qcm9qZWN0cy90d2l0dHRlci1jbG9uZS1kZW5vLWRlcGxveS9tYWluLnRzIl0sInNvdXJjZXNDb250ZW50IjpbInR5cGUgTWV0cmljTmFtZSA9ICdyZXBsaWVzJyB8ICdsaWtlcycgfCAncmVwb3N0cycgfCAnYm9va21hcmtzJztcbnR5cGUgRW5nYWdlbWVudE5hbWUgPSAnbGlrZScgfCAncmVwb3N0JyB8ICdib29rbWFyayc7XG5cbnR5cGUgVHdlZXRSZWNvcmQgPSB7XG4gIGlkOiBzdHJpbmc7XG4gIGF1dGhvcjogc3RyaW5nO1xuICBhdXRob3JTbHVnOiBzdHJpbmc7XG4gIGNvbnRlbnQ6IHN0cmluZztcbiAgcGFyZW50SWQ6IHN0cmluZyB8IG51bGw7XG4gIGNyZWF0ZWRBdDogbnVtYmVyO1xufTtcblxudHlwZSBUd2VldEJ1bmRsZSA9IHtcbiAgdHdlZXQ6IFR3ZWV0UmVjb3JkO1xuICBtZXRyaWNzOiBSZWNvcmQ8TWV0cmljTmFtZSwgbnVtYmVyPjtcbiAgdmlld2VyOiBSZWNvcmQ8RW5nYWdlbWVudE5hbWUsIGJvb2xlYW4+O1xuICBwYXJlbnQ6IFR3ZWV0UmVjb3JkIHwgbnVsbDtcbn07XG5cbnR5cGUgVGhyZWFkTm9kZSA9IHtcbiAgYnVuZGxlOiBUd2VldEJ1bmRsZTtcbiAgY2hpbGRyZW46IFRocmVhZE5vZGVbXTtcbn07XG5cbnR5cGUgVHJlbmRJdGVtID0ge1xuICBsYWJlbDogc3RyaW5nO1xuICBjb3VudDogbnVtYmVyO1xuICBocmVmOiBzdHJpbmc7XG59O1xuXG5jb25zdCBhcHBUaXRsZSA9ICdDaGFpbkJpcmQnO1xuY29uc3QgYXBwRGVzY3JpcHRpb24gPVxuICAn5Yy/5ZCN5Y+R5biW77yM5YOPIFR3aXR0ZXIg5LiA5qC35rua5Yqo5L+h5oGv5rWB77yM5L2G5oqK5q+P5p2h5Zue5aSN6YO955yf5q2j5Liy5oiQ5Y+v6L+95rqv55qE6ZO+44CCJztcbmNvbnN0IG1ldHJpY09yZGVyOiBNZXRyaWNOYW1lW10gPSBbJ3JlcGxpZXMnLCAnbGlrZXMnLCAncmVwb3N0cycsICdib29rbWFya3MnXTtcbmNvbnN0IGVuZ2FnZW1lbnRPcmRlcjogRW5nYWdlbWVudE5hbWVbXSA9IFsnbGlrZScsICdyZXBvc3QnLCAnYm9va21hcmsnXTtcblxuY29uc3QgY3NzID0gYFxuOnJvb3Qge1xuICBjb2xvci1zY2hlbWU6IGxpZ2h0O1xuICAtLWJnOiAjZmZmZmZmO1xuICAtLXBhbmVsOiAjZmZmZmZmO1xuICAtLXBhbmVsLW11dGVkOiAjZjdmOWY5O1xuICAtLWxpbmU6ICNlZmYzZjQ7XG4gIC0tdGV4dDogIzBmMTQxOTtcbiAgLS1tdXRlZDogIzUzNjQ3MTtcbiAgLS1ibHVlOiAjMWQ5YmYwO1xuICAtLWJsdWUtc29mdDogcmdiYSgyOSwgMTU1LCAyNDAsIDAuMTIpO1xuICAtLWdyZWVuOiAjMDBiYTdjO1xuICAtLWdyZWVuLXNvZnQ6IHJnYmEoMCwgMTg2LCAxMjQsIDAuMTIpO1xuICAtLXBpbms6ICNmOTE4ODA7XG4gIC0tcGluay1zb2Z0OiByZ2JhKDI0OSwgMjQsIDEyOCwgMC4xMik7XG4gIC0teWVsbG93OiAjZmZkNDAwO1xuICAtLXNoYWRvdzogMCA4cHggMjRweCByZ2JhKDE1LCAyMCwgMjUsIDAuMDgpO1xuICAtLXJhZGl1czogMTZweDtcbiAgLS1tYXg6IDEyNjVweDtcbn1cblxuKiB7XG4gIGJveC1zaXppbmc6IGJvcmRlci1ib3g7XG59XG5cbmh0bWwge1xuICBzY3JvbGwtYmVoYXZpb3I6IHNtb290aDtcbn1cblxuYm9keSB7XG4gIG1hcmdpbjogMDtcbiAgYmFja2dyb3VuZDogdmFyKC0tYmcpO1xuICBjb2xvcjogdmFyKC0tdGV4dCk7XG4gIGZvbnQ6XG4gICAgNDAwIDE1cHgvMS40NSAtYXBwbGUtc3lzdGVtLCBCbGlua01hY1N5c3RlbUZvbnQsICdTZWdvZSBVSScsIEhlbHZldGljYSxcbiAgICBBcmlhbCwgc2Fucy1zZXJpZjtcbn1cblxuYSB7XG4gIGNvbG9yOiBpbmhlcml0O1xuICB0ZXh0LWRlY29yYXRpb246IG5vbmU7XG59XG5cbmJ1dHRvbixcbmlucHV0LFxudGV4dGFyZWEge1xuICBmb250OiBpbmhlcml0O1xufVxuXG5idXR0b24ge1xuICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbi5wYWdlLXNoZWxsIHtcbiAgd2lkdGg6IG1pbihjYWxjKDEwMHZ3IC0gMjRweCksIHZhcigtLW1heCkpO1xuICBtYXJnaW46IDAgYXV0bztcbiAgZGlzcGxheTogZ3JpZDtcbiAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiAyNjBweCBtaW5tYXgoMCwgMWZyKSAzNTBweDtcbiAgZ2FwOiAyNHB4O1xufVxuXG4ubGVmdC1yYWlsLFxuLnJpZ2h0LXJhaWwge1xuICBwYWRkaW5nOiAxMnB4IDAgMzJweDtcbn1cblxuLnJhaWwtc3RpY2t5IHtcbiAgcG9zaXRpb246IHN0aWNreTtcbiAgdG9wOiAwO1xuICBkaXNwbGF5OiBncmlkO1xuICBnYXA6IDE2cHg7XG59XG5cbi5jZW50ZXItY29sdW1uIHtcbiAgbWluLWhlaWdodDogMTAwdmg7XG4gIGJvcmRlci1sZWZ0OiAxcHggc29saWQgdmFyKC0tbGluZSk7XG4gIGJvcmRlci1yaWdodDogMXB4IHNvbGlkIHZhcigtLWxpbmUpO1xuICBiYWNrZ3JvdW5kOiB2YXIoLS1wYW5lbCk7XG59XG5cbi5icmFuZCB7XG4gIGRpc3BsYXk6IGlubGluZS1mbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgd2lkdGg6IDUycHg7XG4gIGhlaWdodDogNTJweDtcbiAgYm9yZGVyLXJhZGl1czogOTk5cHg7XG4gIGZvbnQtc2l6ZTogMS4xNXJlbTtcbiAgZm9udC13ZWlnaHQ6IDgwMDtcbiAgY29sb3I6IHdoaXRlO1xuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjMWQ5YmYwLCAjMWE4Y2Q4KTtcbn1cblxuLm5hdi1saXN0IHtcbiAgZGlzcGxheTogZ3JpZDtcbiAgZ2FwOiA0cHg7XG59XG5cbi5uYXYtbGluayB7XG4gIGRpc3BsYXk6IGlubGluZS1mbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBnYXA6IDE0cHg7XG4gIHdpZHRoOiBmaXQtY29udGVudDtcbiAgbWF4LXdpZHRoOiAxMDAlO1xuICBwYWRkaW5nOiAxMnB4IDE4cHg7XG4gIGJvcmRlci1yYWRpdXM6IDk5OXB4O1xuICBmb250LXNpemU6IDEuMzVyZW07XG4gIGZvbnQtd2VpZ2h0OiA1MDA7XG59XG5cbi5uYXYtbGluazpob3ZlciB7XG4gIGJhY2tncm91bmQ6IHZhcigtLXBhbmVsLW11dGVkKTtcbn1cblxuLm5hdi1saW5rLmFjdGl2ZSB7XG4gIGZvbnQtd2VpZ2h0OiA3MDA7XG59XG5cbi5uYXYtaWNvbiB7XG4gIHdpZHRoOiAyOHB4O1xuICB0ZXh0LWFsaWduOiBjZW50ZXI7XG59XG5cbi5jb21wb3NlLWJ1dHRvbiB7XG4gIGRpc3BsYXk6IGlubGluZS1mbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgd2lkdGg6IG1pbigxMDAlLCAyMjhweCk7XG4gIHBhZGRpbmc6IDE1cHggMjRweDtcbiAgYm9yZGVyOiAwO1xuICBib3JkZXItcmFkaXVzOiA5OTlweDtcbiAgYmFja2dyb3VuZDogdmFyKC0tYmx1ZSk7XG4gIGNvbG9yOiB3aGl0ZTtcbiAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgYm94LXNoYWRvdzogdmFyKC0tc2hhZG93KTtcbn1cblxuLmlkZW50aXR5LWNhcmQsXG4uc2lkZS1jYXJkIHtcbiAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tbGluZSk7XG4gIGJvcmRlci1yYWRpdXM6IHZhcigtLXJhZGl1cyk7XG4gIGJhY2tncm91bmQ6IHZhcigtLXBhbmVsKTtcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcbn1cblxuLmlkZW50aXR5LWNhcmQge1xuICBkaXNwbGF5OiBncmlkO1xuICBnYXA6IDEwcHg7XG4gIHBhZGRpbmc6IDE2cHg7XG59XG5cbi50aW55LWxhYmVsIHtcbiAgY29sb3I6IHZhcigtLW11dGVkKTtcbiAgZm9udC1zaXplOiAwLjg4cmVtO1xufVxuXG4uc2lkZS1jYXJkIGgzLFxuLmhlYWRlci10aXRsZSBoMSxcbi5oZWFkZXItdGl0bGUgaDIge1xuICBtYXJnaW46IDA7XG59XG5cbi5zaWRlLWNhcmQtaGVhZGVyIHtcbiAgcGFkZGluZzogMTZweCAxNnB4IDEwcHg7XG59XG5cbi5zaWRlLWNhcmQtYm9keSB7XG4gIGRpc3BsYXk6IGdyaWQ7XG59XG5cbi5zaWRlLXJvdyB7XG4gIGRpc3BsYXk6IGdyaWQ7XG4gIGdhcDogNHB4O1xuICBwYWRkaW5nOiAxNHB4IDE2cHg7XG4gIGJvcmRlci10b3A6IDFweCBzb2xpZCB2YXIoLS1saW5lKTtcbn1cblxuLnNpZGUtcm93OmZpcnN0LWNoaWxkIHtcbiAgYm9yZGVyLXRvcDogMDtcbn1cblxuLnNpZGUtcm93OmhvdmVyIHtcbiAgYmFja2dyb3VuZDogcmdiYSgxNSwgMjAsIDI1LCAwLjAzKTtcbn1cblxuLmhlYWRlci1iYXIge1xuICBwb3NpdGlvbjogc3RpY2t5O1xuICB0b3A6IDA7XG4gIHotaW5kZXg6IDEwO1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG4gIGdhcDogMTJweDtcbiAgcGFkZGluZzogMTRweCAxOHB4O1xuICBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuOSk7XG4gIGJhY2tkcm9wLWZpbHRlcjogYmx1cigxMnB4KTtcbiAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkIHZhcigtLWxpbmUpO1xufVxuXG4uaGVhZGVyLXRpdGxlIHtcbiAgZGlzcGxheTogZ3JpZDtcbiAgZ2FwOiAycHg7XG59XG5cbi50YWJzIHtcbiAgZGlzcGxheTogZ3JpZDtcbiAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiByZXBlYXQoMywgMWZyKTtcbiAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkIHZhcigtLWxpbmUpO1xufVxuXG4udGFiIHtcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgbWluLWhlaWdodDogNTRweDtcbiAgZm9udC13ZWlnaHQ6IDUwMDtcbiAgY29sb3I6IHZhcigtLW11dGVkKTtcbn1cblxuLnRhYjpob3ZlciB7XG4gIGJhY2tncm91bmQ6IHJnYmEoMTUsIDIwLCAyNSwgMC4wMyk7XG59XG5cbi50YWIuYWN0aXZlIHtcbiAgY29sb3I6IHZhcigtLXRleHQpO1xuICBmb250LXdlaWdodDogNzAwO1xufVxuXG4udGFiLmFjdGl2ZTo6YWZ0ZXIge1xuICBjb250ZW50OiAnJztcbiAgcG9zaXRpb246IGFic29sdXRlO1xuICBsZWZ0OiA1MCU7XG4gIGJvdHRvbTogMDtcbiAgd2lkdGg6IDU4cHg7XG4gIGhlaWdodDogNHB4O1xuICBib3JkZXItcmFkaXVzOiA5OTlweDtcbiAgdHJhbnNmb3JtOiB0cmFuc2xhdGVYKC01MCUpO1xuICBiYWNrZ3JvdW5kOiB2YXIoLS1ibHVlKTtcbn1cblxuLmNvbXBvc2VyIHtcbiAgZGlzcGxheTogZ3JpZDtcbiAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiA1MnB4IG1pbm1heCgwLCAxZnIpO1xuICBnYXA6IDE0cHg7XG4gIHBhZGRpbmc6IDE2cHggMThweDtcbiAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkIHZhcigtLWxpbmUpO1xufVxuXG4uYXZhdGFyIHtcbiAgd2lkdGg6IDQ4cHg7XG4gIGhlaWdodDogNDhweDtcbiAgYm9yZGVyLXJhZGl1czogOTk5cHg7XG4gIGRpc3BsYXk6IGlubGluZS1mbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgI2U3ZjVmZiwgI2Q1ZWNmZik7XG4gIGNvbG9yOiAjMGY2Y2JmO1xuICBmb250LXdlaWdodDogODAwO1xuICBsZXR0ZXItc3BhY2luZzogLTAuMDJlbTtcbn1cblxuLmNvbXBvc2VyLWJvZHkge1xuICBkaXNwbGF5OiBncmlkO1xuICBnYXA6IDEycHg7XG59XG5cbi5jb21wb3Nlci1oZWFkIHtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC13cmFwOiB3cmFwO1xuICBnYXA6IDEwcHg7XG59XG5cbi5uYW1lLWlucHV0IHtcbiAgZmxleDogMSAxIDE4MHB4O1xuICBib3JkZXI6IDA7XG4gIHBhZGRpbmc6IDA7XG4gIGJhY2tncm91bmQ6IHRyYW5zcGFyZW50O1xuICBmb250LXNpemU6IDFyZW07XG4gIGZvbnQtd2VpZ2h0OiA2MDA7XG4gIGNvbG9yOiB2YXIoLS10ZXh0KTtcbn1cblxuLm5hbWUtaW5wdXQ6OnBsYWNlaG9sZGVyIHtcbiAgY29sb3I6IHZhcigtLW11dGVkKTtcbn1cblxuLmNvbXBvc2VyIHRleHRhcmVhIHtcbiAgd2lkdGg6IDEwMCU7XG4gIG1pbi1oZWlnaHQ6IDExMHB4O1xuICByZXNpemU6IHZlcnRpY2FsO1xuICBib3JkZXI6IDA7XG4gIG91dGxpbmU6IG5vbmU7XG4gIHBhZGRpbmc6IDA7XG4gIGJhY2tncm91bmQ6IHRyYW5zcGFyZW50O1xuICBmb250LXNpemU6IDEuMjVyZW07XG4gIGxpbmUtaGVpZ2h0OiAxLjQ1O1xuICBjb2xvcjogdmFyKC0tdGV4dCk7XG59XG5cbi5jb21wb3Nlci10b29sYmFyIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xuICBnYXA6IDEycHg7XG4gIHBhZGRpbmctdG9wOiAxMnB4O1xuICBib3JkZXItdG9wOiAxcHggc29saWQgdmFyKC0tbGluZSk7XG59XG5cbi5jb21wb3Nlci10b29scyB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGdhcDogOHB4O1xuICBjb2xvcjogdmFyKC0tYmx1ZSk7XG59XG5cbi50b29sLWRvdCB7XG4gIHdpZHRoOiAzNHB4O1xuICBoZWlnaHQ6IDM0cHg7XG4gIGJvcmRlci1yYWRpdXM6IDk5OXB4O1xuICBkaXNwbGF5OiBpbmxpbmUtZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIGJhY2tncm91bmQ6IHZhcigtLWJsdWUtc29mdCk7XG59XG5cbi5jb21wb3Nlci1tZXRhIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgZ2FwOiAxNHB4O1xufVxuXG4uY291bnRlciB7XG4gIGNvbG9yOiB2YXIoLS1tdXRlZCk7XG4gIGZvbnQtc2l6ZTogMC45cmVtO1xufVxuXG4uY291bnRlci5vdmVyIHtcbiAgY29sb3I6ICNkOTMwMjU7XG59XG5cbi5wcmltYXJ5LWJ1dHRvbiB7XG4gIGJvcmRlcjogMDtcbiAgYm9yZGVyLXJhZGl1czogOTk5cHg7XG4gIHBhZGRpbmc6IDEwcHggMThweDtcbiAgYmFja2dyb3VuZDogdmFyKC0tYmx1ZSk7XG4gIGNvbG9yOiB3aGl0ZTtcbiAgZm9udC13ZWlnaHQ6IDcwMDtcbn1cblxuLmZlZWQge1xuICBkaXNwbGF5OiBncmlkO1xufVxuXG4udHdlZXQge1xuICBkaXNwbGF5OiBncmlkO1xuICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IDUycHggbWlubWF4KDAsIDFmcik7XG4gIGdhcDogMTJweDtcbiAgcGFkZGluZzogMTZweCAxOHB4O1xuICBib3JkZXItYm90dG9tOiAxcHggc29saWQgdmFyKC0tbGluZSk7XG59XG5cbi50d2VldDpob3ZlciB7XG4gIGJhY2tncm91bmQ6IHJnYmEoMTUsIDIwLCAyNSwgMC4wMik7XG59XG5cbi50d2VldC1ib2R5IHtcbiAgZGlzcGxheTogZ3JpZDtcbiAgZ2FwOiA4cHg7XG59XG5cbi50d2VldC1oZWFkIHtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC13cmFwOiB3cmFwO1xuICBnYXA6IDZweDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgbWluLXdpZHRoOiAwO1xufVxuXG4udHdlZXQtaGVhZCBzdHJvbmcsXG4ucHJvZmlsZS1saW5rIHtcbiAgZm9udC13ZWlnaHQ6IDcwMDtcbn1cblxuLnR3ZWV0LW1ldGEsXG4udHdlZXQtaGludCxcbi5zdWJ0bGUge1xuICBjb2xvcjogdmFyKC0tbXV0ZWQpO1xufVxuXG4udHdlZXQtdGV4dCB7XG4gIGZvbnQtc2l6ZTogMS4wNXJlbTtcbiAgbGluZS1oZWlnaHQ6IDEuNTU7XG4gIHdoaXRlLXNwYWNlOiBub3JtYWw7XG4gIHdvcmQtYnJlYWs6IGJyZWFrLXdvcmQ7XG59XG5cbi50d2VldC10ZXh0IGEge1xuICBjb2xvcjogdmFyKC0tYmx1ZSk7XG59XG5cbi5yZXBseS1jb250ZXh0IHtcbiAgY29sb3I6IHZhcigtLW11dGVkKTtcbiAgZm9udC1zaXplOiAwLjkycmVtO1xufVxuXG4ucmVwbHktY29udGV4dCBhIHtcbiAgY29sb3I6IHZhcigtLWJsdWUpO1xufVxuXG4udHdlZXQtY2FyZC1saW5lIHtcbiAgbWFyZ2luLWxlZnQ6IDIzcHg7XG4gIGJvcmRlci1sZWZ0OiAycHggc29saWQgdmFyKC0tbGluZSk7XG59XG5cbi50d2VldC1hY3Rpb25zIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xuICBnYXA6IDhweDtcbiAgbWF4LXdpZHRoOiA1MjBweDtcbiAgbWFyZ2luLXRvcDogNHB4O1xufVxuXG4uYWN0aW9uLWZvcm0ge1xuICBtYXJnaW46IDA7XG59XG5cbi5hY3Rpb24tYnRuLFxuLnJlcGx5LWxpbmsge1xuICBkaXNwbGF5OiBpbmxpbmUtZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgZ2FwOiA4cHg7XG4gIGJvcmRlcjogMDtcbiAgYmFja2dyb3VuZDogdHJhbnNwYXJlbnQ7XG4gIGNvbG9yOiB2YXIoLS1tdXRlZCk7XG4gIHBhZGRpbmc6IDhweCAxMHB4O1xuICBib3JkZXItcmFkaXVzOiA5OTlweDtcbn1cblxuLnJlcGx5LWxpbms6aG92ZXIsXG4uYWN0aW9uLWJ0bjpob3ZlciB7XG4gIGJhY2tncm91bmQ6IHJnYmEoMjksIDE1NSwgMjQwLCAwLjA4KTtcbiAgY29sb3I6IHZhcigtLWJsdWUpO1xufVxuXG4uYWN0aW9uLWJ0bi5hY3RpdmUtbGlrZSB7XG4gIGNvbG9yOiB2YXIoLS1waW5rKTtcbn1cblxuLmFjdGlvbi1idG4uYWN0aXZlLWxpa2U6aG92ZXIge1xuICBiYWNrZ3JvdW5kOiB2YXIoLS1waW5rLXNvZnQpO1xufVxuXG4uYWN0aW9uLWJ0bi5hY3RpdmUtcmVwb3N0IHtcbiAgY29sb3I6IHZhcigtLWdyZWVuKTtcbn1cblxuLmFjdGlvbi1idG4uYWN0aXZlLXJlcG9zdDpob3ZlciB7XG4gIGJhY2tncm91bmQ6IHZhcigtLWdyZWVuLXNvZnQpO1xufVxuXG4uYWN0aW9uLWJ0bi5hY3RpdmUtYm9va21hcmsge1xuICBjb2xvcjogdmFyKC0tYmx1ZSk7XG59XG5cbi5tZXRyaWMge1xuICBtaW4td2lkdGg6IDIwcHg7XG4gIHRleHQtYWxpZ246IGxlZnQ7XG59XG5cbi5jaGlwLXJvdyB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXgtd3JhcDogd3JhcDtcbiAgZ2FwOiA4cHg7XG59XG5cbi5jaGlwIHtcbiAgZGlzcGxheTogaW5saW5lLWZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGdhcDogNnB4O1xuICBwYWRkaW5nOiA3cHggMTFweDtcbiAgYm9yZGVyLXJhZGl1czogOTk5cHg7XG4gIGJhY2tncm91bmQ6IHZhcigtLXBhbmVsLW11dGVkKTtcbiAgY29sb3I6IHZhcigtLW11dGVkKTtcbiAgZm9udC1zaXplOiAwLjlyZW07XG59XG5cbi50aHJlYWQtc2VjdGlvbiB7XG4gIGRpc3BsYXk6IGdyaWQ7XG59XG5cbi50aHJlYWQtY29sdW1uIHtcbiAgcGFkZGluZy1sZWZ0OiAyNHB4O1xuICBib3JkZXItbGVmdDogMnB4IHNvbGlkIHZhcigtLWxpbmUpO1xuICBtYXJnaW4tbGVmdDogMjRweDtcbn1cblxuLmVtcHR5LXN0YXRlIHtcbiAgcGFkZGluZzogMzBweCAxOHB4IDQ2cHg7XG4gIGNvbG9yOiB2YXIoLS1tdXRlZCk7XG59XG5cbi5zZWFyY2gtZm9ybSB7XG4gIHBvc2l0aW9uOiBzdGlja3k7XG4gIHRvcDogMTJweDtcbiAgei1pbmRleDogNDtcbn1cblxuLnNlYXJjaC1zaGVsbCB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGdhcDogMTBweDtcbiAgYm9yZGVyLXJhZGl1czogOTk5cHg7XG4gIGJhY2tncm91bmQ6IHZhcigtLXBhbmVsLW11dGVkKTtcbiAgYm9yZGVyOiAxcHggc29saWQgdHJhbnNwYXJlbnQ7XG4gIHBhZGRpbmc6IDEycHggMTZweDtcbn1cblxuLnNlYXJjaC1zaGVsbDpmb2N1cy13aXRoaW4ge1xuICBib3JkZXItY29sb3I6IHZhcigtLWJsdWUpO1xuICBiYWNrZ3JvdW5kOiB2YXIoLS1wYW5lbCk7XG59XG5cbi5zZWFyY2gtc2hlbGwgaW5wdXQge1xuICB3aWR0aDogMTAwJTtcbiAgYm9yZGVyOiAwO1xuICBiYWNrZ3JvdW5kOiB0cmFuc3BhcmVudDtcbiAgb3V0bGluZTogbm9uZTtcbn1cblxuLnN0YXRzLWdyaWQge1xuICBkaXNwbGF5OiBncmlkO1xuICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IHJlcGVhdCgzLCAxZnIpO1xuICBnYXA6IDEycHg7XG4gIHBhZGRpbmc6IDE2cHggMThweDtcbiAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkIHZhcigtLWxpbmUpO1xufVxuXG4uc3RhdC1ib3gge1xuICBwYWRkaW5nOiAxNHB4O1xuICBib3JkZXItcmFkaXVzOiAxNHB4O1xuICBiYWNrZ3JvdW5kOiB2YXIoLS1wYW5lbC1tdXRlZCk7XG59XG5cbi5zdGF0LWJveCBzdHJvbmcge1xuICBkaXNwbGF5OiBibG9jaztcbiAgZm9udC1zaXplOiAxLjI1cmVtO1xufVxuXG4ucHJvZmlsZS1oZXJvIHtcbiAgcGFkZGluZzogMjBweCAxOHB4IDEycHg7XG4gIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCB2YXIoLS1saW5lKTtcbn1cblxuLnByb2ZpbGUtaGVybyBoMSB7XG4gIG1hcmdpbjogMDtcbiAgZm9udC1zaXplOiAxLjM1cmVtO1xufVxuXG4ucHJvZmlsZS1oZXJvIHAge1xuICBtYXJnaW46IDhweCAwIDA7XG4gIGNvbG9yOiB2YXIoLS1tdXRlZCk7XG59XG5cbi5zaG93LW1vcmUge1xuICBwYWRkaW5nOiAxNHB4IDE2cHg7XG4gIGNvbG9yOiB2YXIoLS1ibHVlKTtcbiAgZm9udC13ZWlnaHQ6IDUwMDtcbn1cblxuLmJhY2stbGluayB7XG4gIGRpc3BsYXk6IGlubGluZS1mbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBnYXA6IDEwcHg7XG4gIGNvbG9yOiB2YXIoLS1ibHVlKTtcbn1cblxuLmZvb3Rlci1ub3RlIHtcbiAgcGFkZGluZzogMThweCAxNnB4IDA7XG4gIGNvbG9yOiB2YXIoLS1tdXRlZCk7XG4gIGZvbnQtc2l6ZTogMC44OHJlbTtcbn1cblxuQG1lZGlhIChtYXgtd2lkdGg6IDEyNjBweCkge1xuICAucGFnZS1zaGVsbCB7XG4gICAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiA4OHB4IG1pbm1heCgwLCAxZnIpIDMyMHB4O1xuICB9XG5cbiAgLm5hdi1saW5rIHtcbiAgICBwYWRkaW5nOiAxMnB4O1xuICB9XG5cbiAgLm5hdi1sYWJlbCxcbiAgLmlkZW50aXR5LWNhcmQgLnRpbnktbGFiZWwsXG4gIC5pZGVudGl0eS1jYXJkIC5zdWJ0bGUsXG4gIC5jb21wb3NlLWJ1dHRvbiAuY29tcG9zZS1sYWJlbCB7XG4gICAgZGlzcGxheTogbm9uZTtcbiAgfVxuXG4gIC5jb21wb3NlLWJ1dHRvbiB7XG4gICAgd2lkdGg6IDU2cHg7XG4gICAgaGVpZ2h0OiA1NnB4O1xuICAgIHBhZGRpbmc6IDA7XG4gIH1cbn1cblxuQG1lZGlhIChtYXgtd2lkdGg6IDEwMjRweCkge1xuICAucGFnZS1zaGVsbCB7XG4gICAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiA4OHB4IG1pbm1heCgwLCAxZnIpO1xuICB9XG5cbiAgLnJpZ2h0LXJhaWwge1xuICAgIGRpc3BsYXk6IG5vbmU7XG4gIH1cbn1cblxuQG1lZGlhIChtYXgtd2lkdGg6IDcyMHB4KSB7XG4gIC5wYWdlLXNoZWxsIHtcbiAgICB3aWR0aDogMTAwJTtcbiAgICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IDFmcjtcbiAgICBnYXA6IDA7XG4gIH1cblxuICAubGVmdC1yYWlsIHtcbiAgICBkaXNwbGF5OiBub25lO1xuICB9XG5cbiAgLmNlbnRlci1jb2x1bW4ge1xuICAgIGJvcmRlci1sZWZ0OiAwO1xuICAgIGJvcmRlci1yaWdodDogMDtcbiAgfVxuXG4gIC5jb21wb3NlcixcbiAgLnR3ZWV0IHtcbiAgICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IDQ0cHggbWlubWF4KDAsIDFmcik7XG4gICAgcGFkZGluZy1sZWZ0OiAxNHB4O1xuICAgIHBhZGRpbmctcmlnaHQ6IDE0cHg7XG4gIH1cblxuICAudGFicyB7XG4gICAgcG9zaXRpb246IHN0aWNreTtcbiAgICB0b3A6IDYxcHg7XG4gICAgei1pbmRleDogOTtcbiAgICBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuOTUpO1xuICAgIGJhY2tkcm9wLWZpbHRlcjogYmx1cigxMnB4KTtcbiAgfVxuXG4gIC50aHJlYWQtY29sdW1uIHtcbiAgICBtYXJnaW4tbGVmdDogMTJweDtcbiAgICBwYWRkaW5nLWxlZnQ6IDE0cHg7XG4gIH1cbn1cbmA7XG5cbmZ1bmN0aW9uIGVzY2FwZUh0bWwodmFsdWU6IHN0cmluZyk6IHN0cmluZyB7XG4gIHJldHVybiBTdHJpbmcodmFsdWUpXG4gICAgLnJlcGxhY2VBbGwoJyYnLCAnJmFtcDsnKVxuICAgIC5yZXBsYWNlQWxsKCc8JywgJyZsdDsnKVxuICAgIC5yZXBsYWNlQWxsKCc+JywgJyZndDsnKVxuICAgIC5yZXBsYWNlQWxsKCdcIicsICcmcXVvdDsnKVxuICAgIC5yZXBsYWNlQWxsKFwiJ1wiLCAnJiMzOTsnKTtcbn1cblxuZnVuY3Rpb24gYXV0aG9yVG9TbHVnKGF1dGhvcjogc3RyaW5nKTogc3RyaW5nIHtcbiAgcmV0dXJuIGF1dGhvci50cmltKCkudG9Mb3dlckNhc2UoKS5yZXBsYWNlQWxsKC9cXHMrL2csICctJykuc2xpY2UoMCwgNDApIHx8XG4gICAgJ2Fub255bW91cyc7XG59XG5cbmZ1bmN0aW9uIG5vcm1hbGl6ZVR3ZWV0KHJhdzogVHdlZXRSZWNvcmQgfCBudWxsKTogVHdlZXRSZWNvcmQgfCBudWxsIHtcbiAgaWYgKCFyYXcpIHJldHVybiBudWxsO1xuXG4gIHJldHVybiB7XG4gICAgLi4ucmF3LFxuICAgIGF1dGhvcjogcmF3LmF1dGhvciB8fCAn5Yy/5ZCN6aOe5Y+LJyxcbiAgICBhdXRob3JTbHVnOiByYXcuYXV0aG9yU2x1ZyB8fCBhdXRob3JUb1NsdWcocmF3LmF1dGhvciB8fCAn5Yy/5ZCN6aOe5Y+LJyksXG4gIH07XG59XG5cbmZ1bmN0aW9uIHBhZ2VUZW1wbGF0ZSh0aXRsZTogc3RyaW5nLCBib2R5OiBzdHJpbmcpOiBSZXNwb25zZSB7XG4gIHJldHVybiBuZXcgUmVzcG9uc2UoXG4gICAgYDwhRE9DVFlQRSBodG1sPlxuPGh0bWwgbGFuZz1cInpoLUNOXCI+XG4gIDxoZWFkPlxuICAgIDxtZXRhIGNoYXJzZXQ9XCJ1dGYtOFwiIC8+XG4gICAgPG1ldGEgbmFtZT1cInZpZXdwb3J0XCIgY29udGVudD1cIndpZHRoPWRldmljZS13aWR0aCwgaW5pdGlhbC1zY2FsZT0xXCIgLz5cbiAgICA8bWV0YSBuYW1lPVwiZGVzY3JpcHRpb25cIiBjb250ZW50PVwiJHtlc2NhcGVIdG1sKGFwcERlc2NyaXB0aW9uKX1cIiAvPlxuICAgIDxtZXRhIG5hbWU9XCJ0aGVtZS1jb2xvclwiIGNvbnRlbnQ9XCIjZmZmZmZmXCIgLz5cbiAgICA8dGl0bGU+JHtlc2NhcGVIdG1sKHRpdGxlKX08L3RpdGxlPlxuICAgIDxzdHlsZT4ke2Nzc308L3N0eWxlPlxuICA8L2hlYWQ+XG4gIDxib2R5PlxuICAgICR7Ym9keX1cbiAgICA8c2NyaXB0PlxuICAgICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbCgnW2RhdGEtY29tcG9zZXJdJykuZm9yRWFjaCgoY29tcG9zZXIpID0+IHtcbiAgICAgICAgY29uc3QgdGV4dGFyZWEgPSBjb21wb3Nlci5xdWVyeVNlbGVjdG9yKCd0ZXh0YXJlYScpO1xuICAgICAgICBjb25zdCBjb3VudGVyID0gY29tcG9zZXIucXVlcnlTZWxlY3RvcignW2RhdGEtY291bnRlcl0nKTtcbiAgICAgICAgaWYgKCF0ZXh0YXJlYSB8fCAhY291bnRlcikgcmV0dXJuO1xuICAgICAgICBjb25zdCB1cGRhdGUgPSAoKSA9PiB7XG4gICAgICAgICAgY29uc3QgcmVtYWluID0gMjgwIC0gdGV4dGFyZWEudmFsdWUubGVuZ3RoO1xuICAgICAgICAgIGNvdW50ZXIudGV4dENvbnRlbnQgPSByZW1haW4gKyAnIOWtl+WJqeS9mSc7XG4gICAgICAgICAgY291bnRlci5jbGFzc0xpc3QudG9nZ2xlKCdvdmVyJywgcmVtYWluIDwgMCk7XG4gICAgICAgIH07XG4gICAgICAgIHRleHRhcmVhLmFkZEV2ZW50TGlzdGVuZXIoJ2lucHV0JywgdXBkYXRlKTtcbiAgICAgICAgdXBkYXRlKCk7XG4gICAgICB9KTtcbiAgICA8L3NjcmlwdD5cbiAgPC9ib2R5PlxuPC9odG1sPmAsXG4gICAgeyBoZWFkZXJzOiB7ICdjb250ZW50LXR5cGUnOiAndGV4dC9odG1sOyBjaGFyc2V0PXV0Zi04JyB9IH0sXG4gICk7XG59XG5cbmZ1bmN0aW9uIHJlZGlyZWN0KGxvY2F0aW9uOiBzdHJpbmcsIGNvb2tpZXM6IHN0cmluZ1tdID0gW10pOiBSZXNwb25zZSB7XG4gIGNvbnN0IGhlYWRlcnMgPSBuZXcgSGVhZGVycyh7IGxvY2F0aW9uIH0pO1xuICBmb3IgKGNvbnN0IGNvb2tpZSBvZiBjb29raWVzKSB7XG4gICAgaGVhZGVycy5hcHBlbmQoJ3NldC1jb29raWUnLCBjb29raWUpO1xuICB9XG5cbiAgcmV0dXJuIG5ldyBSZXNwb25zZShudWxsLCB7IHN0YXR1czogMzAzLCBoZWFkZXJzIH0pO1xufVxuXG5mdW5jdGlvbiBqc29uKGRhdGE6IHVua25vd24sIHN0YXR1cyA9IDIwMCk6IFJlc3BvbnNlIHtcbiAgcmV0dXJuIG5ldyBSZXNwb25zZShKU09OLnN0cmluZ2lmeShkYXRhLCBudWxsLCAyKSwge1xuICAgIHN0YXR1cyxcbiAgICBoZWFkZXJzOiB7ICdjb250ZW50LXR5cGUnOiAnYXBwbGljYXRpb24vanNvbjsgY2hhcnNldD11dGYtOCcgfSxcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIGdldENvb2tpZShyZXF1ZXN0OiBSZXF1ZXN0LCBuYW1lOiBzdHJpbmcpOiBzdHJpbmcgfCBudWxsIHtcbiAgY29uc3QgcmF3ID0gcmVxdWVzdC5oZWFkZXJzLmdldCgnY29va2llJyk7XG4gIGlmICghcmF3KSByZXR1cm4gbnVsbDtcblxuICBmb3IgKGNvbnN0IHBhcnQgb2YgcmF3LnNwbGl0KCc7JykpIHtcbiAgICBjb25zdCBba2V5LCAuLi5yZXN0XSA9IHBhcnQudHJpbSgpLnNwbGl0KCc9Jyk7XG4gICAgaWYgKGtleSA9PT0gbmFtZSkgcmV0dXJuIGRlY29kZVVSSUNvbXBvbmVudChyZXN0LmpvaW4oJz0nKSk7XG4gIH1cblxuICByZXR1cm4gbnVsbDtcbn1cblxuZnVuY3Rpb24gc2V0Q29va2llKG5hbWU6IHN0cmluZywgdmFsdWU6IHN0cmluZyk6IHN0cmluZyB7XG4gIHJldHVybiBgJHtuYW1lfT0ke1xuICAgIGVuY29kZVVSSUNvbXBvbmVudCh2YWx1ZSlcbiAgfTsgUGF0aD0vOyBIdHRwT25seTsgU2FtZVNpdGU9TGF4OyBNYXgtQWdlPTMxNTM2MDAwYDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gb3Blbkt2Rm9yUnVudGltZSgpIHtcbiAgY29uc3QgZGVwbG95bWVudElkID0gRGVuby5lbnYuZ2V0KCdERU5PX0RFUExPWU1FTlRfSUQnKTtcbiAgY29uc3Qga3ZQYXRoID0gRGVuby5lbnYuZ2V0KCdERU5PX0tWX1BBVEgnKSA/PyAnLi9kYXRhL2NoYWluYmlyZC5zcWxpdGUzJztcblxuICBpZiAoZGVwbG95bWVudElkKSByZXR1cm4gYXdhaXQgRGVuby5vcGVuS3YoKTtcblxuICBhd2FpdCBEZW5vLm1rZGlyKCcuL2RhdGEnLCB7IHJlY3Vyc2l2ZTogdHJ1ZSB9KTtcbiAgcmV0dXJuIGF3YWl0IERlbm8ub3Blbkt2KGt2UGF0aCk7XG59XG5cbmZ1bmN0aW9uIHRvQXV0aG9yKHZhbHVlOiBGb3JtRGF0YUVudHJ5VmFsdWUgfCBudWxsKTogc3RyaW5nIHtcbiAgY29uc3QgY2xlYW4gPSBTdHJpbmcodmFsdWUgPz8gJycpLnRyaW0oKS5zbGljZSgwLCAyNCk7XG4gIHJldHVybiBjbGVhbiB8fCAn5Yy/5ZCN6aOe5Y+LJztcbn1cblxuZnVuY3Rpb24gdG9Db250ZW50KHZhbHVlOiBGb3JtRGF0YUVudHJ5VmFsdWUgfCBudWxsKTogc3RyaW5nIHtcbiAgcmV0dXJuIFN0cmluZyh2YWx1ZSA/PyAnJykudHJpbSgpLnJlcGxhY2VBbGwoJ1xcclxcbicsICdcXG4nKS5zbGljZSgwLCAyODApO1xufVxuXG5mdW5jdGlvbiB2aWV3ZXJJZEZyb21SZXF1ZXN0KHJlcXVlc3Q6IFJlcXVlc3QpOiBzdHJpbmcgfCBudWxsIHtcbiAgcmV0dXJuIGdldENvb2tpZShyZXF1ZXN0LCAnY2hhaW5iaXJkX3ZpZXdlcicpO1xufVxuXG5mdW5jdGlvbiBlbnN1cmVWaWV3ZXJJZChcbiAgcmVxdWVzdDogUmVxdWVzdCxcbik6IHsgdmlld2VySWQ6IHN0cmluZzsgY29va2llPzogc3RyaW5nIH0ge1xuICBjb25zdCBleGlzdGluZyA9IHZpZXdlcklkRnJvbVJlcXVlc3QocmVxdWVzdCk7XG4gIGlmIChleGlzdGluZykgcmV0dXJuIHsgdmlld2VySWQ6IGV4aXN0aW5nIH07XG5cbiAgY29uc3Qgdmlld2VySWQgPSBjcnlwdG8ucmFuZG9tVVVJRCgpO1xuICByZXR1cm4geyB2aWV3ZXJJZCwgY29va2llOiBzZXRDb29raWUoJ2NoYWluYmlyZF92aWV3ZXInLCB2aWV3ZXJJZCkgfTtcbn1cblxuZnVuY3Rpb24gZm9ybWF0VGltZSh0aW1lc3RhbXA6IG51bWJlcik6IHN0cmluZyB7XG4gIGNvbnN0IGRpZmYgPSBEYXRlLm5vdygpIC0gdGltZXN0YW1wO1xuICBjb25zdCBtaW51dGUgPSA2MF8wMDA7XG4gIGNvbnN0IGhvdXIgPSA2MCAqIG1pbnV0ZTtcbiAgY29uc3QgZGF5ID0gMjQgKiBob3VyO1xuXG4gIGlmIChkaWZmIDwgaG91cikgcmV0dXJuIGAke01hdGgubWF4KDEsIE1hdGguZmxvb3IoZGlmZiAvIG1pbnV0ZSkpfW1gO1xuICBpZiAoZGlmZiA8IGRheSkgcmV0dXJuIGAke01hdGguZmxvb3IoZGlmZiAvIGhvdXIpfWhgO1xuICBpZiAoZGlmZiA8IDcgKiBkYXkpIHJldHVybiBgJHtNYXRoLmZsb29yKGRpZmYgLyBkYXkpfWRgO1xuXG4gIHJldHVybiBuZXcgSW50bC5EYXRlVGltZUZvcm1hdCgnemgtQ04nLCB7XG4gICAgbW9udGg6ICdzaG9ydCcsXG4gICAgZGF5OiAnbnVtZXJpYycsXG4gICAgdGltZVpvbmU6ICdBc2lhL1NoYW5naGFpJyxcbiAgfSkuZm9ybWF0KG5ldyBEYXRlKHRpbWVzdGFtcCkpO1xufVxuXG5mdW5jdGlvbiBmb3JtYXRGdWxsRGF0ZSh0aW1lc3RhbXA6IG51bWJlcik6IHN0cmluZyB7XG4gIHJldHVybiBuZXcgSW50bC5EYXRlVGltZUZvcm1hdCgnemgtQ04nLCB7XG4gICAgZGF0ZVN0eWxlOiAnbWVkaXVtJyxcbiAgICB0aW1lU3R5bGU6ICdzaG9ydCcsXG4gICAgdGltZVpvbmU6ICdBc2lhL1NoYW5naGFpJyxcbiAgfSkuZm9ybWF0KG5ldyBEYXRlKHRpbWVzdGFtcCkpO1xufVxuXG5mdW5jdGlvbiBmb3JtYXRDb3VudCh2YWx1ZTogbnVtYmVyKTogc3RyaW5nIHtcbiAgaWYgKHZhbHVlID49IDFfMDAwXzAwMCkgcmV0dXJuIGAkeyh2YWx1ZSAvIDFfMDAwXzAwMCkudG9GaXhlZCgxKX1NYDtcbiAgaWYgKHZhbHVlID49IDEwXzAwMCkgcmV0dXJuIGAkeyh2YWx1ZSAvIDEwXzAwMCkudG9GaXhlZCgxKX3kuIdgO1xuICBpZiAodmFsdWUgPj0gMV8wMDApIHJldHVybiBgJHsodmFsdWUgLyAxXzAwMCkudG9GaXhlZCgxKX1LYDtcbiAgcmV0dXJuIFN0cmluZyh2YWx1ZSk7XG59XG5cbmZ1bmN0aW9uIGhhc2h0YWdNYXRjaGVzKGNvbnRlbnQ6IHN0cmluZyk6IHN0cmluZ1tdIHtcbiAgcmV0dXJuIEFycmF5LmZyb20oY29udGVudC5tYXRjaEFsbCgvI1tcXHB7TH1cXHB7Tn1fXSsvZ3UpKS5tYXAoKG1hdGNoKSA9PlxuICAgIG1hdGNoWzBdXG4gICk7XG59XG5cbmZ1bmN0aW9uIHJlbmRlclRleHQoY29udGVudDogc3RyaW5nKTogc3RyaW5nIHtcbiAgY29uc3QgbWF0Y2hlcyA9IEFycmF5LmZyb20oY29udGVudC5tYXRjaEFsbCgvI1tcXHB7TH1cXHB7Tn1fXSsvZ3UpKTtcbiAgbGV0IGh0bWwgPSAnJztcbiAgbGV0IGN1cnNvciA9IDA7XG5cbiAgZm9yIChjb25zdCBtYXRjaCBvZiBtYXRjaGVzKSB7XG4gICAgY29uc3Qgc3RhcnQgPSBtYXRjaC5pbmRleCA/PyAwO1xuICAgIGNvbnN0IHRhZyA9IG1hdGNoWzBdO1xuICAgIGh0bWwgKz0gZXNjYXBlSHRtbChjb250ZW50LnNsaWNlKGN1cnNvciwgc3RhcnQpKS5yZXBsYWNlQWxsKCdcXG4nLCAnPGJyIC8+Jyk7XG4gICAgaHRtbCArPSBgPGEgaHJlZj1cIi9zZWFyY2g/cT0ke2VuY29kZVVSSUNvbXBvbmVudCh0YWcpfVwiPiR7XG4gICAgICBlc2NhcGVIdG1sKHRhZylcbiAgICB9PC9hPmA7XG4gICAgY3Vyc29yID0gc3RhcnQgKyB0YWcubGVuZ3RoO1xuICB9XG5cbiAgaHRtbCArPSBlc2NhcGVIdG1sKGNvbnRlbnQuc2xpY2UoY3Vyc29yKSkucmVwbGFjZUFsbCgnXFxuJywgJzxiciAvPicpO1xuICByZXR1cm4gaHRtbDtcbn1cblxuZnVuY3Rpb24gaW5pdGlhbHMoYXV0aG9yOiBzdHJpbmcpOiBzdHJpbmcge1xuICByZXR1cm4gQXJyYXkuZnJvbShhdXRob3IudHJpbSgpKS5zbGljZSgwLCAyKS5qb2luKCcnKS50b1VwcGVyQ2FzZSgpIHx8ICdDQic7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIGNyZWF0ZVR3ZWV0KFxuICBhdXRob3I6IHN0cmluZyxcbiAgY29udGVudDogc3RyaW5nLFxuICBwYXJlbnRJZDogc3RyaW5nIHwgbnVsbCxcbik6IFByb21pc2U8VHdlZXRSZWNvcmQ+IHtcbiAgY29uc3QgaWQgPSBjcnlwdG8ucmFuZG9tVVVJRCgpO1xuICBjb25zdCBjcmVhdGVkQXQgPSBEYXRlLm5vdygpO1xuICBjb25zdCBhdXRob3JTbHVnID0gYXV0aG9yVG9TbHVnKGF1dGhvcik7XG4gIGNvbnN0IHR3ZWV0OiBUd2VldFJlY29yZCA9IHtcbiAgICBpZCxcbiAgICBhdXRob3IsXG4gICAgYXV0aG9yU2x1ZyxcbiAgICBjb250ZW50LFxuICAgIHBhcmVudElkLFxuICAgIGNyZWF0ZWRBdCxcbiAgfTtcblxuICBjb25zdCBjb21taXQgPSBhd2FpdCBrdi5hdG9taWMoKVxuICAgIC5zZXQoWyd0d2VldHMnLCBpZF0sIHR3ZWV0KVxuICAgIC5zZXQoWyd0aW1lbGluZScsIGNyZWF0ZWRBdCwgaWRdLCBpZClcbiAgICAuc2V0KFsnYXV0aG9yX3RpbWVsaW5lJywgYXV0aG9yU2x1ZywgY3JlYXRlZEF0LCBpZF0sIGlkKVxuICAgIC5zZXQoXG4gICAgICBwYXJlbnRJZFxuICAgICAgICA/IFsncmVwbHlfdGltZWxpbmUnLCBjcmVhdGVkQXQsIGlkXVxuICAgICAgICA6IFsncm9vdF90aW1lbGluZScsIGNyZWF0ZWRBdCwgaWRdLFxuICAgICAgaWQsXG4gICAgKVxuICAgIC5jb21taXQoKTtcblxuICBpZiAoIWNvbW1pdC5vaykgdGhyb3cgbmV3IEVycm9yKCdGYWlsZWQgdG8gc3RvcmUgdHdlZXQnKTtcblxuICBpZiAocGFyZW50SWQpIHtcbiAgICBhd2FpdCBrdi5zZXQoWydjaGlsZHJlbicsIHBhcmVudElkLCBjcmVhdGVkQXQsIGlkXSwgaWQpO1xuICAgIGF3YWl0IHVwZGF0ZU1ldHJpYygncmVwbGllcycsIHBhcmVudElkLCAxKTtcbiAgfVxuXG4gIHJldHVybiB0d2VldDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gZ2V0VHdlZXQoaWQ6IHN0cmluZyk6IFByb21pc2U8VHdlZXRSZWNvcmQgfCBudWxsPiB7XG4gIGNvbnN0IHJlc3VsdCA9IGF3YWl0IGt2LmdldDxUd2VldFJlY29yZD4oWyd0d2VldHMnLCBpZF0pO1xuICByZXR1cm4gbm9ybWFsaXplVHdlZXQocmVzdWx0LnZhbHVlKTtcbn1cblxuYXN5bmMgZnVuY3Rpb24gbGlzdFRpbWVsaW5lKFxuICBwcmVmaXg6IERlbm8uS3ZLZXksXG4gIGxpbWl0OiBudW1iZXIsXG4pOiBQcm9taXNlPFR3ZWV0UmVjb3JkW10+IHtcbiAgY29uc3QgaWRzOiBzdHJpbmdbXSA9IFtdO1xuICBmb3IgYXdhaXQgKFxuICAgIGNvbnN0IGVudHJ5IG9mIGt2Lmxpc3Q8c3RyaW5nPih7IHByZWZpeCB9LCB7IHJldmVyc2U6IHRydWUsIGxpbWl0IH0pXG4gICkge1xuICAgIGlkcy5wdXNoKGVudHJ5LnZhbHVlKTtcbiAgfVxuXG4gIGlmICghaWRzLmxlbmd0aCkgcmV0dXJuIFtdO1xuXG4gIGNvbnN0IGVudHJpZXMgPSBhd2FpdCBQcm9taXNlLmFsbChcbiAgICBpZHMubWFwKChpZCkgPT4ga3YuZ2V0PFR3ZWV0UmVjb3JkPihbJ3R3ZWV0cycsIGlkXSkpLFxuICApO1xuICByZXR1cm4gZW50cmllcy5mbGF0TWFwKChlbnRyeSkgPT5cbiAgICBub3JtYWxpemVUd2VldChlbnRyeS52YWx1ZSkgPyBbbm9ybWFsaXplVHdlZXQoZW50cnkudmFsdWUpIV0gOiBbXVxuICApO1xufVxuXG5hc3luYyBmdW5jdGlvbiBsaXN0Q2hpbGRyZW4ocGFyZW50SWQ6IHN0cmluZyk6IFByb21pc2U8VHdlZXRSZWNvcmRbXT4ge1xuICBjb25zdCBpZHM6IHN0cmluZ1tdID0gW107XG4gIGZvciBhd2FpdCAoXG4gICAgY29uc3QgZW50cnkgb2Yga3YubGlzdDxzdHJpbmc+KHsgcHJlZml4OiBbJ2NoaWxkcmVuJywgcGFyZW50SWRdIH0pXG4gICkge1xuICAgIGlkcy5wdXNoKGVudHJ5LnZhbHVlKTtcbiAgfVxuXG4gIGlmICghaWRzLmxlbmd0aCkgcmV0dXJuIFtdO1xuICBjb25zdCBlbnRyaWVzID0gYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgaWRzLm1hcCgoaWQpID0+IGt2LmdldDxUd2VldFJlY29yZD4oWyd0d2VldHMnLCBpZF0pKSxcbiAgKTtcbiAgcmV0dXJuIGVudHJpZXMuZmxhdE1hcCgoZW50cnkpID0+XG4gICAgbm9ybWFsaXplVHdlZXQoZW50cnkudmFsdWUpID8gW25vcm1hbGl6ZVR3ZWV0KGVudHJ5LnZhbHVlKSFdIDogW11cbiAgKTtcbn1cblxuYXN5bmMgZnVuY3Rpb24gbGlzdEF1dGhvclR3ZWV0cyhcbiAgYXV0aG9yU2x1Zzogc3RyaW5nLFxuICBsaW1pdDogbnVtYmVyLFxuKTogUHJvbWlzZTxUd2VldFJlY29yZFtdPiB7XG4gIHJldHVybiBhd2FpdCBsaXN0VGltZWxpbmUoWydhdXRob3JfdGltZWxpbmUnLCBhdXRob3JTbHVnXSwgbGltaXQpO1xufVxuXG5hc3luYyBmdW5jdGlvbiBsaXN0Qm9va21hcmtlZFR3ZWV0cyhcbiAgdmlld2VySWQ6IHN0cmluZyxcbiAgbGltaXQ6IG51bWJlcixcbik6IFByb21pc2U8VHdlZXRSZWNvcmRbXT4ge1xuICBjb25zdCBib29rbWFya3M6IEFycmF5PHsgaWQ6IHN0cmluZzsgdHM6IG51bWJlciB9PiA9IFtdO1xuICBmb3IgYXdhaXQgKFxuICAgIGNvbnN0IGVudHJ5IG9mIGt2Lmxpc3Q8bnVtYmVyPih7IHByZWZpeDogWyd2aWV3ZXJfYm9va21hcmtzJywgdmlld2VySWRdIH0pXG4gICkge1xuICAgIGNvbnN0IGlkID0gU3RyaW5nKGVudHJ5LmtleVsyXSk7XG4gICAgYm9va21hcmtzLnB1c2goeyBpZCwgdHM6IGVudHJ5LnZhbHVlID8/IDAgfSk7XG4gIH1cblxuICBib29rbWFya3Muc29ydCgoYSwgYikgPT4gYi50cyAtIGEudHMpO1xuICBjb25zdCBpZHMgPSBib29rbWFya3Muc2xpY2UoMCwgbGltaXQpLm1hcCgoaXRlbSkgPT4gaXRlbS5pZCk7XG4gIGlmICghaWRzLmxlbmd0aCkgcmV0dXJuIFtdO1xuXG4gIGNvbnN0IGVudHJpZXMgPSBhd2FpdCBQcm9taXNlLmFsbChcbiAgICBpZHMubWFwKChpZCkgPT4ga3YuZ2V0PFR3ZWV0UmVjb3JkPihbJ3R3ZWV0cycsIGlkXSkpLFxuICApO1xuICByZXR1cm4gZW50cmllcy5mbGF0TWFwKChlbnRyeSkgPT5cbiAgICBub3JtYWxpemVUd2VldChlbnRyeS52YWx1ZSkgPyBbbm9ybWFsaXplVHdlZXQoZW50cnkudmFsdWUpIV0gOiBbXVxuICApO1xufVxuXG5hc3luYyBmdW5jdGlvbiBnZXRBbmNlc3RvckNoYWluKHR3ZWV0OiBUd2VldFJlY29yZCk6IFByb21pc2U8VHdlZXRSZWNvcmRbXT4ge1xuICBjb25zdCBjaGFpbjogVHdlZXRSZWNvcmRbXSA9IFtdO1xuICBsZXQgY3VycmVudCA9IHR3ZWV0O1xuXG4gIHdoaWxlIChjdXJyZW50LnBhcmVudElkKSB7XG4gICAgY29uc3QgcGFyZW50ID0gYXdhaXQgZ2V0VHdlZXQoY3VycmVudC5wYXJlbnRJZCk7XG4gICAgaWYgKCFwYXJlbnQpIGJyZWFrO1xuICAgIGNoYWluLnVuc2hpZnQocGFyZW50KTtcbiAgICBjdXJyZW50ID0gcGFyZW50O1xuICB9XG5cbiAgcmV0dXJuIGNoYWluO1xufVxuXG5hc3luYyBmdW5jdGlvbiBidWlsZFRocmVhZE5vZGUoXG4gIHR3ZWV0OiBUd2VldFJlY29yZCxcbiAgdmlld2VySWQ6IHN0cmluZyB8IG51bGwsXG4pOiBQcm9taXNlPFRocmVhZE5vZGU+IHtcbiAgY29uc3QgY2hpbGRyZW4gPSBhd2FpdCBsaXN0Q2hpbGRyZW4odHdlZXQuaWQpO1xuICBjb25zdCBjaGlsZEJ1bmRsZXMgPSBhd2FpdCBoeWRyYXRlVHdlZXRzKGNoaWxkcmVuLCB2aWV3ZXJJZCk7XG4gIGNvbnN0IG5vZGVzOiBUaHJlYWROb2RlW10gPSBbXTtcblxuICBmb3IgKGNvbnN0IGJ1bmRsZSBvZiBjaGlsZEJ1bmRsZXMpIHtcbiAgICBub2Rlcy5wdXNoKGF3YWl0IGJ1aWxkVGhyZWFkTm9kZShidW5kbGUudHdlZXQsIHZpZXdlcklkKSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGJ1bmRsZTogKGF3YWl0IGh5ZHJhdGVUd2VldHMoW3R3ZWV0XSwgdmlld2VySWQpKVswXSxcbiAgICBjaGlsZHJlbjogbm9kZXMsXG4gIH07XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHVwZGF0ZU1ldHJpYyhcbiAgbWV0cmljOiBNZXRyaWNOYW1lLFxuICB0d2VldElkOiBzdHJpbmcsXG4gIGRlbHRhOiBudW1iZXIsXG4pOiBQcm9taXNlPG51bWJlcj4ge1xuICBjb25zdCBrZXkgPSBbJ21ldHJpY3MnLCBtZXRyaWMsIHR3ZWV0SWRdIGFzIGNvbnN0O1xuXG4gIHdoaWxlICh0cnVlKSB7XG4gICAgY29uc3QgY3VycmVudCA9IGF3YWl0IGt2LmdldDxudW1iZXI+KGtleSk7XG4gICAgY29uc3QgbmV4dCA9IE1hdGgubWF4KDAsIChjdXJyZW50LnZhbHVlID8/IDApICsgZGVsdGEpO1xuICAgIGNvbnN0IGNvbW1pdCA9IGF3YWl0IGt2LmF0b21pYygpLmNoZWNrKGN1cnJlbnQpLnNldChrZXksIG5leHQpLmNvbW1pdCgpO1xuICAgIGlmIChjb21taXQub2spIHJldHVybiBuZXh0O1xuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHRvZ2dsZUVuZ2FnZW1lbnQoXG4gIHR3ZWV0SWQ6IHN0cmluZyxcbiAgZW5nYWdlbWVudDogRW5nYWdlbWVudE5hbWUsXG4gIHZpZXdlcklkOiBzdHJpbmcsXG4pOiBQcm9taXNlPGJvb2xlYW4+IHtcbiAgY29uc3QgbWV0cmljID0gZW5nYWdlbWVudCA9PT0gJ2xpa2UnXG4gICAgPyAnbGlrZXMnXG4gICAgOiBlbmdhZ2VtZW50ID09PSAncmVwb3N0J1xuICAgID8gJ3JlcG9zdHMnXG4gICAgOiAnYm9va21hcmtzJztcbiAgY29uc3QgZW5nYWdlbWVudEtleSA9IFsnZW5nYWdlbWVudCcsIGVuZ2FnZW1lbnQsIHR3ZWV0SWQsIHZpZXdlcklkXSBhcyBjb25zdDtcbiAgY29uc3QgbWV0cmljS2V5ID0gWydtZXRyaWNzJywgbWV0cmljLCB0d2VldElkXSBhcyBjb25zdDtcbiAgY29uc3QgYm9va21hcmtLZXkgPSBbJ3ZpZXdlcl9ib29rbWFya3MnLCB2aWV3ZXJJZCwgdHdlZXRJZF0gYXMgY29uc3Q7XG5cbiAgd2hpbGUgKHRydWUpIHtcbiAgICBjb25zdCBlbnRyaWVzID0gYXdhaXQgUHJvbWlzZS5hbGwoW1xuICAgICAga3YuZ2V0PG51bWJlcj4oZW5nYWdlbWVudEtleSksXG4gICAgICBrdi5nZXQ8bnVtYmVyPihtZXRyaWNLZXkpLFxuICAgICAga3YuZ2V0PG51bWJlcj4oYm9va21hcmtLZXkpLFxuICAgIF0pO1xuICAgIGNvbnN0IFtlbmdhZ2VtZW50RW50cnksIG1ldHJpY0VudHJ5XSA9IGVudHJpZXM7XG4gICAgY29uc3QgaXNBY3RpdmUgPSBCb29sZWFuKGVuZ2FnZW1lbnRFbnRyeS52YWx1ZSk7XG4gICAgY29uc3QgbmV4dENvdW50ID0gTWF0aC5tYXgoXG4gICAgICAwLFxuICAgICAgKG1ldHJpY0VudHJ5LnZhbHVlID8/IDApICsgKGlzQWN0aXZlID8gLTEgOiAxKSxcbiAgICApO1xuXG4gICAgY29uc3QgYXRvbWljID0ga3YuYXRvbWljKClcbiAgICAgIC5jaGVjayhlbmdhZ2VtZW50RW50cnkpXG4gICAgICAuY2hlY2sobWV0cmljRW50cnkpXG4gICAgICAuc2V0KG1ldHJpY0tleSwgbmV4dENvdW50KTtcblxuICAgIGlmIChpc0FjdGl2ZSkge1xuICAgICAgYXRvbWljLmRlbGV0ZShlbmdhZ2VtZW50S2V5KTtcbiAgICAgIGlmIChlbmdhZ2VtZW50ID09PSAnYm9va21hcmsnKSBhdG9taWMuZGVsZXRlKGJvb2ttYXJrS2V5KTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgdHMgPSBEYXRlLm5vdygpO1xuICAgICAgYXRvbWljLnNldChlbmdhZ2VtZW50S2V5LCB0cyk7XG4gICAgICBpZiAoZW5nYWdlbWVudCA9PT0gJ2Jvb2ttYXJrJykgYXRvbWljLnNldChib29rbWFya0tleSwgdHMpO1xuICAgIH1cblxuICAgIGNvbnN0IGNvbW1pdCA9IGF3YWl0IGF0b21pYy5jb21taXQoKTtcbiAgICBpZiAoY29tbWl0Lm9rKSByZXR1cm4gIWlzQWN0aXZlO1xuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIGh5ZHJhdGVUd2VldHMoXG4gIHR3ZWV0czogVHdlZXRSZWNvcmRbXSxcbiAgdmlld2VySWQ6IHN0cmluZyB8IG51bGwsXG4pOiBQcm9taXNlPFR3ZWV0QnVuZGxlW10+IHtcbiAgaWYgKCF0d2VldHMubGVuZ3RoKSByZXR1cm4gW107XG5cbiAgY29uc3QgcGFyZW50SWRzID0gW1xuICAgIC4uLm5ldyBTZXQoXG4gICAgICB0d2VldHMuZmxhdE1hcCgodHdlZXQpID0+IHR3ZWV0LnBhcmVudElkID8gW3R3ZWV0LnBhcmVudElkXSA6IFtdKSxcbiAgICApLFxuICBdO1xuICBjb25zdCBwYXJlbnRFbnRyaWVzID0gcGFyZW50SWRzLmxlbmd0aFxuICAgID8gYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBwYXJlbnRJZHMubWFwKChpZCkgPT4ga3YuZ2V0PFR3ZWV0UmVjb3JkPihbJ3R3ZWV0cycsIGlkXSkpLFxuICAgIClcbiAgICA6IFtdO1xuICBjb25zdCBwYXJlbnRNYXAgPSBuZXcgTWFwPHN0cmluZywgVHdlZXRSZWNvcmQ+KCk7XG4gIHBhcmVudEVudHJpZXMuZm9yRWFjaCgoZW50cnksIGluZGV4KSA9PiB7XG4gICAgY29uc3QgcGFyZW50ID0gbm9ybWFsaXplVHdlZXQoZW50cnkudmFsdWUpO1xuICAgIGlmIChwYXJlbnQpIHBhcmVudE1hcC5zZXQocGFyZW50SWRzW2luZGV4XSwgcGFyZW50KTtcbiAgfSk7XG5cbiAgY29uc3QgbWV0cmljS2V5cyA9IHR3ZWV0cy5mbGF0TWFwKCh0d2VldCkgPT5cbiAgICBtZXRyaWNPcmRlci5tYXAoKG1ldHJpYykgPT4gWydtZXRyaWNzJywgbWV0cmljLCB0d2VldC5pZF0gYXMgY29uc3QpXG4gICk7XG4gIGNvbnN0IG1ldHJpY0VudHJpZXMgPSBtZXRyaWNLZXlzLmxlbmd0aFxuICAgID8gYXdhaXQgUHJvbWlzZS5hbGwobWV0cmljS2V5cy5tYXAoKGtleSkgPT4ga3YuZ2V0PG51bWJlcj4oa2V5KSkpXG4gICAgOiBbXTtcblxuICBjb25zdCB2aWV3ZXJLZXlzID0gdmlld2VySWRcbiAgICA/IHR3ZWV0cy5mbGF0TWFwKCh0d2VldCkgPT5cbiAgICAgIGVuZ2FnZW1lbnRPcmRlci5tYXAoKGVuZ2FnZW1lbnQpID0+XG4gICAgICAgIFsnZW5nYWdlbWVudCcsIGVuZ2FnZW1lbnQsIHR3ZWV0LmlkLCB2aWV3ZXJJZF0gYXMgY29uc3RcbiAgICAgIClcbiAgICApXG4gICAgOiBbXTtcbiAgY29uc3Qgdmlld2VyRW50cmllcyA9IHZpZXdlcktleXMubGVuZ3RoXG4gICAgPyBhd2FpdCBQcm9taXNlLmFsbCh2aWV3ZXJLZXlzLm1hcCgoa2V5KSA9PiBrdi5nZXQ8bnVtYmVyPihrZXkpKSlcbiAgICA6IFtdO1xuXG4gIHJldHVybiB0d2VldHMubWFwKCh0d2VldCwgaW5kZXgpID0+IHtcbiAgICBjb25zdCBtZXRyaWNzID0ge1xuICAgICAgcmVwbGllczogbWV0cmljRW50cmllc1tpbmRleCAqIDQgKyAwXT8udmFsdWUgPz8gMCxcbiAgICAgIGxpa2VzOiBtZXRyaWNFbnRyaWVzW2luZGV4ICogNCArIDFdPy52YWx1ZSA/PyAwLFxuICAgICAgcmVwb3N0czogbWV0cmljRW50cmllc1tpbmRleCAqIDQgKyAyXT8udmFsdWUgPz8gMCxcbiAgICAgIGJvb2ttYXJrczogbWV0cmljRW50cmllc1tpbmRleCAqIDQgKyAzXT8udmFsdWUgPz8gMCxcbiAgICB9O1xuXG4gICAgY29uc3Qgdmlld2VyT2Zmc2V0ID0gaW5kZXggKiAzO1xuICAgIGNvbnN0IHZpZXdlciA9IHtcbiAgICAgIGxpa2U6IHZpZXdlcklkID8gQm9vbGVhbih2aWV3ZXJFbnRyaWVzW3ZpZXdlck9mZnNldCArIDBdPy52YWx1ZSkgOiBmYWxzZSxcbiAgICAgIHJlcG9zdDogdmlld2VySWRcbiAgICAgICAgPyBCb29sZWFuKHZpZXdlckVudHJpZXNbdmlld2VyT2Zmc2V0ICsgMV0/LnZhbHVlKVxuICAgICAgICA6IGZhbHNlLFxuICAgICAgYm9va21hcms6IHZpZXdlcklkXG4gICAgICAgID8gQm9vbGVhbih2aWV3ZXJFbnRyaWVzW3ZpZXdlck9mZnNldCArIDJdPy52YWx1ZSlcbiAgICAgICAgOiBmYWxzZSxcbiAgICB9O1xuXG4gICAgcmV0dXJuIHtcbiAgICAgIHR3ZWV0LFxuICAgICAgbWV0cmljcyxcbiAgICAgIHZpZXdlcixcbiAgICAgIHBhcmVudDogdHdlZXQucGFyZW50SWQgPyBwYXJlbnRNYXAuZ2V0KHR3ZWV0LnBhcmVudElkKSA/PyBudWxsIDogbnVsbCxcbiAgICB9O1xuICB9KTtcbn1cblxuYXN5bmMgZnVuY3Rpb24gc2VhcmNoVGltZWxpbmUoXG4gIHF1ZXJ5OiBzdHJpbmcsXG4gIGxpbWl0OiBudW1iZXIsXG4pOiBQcm9taXNlPFR3ZWV0UmVjb3JkW10+IHtcbiAgY29uc3QgZmVlZCA9IGF3YWl0IGxpc3RUaW1lbGluZShbJ3RpbWVsaW5lJ10sIDE4MCk7XG4gIGNvbnN0IGxvd2VyZWQgPSBxdWVyeS50cmltKCkudG9Mb3dlckNhc2UoKTtcblxuICByZXR1cm4gZmVlZC5maWx0ZXIoKHR3ZWV0KSA9PiB7XG4gICAgY29uc3QgaGF5c3RhY2sgPSBgJHt0d2VldC5hdXRob3J9ICR7dHdlZXQuY29udGVudH0gIyR7XG4gICAgICBoYXNodGFnTWF0Y2hlcyh0d2VldC5jb250ZW50KS5qb2luKCcgJylcbiAgICB9YC50b0xvd2VyQ2FzZSgpO1xuICAgIHJldHVybiBoYXlzdGFjay5pbmNsdWRlcyhsb3dlcmVkKTtcbiAgfSkuc2xpY2UoMCwgbGltaXQpO1xufVxuXG5hc3luYyBmdW5jdGlvbiBjb2xsZWN0VHJlbmRzKCk6IFByb21pc2U8VHJlbmRJdGVtW10+IHtcbiAgY29uc3QgcmVjZW50ID0gYXdhaXQgbGlzdFRpbWVsaW5lKFsndGltZWxpbmUnXSwgMTIwKTtcbiAgY29uc3QgdGFnQ291bnRzID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcbiAgY29uc3QgYXV0aG9yQ291bnRzID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBmb3IgKGNvbnN0IHR3ZWV0IG9mIHJlY2VudCkge1xuICAgIGF1dGhvckNvdW50cy5zZXQoXG4gICAgICB0d2VldC5hdXRob3JTbHVnLFxuICAgICAgKGF1dGhvckNvdW50cy5nZXQodHdlZXQuYXV0aG9yU2x1ZykgPz8gMCkgKyAxLFxuICAgICk7XG4gICAgZm9yIChjb25zdCB0YWcgb2YgaGFzaHRhZ01hdGNoZXModHdlZXQuY29udGVudCkpIHtcbiAgICAgIHRhZ0NvdW50cy5zZXQodGFnLCAodGFnQ291bnRzLmdldCh0YWcpID8/IDApICsgMSk7XG4gICAgfVxuICB9XG5cbiAgY29uc3QgdGFncyA9IFsuLi50YWdDb3VudHMuZW50cmllcygpXVxuICAgIC5zb3J0KChhLCBiKSA9PiBiWzFdIC0gYVsxXSlcbiAgICAuc2xpY2UoMCwgMylcbiAgICAubWFwKChbbGFiZWwsIGNvdW50XSkgPT4gKHtcbiAgICAgIGxhYmVsLFxuICAgICAgY291bnQsXG4gICAgICBocmVmOiBgL3NlYXJjaD9xPSR7ZW5jb2RlVVJJQ29tcG9uZW50KGxhYmVsKX1gLFxuICAgIH0pKTtcblxuICBpZiAodGFncy5sZW5ndGggPj0gMykgcmV0dXJuIHRhZ3M7XG5cbiAgY29uc3QgYXV0aG9ycyA9IHJlY2VudC5yZWR1Y2U8VHJlbmRJdGVtW10+KChpdGVtcywgdHdlZXQpID0+IHtcbiAgICBpZiAoaXRlbXMuZmluZCgoaXRlbSkgPT4gaXRlbS5sYWJlbCA9PT0gYEAke3R3ZWV0LmF1dGhvcn1gKSkgcmV0dXJuIGl0ZW1zO1xuICAgIGl0ZW1zLnB1c2goe1xuICAgICAgbGFiZWw6IGBAJHt0d2VldC5hdXRob3J9YCxcbiAgICAgIGNvdW50OiBhdXRob3JDb3VudHMuZ2V0KHR3ZWV0LmF1dGhvclNsdWcpID8/IDEsXG4gICAgICBocmVmOiBgL3UvJHtlbmNvZGVVUklDb21wb25lbnQodHdlZXQuYXV0aG9yU2x1Zyl9YCxcbiAgICB9KTtcbiAgICByZXR1cm4gaXRlbXM7XG4gIH0sIFtdKTtcblxuICByZXR1cm4gWy4uLnRhZ3MsIC4uLmF1dGhvcnNdLnNsaWNlKDAsIDUpO1xufVxuXG5mdW5jdGlvbiBjdXJyZW50UGF0aChyZXF1ZXN0OiBSZXF1ZXN0KTogc3RyaW5nIHtcbiAgY29uc3QgdXJsID0gbmV3IFVSTChyZXF1ZXN0LnVybCk7XG4gIHJldHVybiBgJHt1cmwucGF0aG5hbWV9JHt1cmwuc2VhcmNofWA7XG59XG5cbmZ1bmN0aW9uIHJlbmRlck5hdihwYXRobmFtZTogc3RyaW5nLCBhdXRob3I6IHN0cmluZyk6IHN0cmluZyB7XG4gIGNvbnN0IGl0ZW1zID0gW1xuICAgIHsgaHJlZjogJy8nLCBsYWJlbDogJ+S4u+mhtScsIGljb246ICfijIInLCBhY3RpdmU6IHBhdGhuYW1lID09PSAnLycgfSxcbiAgICB7XG4gICAgICBocmVmOiAnL2V4cGxvcmUnLFxuICAgICAgbGFiZWw6ICfmjqLntKInLFxuICAgICAgaWNvbjogJyMnLFxuICAgICAgYWN0aXZlOiBwYXRobmFtZSA9PT0gJy9leHBsb3JlJyB8fCBwYXRobmFtZSA9PT0gJy9zZWFyY2gnLFxuICAgIH0sXG4gICAge1xuICAgICAgaHJlZjogJy8/dGFiPXRocmVhZHMnLFxuICAgICAgbGFiZWw6ICfnur/nqIsnLFxuICAgICAgaWNvbjogJ+KLricsXG4gICAgICBhY3RpdmU6IHBhdGhuYW1lID09PSAnLycsXG4gICAgfSxcbiAgICB7XG4gICAgICBocmVmOiAnL2Jvb2ttYXJrcycsXG4gICAgICBsYWJlbDogJ+S5puetvicsXG4gICAgICBpY29uOiAn4pymJyxcbiAgICAgIGFjdGl2ZTogcGF0aG5hbWUgPT09ICcvYm9va21hcmtzJyxcbiAgICB9LFxuICBdO1xuXG4gIHJldHVybiBgXG4gICAgPGFzaWRlIGNsYXNzPVwibGVmdC1yYWlsXCI+XG4gICAgICA8ZGl2IGNsYXNzPVwicmFpbC1zdGlja3lcIj5cbiAgICAgICAgPGEgaHJlZj1cIi9cIiBjbGFzcz1cImJyYW5kXCIgYXJpYS1sYWJlbD1cIiR7ZXNjYXBlSHRtbChhcHBUaXRsZSl9XCI+Y2I8L2E+XG4gICAgICAgIDxuYXYgY2xhc3M9XCJuYXYtbGlzdFwiPlxuICAgICAgICAgICR7XG4gICAgaXRlbXMubWFwKChpdGVtKSA9PiBgXG4gICAgICAgICAgICA8YSBjbGFzcz1cIm5hdi1saW5rICR7XG4gICAgICBpdGVtLmFjdGl2ZSA/ICdhY3RpdmUnIDogJydcbiAgICB9XCIgaHJlZj1cIiR7aXRlbS5ocmVmfVwiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cIm5hdi1pY29uXCI+JHtpdGVtLmljb259PC9zcGFuPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cIm5hdi1sYWJlbFwiPiR7aXRlbS5sYWJlbH08L3NwYW4+XG4gICAgICAgICAgICA8L2E+XG4gICAgICAgICAgYCkuam9pbignJylcbiAgfVxuICAgICAgICA8L25hdj5cbiAgICAgICAgPGEgY2xhc3M9XCJjb21wb3NlLWJ1dHRvblwiIGhyZWY9XCIjY29tcG9zZXJcIj5cbiAgICAgICAgICA8c3Bhbj7vvIs8L3NwYW4+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJjb21wb3NlLWxhYmVsXCI+5Y+R5biWPC9zcGFuPlxuICAgICAgICA8L2E+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJpZGVudGl0eS1jYXJkXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImF2YXRhclwiPiR7ZXNjYXBlSHRtbChpbml0aWFscyhhdXRob3IgfHwgJ+WMv+WQjScpKX08L2Rpdj5cbiAgICAgICAgICA8c3Ryb25nPiR7ZXNjYXBlSHRtbChhdXRob3IgfHwgJ+WMv+WQjemjnuWPiycpfTwvc3Ryb25nPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0aW55LWxhYmVsXCI+5peg6ZyA55m75b2V77yM5ZCN5a2X5Y+q5Lya5L+d5a2Y5Zyo5L2g55qE5rWP6KeI5Zmo6YeM44CCPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInN1YnRsZVwiPuaKiuiuqOiuuumTvuS4gOi3r+aOpeS4i+WOu++8jOavlOWNleadoeaXtumXtOe6v+abtOmHjeimgeOAgjwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIDwvYXNpZGU+XG4gIGA7XG59XG5cbmZ1bmN0aW9uIHJlbmRlclNlYXJjaEJveChxdWVyeTogc3RyaW5nKTogc3RyaW5nIHtcbiAgcmV0dXJuIGBcbiAgICA8Zm9ybSBjbGFzcz1cInNlYXJjaC1mb3JtXCIgbWV0aG9kPVwiZ2V0XCIgYWN0aW9uPVwiL3NlYXJjaFwiPlxuICAgICAgPGxhYmVsIGNsYXNzPVwic2VhcmNoLXNoZWxsXCI+XG4gICAgICAgIDxzcGFuPuKMlTwvc3Bhbj5cbiAgICAgICAgPGlucHV0IG5hbWU9XCJxXCIgdmFsdWU9XCIke1xuICAgIGVzY2FwZUh0bWwocXVlcnkpXG4gIH1cIiBwbGFjZWhvbGRlcj1cIuaQnOe0ouaOqOaWh+OAgeS9nOiAheOAgeivnemimFwiIC8+XG4gICAgICA8L2xhYmVsPlxuICAgIDwvZm9ybT5cbiAgYDtcbn1cblxuZnVuY3Rpb24gcmVuZGVyUmlnaHRSYWlsKFxuICBxdWVyeTogc3RyaW5nLFxuICB0cmVuZHM6IFRyZW5kSXRlbVtdLFxuICBhY3RpdmVBdXRob3JzOiBUd2VldFJlY29yZFtdLFxuKTogc3RyaW5nIHtcbiAgY29uc3QgYXV0aG9yUm93cyA9IGFjdGl2ZUF1dGhvcnMuc2xpY2UoMCwgMykubWFwKCh0d2VldCkgPT4gYFxuICAgIDxhIGNsYXNzPVwic2lkZS1yb3dcIiBocmVmPVwiL3UvJHtlbmNvZGVVUklDb21wb25lbnQodHdlZXQuYXV0aG9yU2x1Zyl9XCI+XG4gICAgICA8c3Ryb25nPkAke2VzY2FwZUh0bWwodHdlZXQuYXV0aG9yKX08L3N0cm9uZz5cbiAgICAgIDxzcGFuIGNsYXNzPVwidGlueS1sYWJlbFwiPuacgOi/kei/mOWcqOaOpem+mSDCtyAke1xuICAgIGVzY2FwZUh0bWwoZm9ybWF0VGltZSh0d2VldC5jcmVhdGVkQXQpKVxuICB9PC9zcGFuPlxuICAgIDwvYT5cbiAgYCkuam9pbignJyk7XG5cbiAgcmV0dXJuIGBcbiAgICA8YXNpZGUgY2xhc3M9XCJyaWdodC1yYWlsXCI+XG4gICAgICA8ZGl2IGNsYXNzPVwicmFpbC1zdGlja3lcIj5cbiAgICAgICAgJHtyZW5kZXJTZWFyY2hCb3gocXVlcnkpfVxuICAgICAgICA8c2VjdGlvbiBjbGFzcz1cInNpZGUtY2FyZFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzaWRlLWNhcmQtaGVhZGVyXCI+XG4gICAgICAgICAgICA8aDM+6LaL5Yq/PC9oMz5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic2lkZS1jYXJkLWJvZHlcIj5cbiAgICAgICAgICAgICR7XG4gICAgdHJlbmRzLmxlbmd0aFxuICAgICAgPyB0cmVuZHMubWFwKCh0cmVuZCkgPT4gYFxuICAgICAgICAgIDxhIGNsYXNzPVwic2lkZS1yb3dcIiBocmVmPVwiJHt0cmVuZC5ocmVmfVwiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ0aW55LWxhYmVsXCI+5q2j5Zyo6K6o6K66PC9zcGFuPlxuICAgICAgICAgICAgPHN0cm9uZz4ke2VzY2FwZUh0bWwodHJlbmQubGFiZWwpfTwvc3Ryb25nPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ0aW55LWxhYmVsXCI+JHtcbiAgICAgICAgZXNjYXBlSHRtbChmb3JtYXRDb3VudCh0cmVuZC5jb3VudCkpXG4gICAgICB9IOadoeebuOWFs+WGheWuuTwvc3Bhbj5cbiAgICAgICAgICA8L2E+XG4gICAgICAgIGApLmpvaW4oJycpXG4gICAgICA6IGBcbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic2lkZS1yb3dcIj5cbiAgICAgICAgICAgIDxzdHJvbmc+I2NoYWluYmlyZDwvc3Ryb25nPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ0aW55LWxhYmVsXCI+5Y+R5Yeg5p2h5bim6K+d6aKY55qE5o6o5paH77yM6L+Z6YeM5bCx5Lya5byA5aeL5rua5Yqo6LW35p2l44CCPC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICBgXG4gIH1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9zZWN0aW9uPlxuICAgICAgICA8c2VjdGlvbiBjbGFzcz1cInNpZGUtY2FyZFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzaWRlLWNhcmQtaGVhZGVyXCI+XG4gICAgICAgICAgICA8aDM+5YC85b6X5Liy5qW855qE5Lq6PC9oMz5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic2lkZS1jYXJkLWJvZHlcIj4ke1xuICAgIGF1dGhvclJvd3MgfHwgYFxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInNpZGUtcm93XCI+XG4gICAgICAgICAgICAgIDxzdHJvbmc+6L+Y5rKh5pyJ5rS76LeD5L2c6ICFPC9zdHJvbmc+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwidGlueS1sYWJlbFwiPuWFiOS7juS9oOeahOesrOS4gOadoemTvuW8gOWni+OAgjwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIGBcbiAgfTwvZGl2PlxuICAgICAgICA8L3NlY3Rpb24+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJmb290ZXItbm90ZVwiPlxuICAgICAgICAgIOWPguiAgyBUd2l0dGVyL1gg55qE5LiJ5qCP5L+h5oGv5rWB57uT5p6E6YeN5YGa77yM5L2G5L+d55WZ5Yy/5ZCN5ZKM6ZO+54q25Zue5aSN5L2c5Li65qC45b+D546p5rOV44CCXG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgPC9hc2lkZT5cbiAgYDtcbn1cblxuZnVuY3Rpb24gcmVuZGVySGVhZGVyKFxuICB0aXRsZTogc3RyaW5nLFxuICBzdWJ0aXRsZTogc3RyaW5nLFxuICByaWdodExhYmVsID0gJycsXG4pOiBzdHJpbmcge1xuICByZXR1cm4gYFxuICAgIDxoZWFkZXIgY2xhc3M9XCJoZWFkZXItYmFyXCI+XG4gICAgICA8ZGl2IGNsYXNzPVwiaGVhZGVyLXRpdGxlXCI+XG4gICAgICAgIDxoMT4ke2VzY2FwZUh0bWwodGl0bGUpfTwvaDE+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwidGlueS1sYWJlbFwiPiR7ZXNjYXBlSHRtbChzdWJ0aXRsZSl9PC9zcGFuPlxuICAgICAgPC9kaXY+XG4gICAgICAke1xuICAgIHJpZ2h0TGFiZWxcbiAgICAgID8gYDxzcGFuIGNsYXNzPVwidGlueS1sYWJlbFwiPiR7ZXNjYXBlSHRtbChyaWdodExhYmVsKX08L3NwYW4+YFxuICAgICAgOiAnJ1xuICB9XG4gICAgPC9oZWFkZXI+XG4gIGA7XG59XG5cbmZ1bmN0aW9uIHJlbmRlclRhYnMoYWN0aXZlVGFiOiBzdHJpbmcpOiBzdHJpbmcge1xuICBjb25zdCB0YWJzID0gW1xuICAgIHsgaHJlZjogJy8/dGFiPWZvci15b3UnLCBsYWJlbDogJ0ZvciB5b3UnLCBrZXk6ICdmb3IteW91JyB9LFxuICAgIHsgaHJlZjogJy8/dGFiPXRocmVhZHMnLCBsYWJlbDogJ1RocmVhZHMnLCBrZXk6ICd0aHJlYWRzJyB9LFxuICAgIHsgaHJlZjogJy8/dGFiPXJlcGxpZXMnLCBsYWJlbDogJ1JlcGxpZXMnLCBrZXk6ICdyZXBsaWVzJyB9LFxuICBdO1xuXG4gIHJldHVybiBgXG4gICAgPGRpdiBjbGFzcz1cInRhYnNcIj5cbiAgICAgICR7XG4gICAgdGFicy5tYXAoKHRhYikgPT4gYFxuICAgICAgICA8YSBjbGFzcz1cInRhYiAke1xuICAgICAgYWN0aXZlVGFiID09PSB0YWIua2V5ID8gJ2FjdGl2ZScgOiAnJ1xuICAgIH1cIiBocmVmPVwiJHt0YWIuaHJlZn1cIj5cbiAgICAgICAgICAke3RhYi5sYWJlbH1cbiAgICAgICAgPC9hPlxuICAgICAgYCkuam9pbignJylcbiAgfVxuICAgIDwvZGl2PlxuICBgO1xufVxuXG5mdW5jdGlvbiByZW5kZXJDb21wb3NlcihvcHRpb25zOiB7XG4gIGFjdGlvbjogc3RyaW5nO1xuICB0aXRsZTogc3RyaW5nO1xuICBkZWZhdWx0QXV0aG9yOiBzdHJpbmc7XG4gIHN1Ym1pdExhYmVsOiBzdHJpbmc7XG4gIHBsYWNlaG9sZGVyOiBzdHJpbmc7XG4gIHJlZGlyZWN0VG86IHN0cmluZztcbn0pIHtcbiAgcmV0dXJuIGBcbiAgICA8Zm9ybSBpZD1cImNvbXBvc2VyXCIgY2xhc3M9XCJjb21wb3NlclwiIG1ldGhvZD1cInBvc3RcIiBhY3Rpb249XCIke1xuICAgIGVzY2FwZUh0bWwob3B0aW9ucy5hY3Rpb24pXG4gIH1cIiBkYXRhLWNvbXBvc2VyPlxuICAgICAgPGRpdiBjbGFzcz1cImF2YXRhclwiPiR7XG4gICAgZXNjYXBlSHRtbChpbml0aWFscyhvcHRpb25zLmRlZmF1bHRBdXRob3IgfHwgJ+WMv+WQjScpKVxuICB9PC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwiY29tcG9zZXItYm9keVwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiY29tcG9zZXItaGVhZFwiPlxuICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgY2xhc3M9XCJuYW1lLWlucHV0XCJcbiAgICAgICAgICAgIG5hbWU9XCJhdXRob3JcIlxuICAgICAgICAgICAgdmFsdWU9XCIke2VzY2FwZUh0bWwob3B0aW9ucy5kZWZhdWx0QXV0aG9yKX1cIlxuICAgICAgICAgICAgbWF4bGVuZ3RoPVwiMjRcIlxuICAgICAgICAgICAgcGxhY2Vob2xkZXI9XCLotbfkuKrlkI3lrZfvvIzpu5jorqTljL/lkI1cIlxuICAgICAgICAgIC8+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJjaGlwXCI+JHtlc2NhcGVIdG1sKG9wdGlvbnMudGl0bGUpfTwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxpbnB1dCB0eXBlPVwiaGlkZGVuXCIgbmFtZT1cInJlZGlyZWN0VG9cIiB2YWx1ZT1cIiR7XG4gICAgZXNjYXBlSHRtbChvcHRpb25zLnJlZGlyZWN0VG8pXG4gIH1cIiAvPlxuICAgICAgICA8dGV4dGFyZWFcbiAgICAgICAgICBuYW1lPVwiY29udGVudFwiXG4gICAgICAgICAgbWF4bGVuZ3RoPVwiMjgwXCJcbiAgICAgICAgICBwbGFjZWhvbGRlcj1cIiR7ZXNjYXBlSHRtbChvcHRpb25zLnBsYWNlaG9sZGVyKX1cIlxuICAgICAgICAgIHJlcXVpcmVkXG4gICAgICAgID48L3RleHRhcmVhPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiY29tcG9zZXItdG9vbGJhclwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJjb21wb3Nlci10b29sc1wiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ0b29sLWRvdFwiPiM8L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cInRvb2wtZG90XCI+4oazPC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ0b29sLWRvdFwiPuKXjjwvc3Bhbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiY29tcG9zZXItbWV0YVwiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJjb3VudGVyXCIgZGF0YS1jb3VudGVyPjwvc3Bhbj5cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJwcmltYXJ5LWJ1dHRvblwiIHR5cGU9XCJzdWJtaXRcIj4ke1xuICAgIGVzY2FwZUh0bWwob3B0aW9ucy5zdWJtaXRMYWJlbClcbiAgfTwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIDwvZm9ybT5cbiAgYDtcbn1cblxuZnVuY3Rpb24gcmVuZGVyQWN0aW9uRm9ybShcbiAgdHdlZXRJZDogc3RyaW5nLFxuICBhY3Rpb246IEVuZ2FnZW1lbnROYW1lLFxuICBhY3RpdmU6IGJvb2xlYW4sXG4gIGNvdW50OiBudW1iZXIsXG4gIHJlZGlyZWN0VG86IHN0cmluZyxcbik6IHN0cmluZyB7XG4gIGNvbnN0IGxhYmVscyA9IHtcbiAgICBsaWtlOiB7IGljb246ICfimaEnLCBhY3RpdmVJY29uOiAn4pmlJywgY2xhc3NOYW1lOiAnYWN0aXZlLWxpa2UnIH0sXG4gICAgcmVwb3N0OiB7IGljb246ICfin7InLCBhY3RpdmVJY29uOiAn4p+yJywgY2xhc3NOYW1lOiAnYWN0aXZlLXJlcG9zdCcgfSxcbiAgICBib29rbWFyazogeyBpY29uOiAn4qeJJywgYWN0aXZlSWNvbjogJ+KniScsIGNsYXNzTmFtZTogJ2FjdGl2ZS1ib29rbWFyaycgfSxcbiAgfTtcbiAgY29uc3Qgc3R5bGUgPSBsYWJlbHNbYWN0aW9uXTtcblxuICByZXR1cm4gYFxuICAgIDxmb3JtIGNsYXNzPVwiYWN0aW9uLWZvcm1cIiBtZXRob2Q9XCJwb3N0XCIgYWN0aW9uPVwiL3R3ZWV0LyR7dHdlZXRJZH0vJHthY3Rpb259XCI+XG4gICAgICA8aW5wdXQgdHlwZT1cImhpZGRlblwiIG5hbWU9XCJyZWRpcmVjdFRvXCIgdmFsdWU9XCIke1xuICAgIGVzY2FwZUh0bWwocmVkaXJlY3RUbylcbiAgfVwiIC8+XG4gICAgICA8YnV0dG9uIGNsYXNzPVwiYWN0aW9uLWJ0biAke2FjdGl2ZSA/IHN0eWxlLmNsYXNzTmFtZSA6ICcnfVwiIHR5cGU9XCJzdWJtaXRcIj5cbiAgICAgICAgPHNwYW4+JHthY3RpdmUgPyBzdHlsZS5hY3RpdmVJY29uIDogc3R5bGUuaWNvbn08L3NwYW4+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwibWV0cmljXCI+JHtlc2NhcGVIdG1sKGZvcm1hdENvdW50KGNvdW50KSl9PC9zcGFuPlxuICAgICAgPC9idXR0b24+XG4gICAgPC9mb3JtPlxuICBgO1xufVxuXG5mdW5jdGlvbiByZW5kZXJUd2VldChidW5kbGU6IFR3ZWV0QnVuZGxlLCByZWRpcmVjdFRvOiBzdHJpbmcpOiBzdHJpbmcge1xuICBjb25zdCB7IHR3ZWV0LCBtZXRyaWNzLCB2aWV3ZXIsIHBhcmVudCB9ID0gYnVuZGxlO1xuXG4gIHJldHVybiBgXG4gICAgPGFydGljbGUgY2xhc3M9XCJ0d2VldFwiPlxuICAgICAgPGEgaHJlZj1cIi91LyR7ZW5jb2RlVVJJQ29tcG9uZW50KHR3ZWV0LmF1dGhvclNsdWcpfVwiIGNsYXNzPVwiYXZhdGFyXCI+XG4gICAgICAgICR7ZXNjYXBlSHRtbChpbml0aWFscyh0d2VldC5hdXRob3IpKX1cbiAgICAgIDwvYT5cbiAgICAgIDxkaXYgY2xhc3M9XCJ0d2VldC1ib2R5XCI+XG4gICAgICAgICR7XG4gICAgcGFyZW50XG4gICAgICA/IGBcbiAgICAgICAgICA8ZGl2IGNsYXNzPVwicmVwbHktY29udGV4dFwiPlxuICAgICAgICAgICAg5Zue5aSN57uZIDxhIGhyZWY9XCIvdS8ke2VuY29kZVVSSUNvbXBvbmVudChwYXJlbnQuYXV0aG9yU2x1Zyl9XCI+QCR7XG4gICAgICAgIGVzY2FwZUh0bWwocGFyZW50LmF1dGhvcilcbiAgICAgIH08L2E+XG4gICAgICAgICAgICDCtyA8YSBocmVmPVwiL3QvJHtlc2NhcGVIdG1sKHBhcmVudC5pZCl9XCI+5p+l55yL5LiK5p2hPC9hPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICBgXG4gICAgICA6ICcnXG4gIH1cbiAgICAgICAgPGRpdiBjbGFzcz1cInR3ZWV0LWhlYWRcIj5cbiAgICAgICAgICA8YSBjbGFzcz1cInByb2ZpbGUtbGlua1wiIGhyZWY9XCIvdS8ke1xuICAgIGVuY29kZVVSSUNvbXBvbmVudCh0d2VldC5hdXRob3JTbHVnKVxuICB9XCI+JHtlc2NhcGVIdG1sKHR3ZWV0LmF1dGhvcil9PC9hPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwidHdlZXQtbWV0YVwiPkAke2VzY2FwZUh0bWwodHdlZXQuYXV0aG9yU2x1Zyl9PC9zcGFuPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwidHdlZXQtbWV0YVwiPsK3PC9zcGFuPlxuICAgICAgICAgIDxhIGNsYXNzPVwidHdlZXQtbWV0YVwiIGhyZWY9XCIvdC8ke2VzY2FwZUh0bWwodHdlZXQuaWQpfVwiIHRpdGxlPVwiJHtcbiAgICBlc2NhcGVIdG1sKGZvcm1hdEZ1bGxEYXRlKHR3ZWV0LmNyZWF0ZWRBdCkpXG4gIH1cIj5cbiAgICAgICAgICAgICR7ZXNjYXBlSHRtbChmb3JtYXRUaW1lKHR3ZWV0LmNyZWF0ZWRBdCkpfVxuICAgICAgICAgIDwvYT5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJ0d2VldC10ZXh0XCI+JHtyZW5kZXJUZXh0KHR3ZWV0LmNvbnRlbnQpfTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiY2hpcC1yb3dcIj5cbiAgICAgICAgICAke1xuICAgIHBhcmVudFxuICAgICAgPyBgPHNwYW4gY2xhc3M9XCJjaGlwXCI+6ZO+5byP5Zue5aSNPC9zcGFuPmBcbiAgICAgIDogJzxzcGFuIGNsYXNzPVwiY2hpcFwiPuWOn+WIm+e6v+eoizwvc3Bhbj4nXG4gIH1cbiAgICAgICAgICA8YSBjbGFzcz1cImNoaXBcIiBocmVmPVwiL3QvJHtlc2NhcGVIdG1sKHR3ZWV0LmlkKX1cIj7ov5vlhaXor6bmg4U8L2E+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwidHdlZXQtYWN0aW9uc1wiPlxuICAgICAgICAgIDxhIGNsYXNzPVwicmVwbHktbGlua1wiIGhyZWY9XCIvdC8ke2VzY2FwZUh0bWwodHdlZXQuaWQpfSNjb21wb3NlclwiPlxuICAgICAgICAgICAgPHNwYW4+4oapPC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJtZXRyaWNcIj4ke1xuICAgIGVzY2FwZUh0bWwoZm9ybWF0Q291bnQobWV0cmljcy5yZXBsaWVzKSlcbiAgfTwvc3Bhbj5cbiAgICAgICAgICA8L2E+XG4gICAgICAgICAgJHtcbiAgICByZW5kZXJBY3Rpb25Gb3JtKHR3ZWV0LmlkLCAnbGlrZScsIHZpZXdlci5saWtlLCBtZXRyaWNzLmxpa2VzLCByZWRpcmVjdFRvKVxuICB9XG4gICAgICAgICAgJHtcbiAgICByZW5kZXJBY3Rpb25Gb3JtKFxuICAgICAgdHdlZXQuaWQsXG4gICAgICAncmVwb3N0JyxcbiAgICAgIHZpZXdlci5yZXBvc3QsXG4gICAgICBtZXRyaWNzLnJlcG9zdHMsXG4gICAgICByZWRpcmVjdFRvLFxuICAgIClcbiAgfVxuICAgICAgICAgICR7XG4gICAgcmVuZGVyQWN0aW9uRm9ybShcbiAgICAgIHR3ZWV0LmlkLFxuICAgICAgJ2Jvb2ttYXJrJyxcbiAgICAgIHZpZXdlci5ib29rbWFyayxcbiAgICAgIG1ldHJpY3MuYm9va21hcmtzLFxuICAgICAgcmVkaXJlY3RUbyxcbiAgICApXG4gIH1cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICA8L2FydGljbGU+XG4gIGA7XG59XG5cbmZ1bmN0aW9uIHJlbmRlckZlZWQoXG4gIGJ1bmRsZXM6IFR3ZWV0QnVuZGxlW10sXG4gIHJlZGlyZWN0VG86IHN0cmluZyxcbiAgZW1wdHlUZXh0OiBzdHJpbmcsXG4pOiBzdHJpbmcge1xuICBpZiAoIWJ1bmRsZXMubGVuZ3RoKSB7XG4gICAgcmV0dXJuIGA8ZGl2IGNsYXNzPVwiZW1wdHktc3RhdGVcIj4ke2VzY2FwZUh0bWwoZW1wdHlUZXh0KX08L2Rpdj5gO1xuICB9XG5cbiAgcmV0dXJuIGA8ZGl2IGNsYXNzPVwiZmVlZFwiPiR7XG4gICAgYnVuZGxlcy5tYXAoKGJ1bmRsZSkgPT4gcmVuZGVyVHdlZXQoYnVuZGxlLCByZWRpcmVjdFRvKSkuam9pbignJylcbiAgfTwvZGl2PmA7XG59XG5cbmZ1bmN0aW9uIHJlbmRlclRocmVhZFRyZWUobm9kZTogVGhyZWFkTm9kZSwgcmVkaXJlY3RUbzogc3RyaW5nKTogc3RyaW5nIHtcbiAgY29uc3QgY2hpbGRyZW4gPSBub2RlLmNoaWxkcmVuLmxlbmd0aFxuICAgID8gYDxkaXYgY2xhc3M9XCJ0aHJlYWQtY29sdW1uXCI+JHtcbiAgICAgIG5vZGUuY2hpbGRyZW4ubWFwKChjaGlsZCkgPT4gcmVuZGVyVGhyZWFkVHJlZShjaGlsZCwgcmVkaXJlY3RUbykpLmpvaW4oJycpXG4gICAgfTwvZGl2PmBcbiAgICA6ICcnO1xuXG4gIHJldHVybiBgXG4gICAgPGRpdiBjbGFzcz1cInRocmVhZC1zZWN0aW9uXCI+XG4gICAgICAke3JlbmRlclR3ZWV0KG5vZGUuYnVuZGxlLCByZWRpcmVjdFRvKX1cbiAgICAgICR7Y2hpbGRyZW59XG4gICAgPC9kaXY+XG4gIGA7XG59XG5cbmZ1bmN0aW9uIHJlbmRlckxheW91dChcbiAgcmVxdWVzdDogUmVxdWVzdCxcbiAgY2VudGVyOiBzdHJpbmcsXG4gIHJpZ2h0UXVlcnk6IHN0cmluZyxcbiAgdHJlbmRzOiBUcmVuZEl0ZW1bXSxcbiAgYWN0aXZlQXV0aG9yczogVHdlZXRSZWNvcmRbXSxcbik6IFJlc3BvbnNlIHtcbiAgY29uc3QgcGF0aG5hbWUgPSBuZXcgVVJMKHJlcXVlc3QudXJsKS5wYXRobmFtZTtcbiAgY29uc3QgYXV0aG9yID0gZ2V0Q29va2llKHJlcXVlc3QsICdjaGFpbmJpcmRfYXV0aG9yJykgPz8gJyc7XG5cbiAgcmV0dXJuIHBhZ2VUZW1wbGF0ZShcbiAgICBgJHthcHBUaXRsZX0gwrcg5Yy/5ZCN6ZO+54q25o6o54m5YCxcbiAgICBgXG4gICAgICA8bWFpbiBjbGFzcz1cInBhZ2Utc2hlbGxcIj5cbiAgICAgICAgJHtyZW5kZXJOYXYocGF0aG5hbWUsIGF1dGhvcil9XG4gICAgICAgIDxzZWN0aW9uIGNsYXNzPVwiY2VudGVyLWNvbHVtblwiPiR7Y2VudGVyfTwvc2VjdGlvbj5cbiAgICAgICAgJHtyZW5kZXJSaWdodFJhaWwocmlnaHRRdWVyeSwgdHJlbmRzLCBhY3RpdmVBdXRob3JzKX1cbiAgICAgIDwvbWFpbj5cbiAgICBgLFxuICApO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZW5kZXJIb21lKHJlcXVlc3Q6IFJlcXVlc3QpOiBQcm9taXNlPFJlc3BvbnNlPiB7XG4gIGNvbnN0IHVybCA9IG5ldyBVUkwocmVxdWVzdC51cmwpO1xuICBjb25zdCB0YWIgPSB1cmwuc2VhcmNoUGFyYW1zLmdldCgndGFiJykgPz8gJ2Zvci15b3UnO1xuICBjb25zdCB2aWV3ZXJJZCA9IHZpZXdlcklkRnJvbVJlcXVlc3QocmVxdWVzdCk7XG4gIGNvbnN0IGF1dGhvciA9IGdldENvb2tpZShyZXF1ZXN0LCAnY2hhaW5iaXJkX2F1dGhvcicpID8/ICcnO1xuICBjb25zdCByZWRpcmVjdFRvID0gY3VycmVudFBhdGgocmVxdWVzdCk7XG5cbiAgY29uc3QgdHdlZXRzID0gdGFiID09PSAndGhyZWFkcydcbiAgICA/IGF3YWl0IGxpc3RUaW1lbGluZShbJ3Jvb3RfdGltZWxpbmUnXSwgNDApXG4gICAgOiB0YWIgPT09ICdyZXBsaWVzJ1xuICAgID8gYXdhaXQgbGlzdFRpbWVsaW5lKFsncmVwbHlfdGltZWxpbmUnXSwgNDApXG4gICAgOiBhd2FpdCBsaXN0VGltZWxpbmUoWyd0aW1lbGluZSddLCA2MCk7XG4gIGNvbnN0IFtidW5kbGVzLCB0cmVuZHMsIGFjdGl2ZUF1dGhvcnNdID0gYXdhaXQgUHJvbWlzZS5hbGwoW1xuICAgIGh5ZHJhdGVUd2VldHModHdlZXRzLCB2aWV3ZXJJZCksXG4gICAgY29sbGVjdFRyZW5kcygpLFxuICAgIGxpc3RUaW1lbGluZShbJ3RpbWVsaW5lJ10sIDYpLFxuICBdKTtcblxuICBjb25zdCBjZW50ZXIgPSBgXG4gICAgJHtcbiAgICByZW5kZXJIZWFkZXIoXG4gICAgICAn5Li76aG1JyxcbiAgICAgICflg48gVHdpdHRlciDkuIDmoLfmu5rliqjvvIzkvYbmr4/mnaHorqjorrrpg73og73pobrnnYDpk77ov73kuIvljrsnLFxuICAgICAgYCR7YnVuZGxlcy5sZW5ndGh9IOadoee7k+aenGAsXG4gICAgKVxuICB9XG4gICAgJHtyZW5kZXJUYWJzKHRhYil9XG4gICAgJHtcbiAgICByZW5kZXJDb21wb3Nlcih7XG4gICAgICBhY3Rpb246ICcvdHdlZXRzJyxcbiAgICAgIHRpdGxlOiB0YWIgPT09ICdyZXBsaWVzJyA/ICflj5HkuIDmnaHmlrDlm57lpI0nIDogJ+WPkeS4gOadoeaWsOaOqOaWhycsXG4gICAgICBkZWZhdWx0QXV0aG9yOiBhdXRob3IsXG4gICAgICBzdWJtaXRMYWJlbDogJ1Bvc3QnLFxuICAgICAgcGxhY2Vob2xkZXI6ICflj5HnlJ/kuobku4DkuYjvvJ/mlK/mjIEgI+ivnemimO+8jOeCuei/m+ivpuaDhemhtee7p+e7reaOpeaIkOmTvuOAgicsXG4gICAgICByZWRpcmVjdFRvLFxuICAgIH0pXG4gIH1cbiAgICAke1xuICAgIHJlbmRlckZlZWQoXG4gICAgICBidW5kbGVzLFxuICAgICAgcmVkaXJlY3RUbyxcbiAgICAgICfov5nph4zov5jmsqHmnInlhoXlrrnjgILlj5HnrKzkuIDmnaHor5Xor5XvvIzmiormlbTmnaHlm57lpI3pk77mi4notbfmnaXjgIInLFxuICAgIClcbiAgfVxuICBgO1xuXG4gIHJldHVybiByZW5kZXJMYXlvdXQocmVxdWVzdCwgY2VudGVyLCAnJywgdHJlbmRzLCBhY3RpdmVBdXRob3JzKTtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVuZGVyVGhyZWFkKHJlcXVlc3Q6IFJlcXVlc3QsIGlkOiBzdHJpbmcpOiBQcm9taXNlPFJlc3BvbnNlPiB7XG4gIGNvbnN0IHR3ZWV0ID0gYXdhaXQgZ2V0VHdlZXQoaWQpO1xuICBpZiAoIXR3ZWV0KSB7XG4gICAgcmV0dXJuIHBhZ2VUZW1wbGF0ZShcbiAgICAgICfmjqjmlofkuI3lrZjlnKgnLFxuICAgICAgYDxtYWluIGNsYXNzPVwicGFnZS1zaGVsbFwiPjxzZWN0aW9uIGNsYXNzPVwiY2VudGVyLWNvbHVtblwiPiR7XG4gICAgICAgIHJlbmRlckhlYWRlcign5o6o5paH5LiN5a2Y5ZyoJywgJ+S9oOaJk+W8gOS6huS4gOS4quaXoOaViOmTvuaOpScpXG4gICAgICB9PGRpdiBjbGFzcz1cImVtcHR5LXN0YXRlXCI+PGEgY2xhc3M9XCJiYWNrLWxpbmtcIiBocmVmPVwiL1wiPuKGkCDov5Tlm57pppbpobU8L2E+PC9kaXY+PC9zZWN0aW9uPjwvbWFpbj5gLFxuICAgICk7XG4gIH1cblxuICBjb25zdCB2aWV3ZXJJZCA9IHZpZXdlcklkRnJvbVJlcXVlc3QocmVxdWVzdCk7XG4gIGNvbnN0IGF1dGhvciA9IGdldENvb2tpZShyZXF1ZXN0LCAnY2hhaW5iaXJkX2F1dGhvcicpID8/ICcnO1xuICBjb25zdCByZWRpcmVjdFRvID0gY3VycmVudFBhdGgocmVxdWVzdCk7XG4gIGNvbnN0IFthbmNlc3RvcnMsIGNoaWxkcmVuLCBjdXJyZW50QnVuZGxlLCB0cmVuZHMsIGFjdGl2ZUF1dGhvcnNdID1cbiAgICBhd2FpdCBQcm9taXNlLmFsbChbXG4gICAgICBnZXRBbmNlc3RvckNoYWluKHR3ZWV0KSxcbiAgICAgIGxpc3RDaGlsZHJlbih0d2VldC5pZCksXG4gICAgICBoeWRyYXRlVHdlZXRzKFt0d2VldF0sIHZpZXdlcklkKSxcbiAgICAgIGNvbGxlY3RUcmVuZHMoKSxcbiAgICAgIGxpc3RUaW1lbGluZShbJ3RpbWVsaW5lJ10sIDYpLFxuICAgIF0pO1xuXG4gIGNvbnN0IGFuY2VzdG9yQnVuZGxlcyA9IGF3YWl0IGh5ZHJhdGVUd2VldHMoYW5jZXN0b3JzLCB2aWV3ZXJJZCk7XG4gIGNvbnN0IGNoaWxkQnVuZGxlcyA9IGF3YWl0IGh5ZHJhdGVUd2VldHMoY2hpbGRyZW4sIHZpZXdlcklkKTtcbiAgY29uc3QgY2hpbGROb2RlcyA9IGF3YWl0IFByb21pc2UuYWxsKFxuICAgIGNoaWxkQnVuZGxlcy5tYXAoKGJ1bmRsZSkgPT4gYnVpbGRUaHJlYWROb2RlKGJ1bmRsZS50d2VldCwgdmlld2VySWQpKSxcbiAgKTtcblxuICBjb25zdCBjZW50ZXIgPSBgXG4gICAgJHtyZW5kZXJIZWFkZXIoJ+W4luWtkCcsICfpk77nirbor6bmg4UnLCBmb3JtYXRGdWxsRGF0ZSh0d2VldC5jcmVhdGVkQXQpKX1cbiAgICA8ZGl2IGNsYXNzPVwiZmVlZFwiPlxuICAgICAgPGRpdiBjbGFzcz1cImVtcHR5LXN0YXRlXCIgc3R5bGU9XCJwYWRkaW5nLWJvdHRvbTogMTBweDtcIj48YSBjbGFzcz1cImJhY2stbGlua1wiIGhyZWY9XCIvXCI+4oaQIOi/lOWbnuS4u+mhtTwvYT48L2Rpdj5cbiAgICAgICR7XG4gICAgYW5jZXN0b3JCdW5kbGVzLm1hcCgoYnVuZGxlKSA9PiByZW5kZXJUd2VldChidW5kbGUsIHJlZGlyZWN0VG8pKS5qb2luKCcnKVxuICB9XG4gICAgICAke3JlbmRlclR3ZWV0KGN1cnJlbnRCdW5kbGVbMF0sIHJlZGlyZWN0VG8pfVxuICAgIDwvZGl2PlxuICAgIDxkaXYgY2xhc3M9XCJzdGF0cy1ncmlkXCI+XG4gICAgICA8ZGl2IGNsYXNzPVwic3RhdC1ib3hcIj48c3BhbiBjbGFzcz1cInRpbnktbGFiZWxcIj7lm57lpI08L3NwYW4+PHN0cm9uZz4ke1xuICAgIGVzY2FwZUh0bWwoZm9ybWF0Q291bnQoY3VycmVudEJ1bmRsZVswXS5tZXRyaWNzLnJlcGxpZXMpKVxuICB9PC9zdHJvbmc+PC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwic3RhdC1ib3hcIj48c3BhbiBjbGFzcz1cInRpbnktbGFiZWxcIj7ngrnotZ48L3NwYW4+PHN0cm9uZz4ke1xuICAgIGVzY2FwZUh0bWwoZm9ybWF0Q291bnQoY3VycmVudEJ1bmRsZVswXS5tZXRyaWNzLmxpa2VzKSlcbiAgfTwvc3Ryb25nPjwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cInN0YXQtYm94XCI+PHNwYW4gY2xhc3M9XCJ0aW55LWxhYmVsXCI+6L2s5Y+RPC9zcGFuPjxzdHJvbmc+JHtcbiAgICBlc2NhcGVIdG1sKGZvcm1hdENvdW50KGN1cnJlbnRCdW5kbGVbMF0ubWV0cmljcy5yZXBvc3RzKSlcbiAgfTwvc3Ryb25nPjwvZGl2PlxuICAgIDwvZGl2PlxuICAgICR7XG4gICAgcmVuZGVyQ29tcG9zZXIoe1xuICAgICAgYWN0aW9uOiBgL3JlcGx5LyR7dHdlZXQuaWR9YCxcbiAgICAgIHRpdGxlOiBg5Zue5aSNIEAke3R3ZWV0LmF1dGhvcn1gLFxuICAgICAgZGVmYXVsdEF1dGhvcjogYXV0aG9yLFxuICAgICAgc3VibWl0TGFiZWw6ICdSZXBseScsXG4gICAgICBwbGFjZWhvbGRlcjogJ+e7p+e7reW+gOS4i+aOpe+8jOiuqei/meS4que6v+eoi+mVv+WHuuaWsOeahOWIhuaUr+OAgicsXG4gICAgICByZWRpcmVjdFRvLFxuICAgIH0pXG4gIH1cbiAgICAke1xuICAgIGNoaWxkTm9kZXMubGVuZ3RoXG4gICAgICA/IGA8ZGl2IGNsYXNzPVwiZmVlZFwiPiR7XG4gICAgICAgIGNoaWxkTm9kZXMubWFwKChub2RlKSA9PiByZW5kZXJUaHJlYWRUcmVlKG5vZGUsIHJlZGlyZWN0VG8pKS5qb2luKCcnKVxuICAgICAgfTwvZGl2PmBcbiAgICAgIDogJzxkaXYgY2xhc3M9XCJlbXB0eS1zdGF0ZVwiPui/mOayoeacieWbnuWkjeOAguS9oOWPr+S7peWFiOaOpeS4iuesrOS4gOWxguOAgjwvZGl2PidcbiAgfVxuICBgO1xuXG4gIHJldHVybiByZW5kZXJMYXlvdXQocmVxdWVzdCwgY2VudGVyLCAnJywgdHJlbmRzLCBhY3RpdmVBdXRob3JzKTtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVuZGVyUHJvZmlsZShcbiAgcmVxdWVzdDogUmVxdWVzdCxcbiAgYXV0aG9yU2x1Zzogc3RyaW5nLFxuKTogUHJvbWlzZTxSZXNwb25zZT4ge1xuICBjb25zdCB2aWV3ZXJJZCA9IHZpZXdlcklkRnJvbVJlcXVlc3QocmVxdWVzdCk7XG4gIGNvbnN0IHR3ZWV0cyA9IGF3YWl0IGxpc3RBdXRob3JUd2VldHMoYXV0aG9yU2x1ZywgNTApO1xuICBjb25zdCBidW5kbGVzID0gYXdhaXQgaHlkcmF0ZVR3ZWV0cyh0d2VldHMsIHZpZXdlcklkKTtcbiAgY29uc3QgYXV0aG9yTmFtZSA9IHR3ZWV0c1swXT8uYXV0aG9yID8/IGRlY29kZVVSSUNvbXBvbmVudChhdXRob3JTbHVnKTtcbiAgY29uc3Qgcm9vdENvdW50ID0gdHdlZXRzLmZpbHRlcigodHdlZXQpID0+ICF0d2VldC5wYXJlbnRJZCkubGVuZ3RoO1xuICBjb25zdCByZXBseUNvdW50ID0gdHdlZXRzLmxlbmd0aCAtIHJvb3RDb3VudDtcbiAgY29uc3QgdHJlbmRzID0gYXdhaXQgY29sbGVjdFRyZW5kcygpO1xuICBjb25zdCBhY3RpdmVBdXRob3JzID0gYXdhaXQgbGlzdFRpbWVsaW5lKFsndGltZWxpbmUnXSwgNik7XG5cbiAgY29uc3QgY2VudGVyID0gYFxuICAgICR7cmVuZGVySGVhZGVyKGF1dGhvck5hbWUsICfljL/lkI3otYTmlpnpobUnKX1cbiAgICA8c2VjdGlvbiBjbGFzcz1cInByb2ZpbGUtaGVyb1wiPlxuICAgICAgPGRpdiBjbGFzcz1cImF2YXRhclwiPiR7ZXNjYXBlSHRtbChpbml0aWFscyhhdXRob3JOYW1lKSl9PC9kaXY+XG4gICAgICA8aDE+JHtlc2NhcGVIdG1sKGF1dGhvck5hbWUpfTwvaDE+XG4gICAgICA8cD5AJHtcbiAgICBlc2NhcGVIdG1sKGF1dGhvclNsdWcpXG4gIH0gwrcg6L+Z5Liq5Yy/5ZCN6Lqr5Lu95Y+R6L+HICR7dHdlZXRzLmxlbmd0aH0g5p2h5YaF5a6577yM5YW25LitICR7cmVwbHlDb3VudH0g5p2h5piv5Zue5aSN44CCPC9wPlxuICAgIDwvc2VjdGlvbj5cbiAgICA8ZGl2IGNsYXNzPVwic3RhdHMtZ3JpZFwiPlxuICAgICAgPGRpdiBjbGFzcz1cInN0YXQtYm94XCI+PHNwYW4gY2xhc3M9XCJ0aW55LWxhYmVsXCI+5YWo6YOo5YaF5a65PC9zcGFuPjxzdHJvbmc+JHtcbiAgICBlc2NhcGVIdG1sKGZvcm1hdENvdW50KHR3ZWV0cy5sZW5ndGgpKVxuICB9PC9zdHJvbmc+PC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwic3RhdC1ib3hcIj48c3BhbiBjbGFzcz1cInRpbnktbGFiZWxcIj7ljp/liJvnur/nqIs8L3NwYW4+PHN0cm9uZz4ke1xuICAgIGVzY2FwZUh0bWwoZm9ybWF0Q291bnQocm9vdENvdW50KSlcbiAgfTwvc3Ryb25nPjwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cInN0YXQtYm94XCI+PHNwYW4gY2xhc3M9XCJ0aW55LWxhYmVsXCI+6ZO+5byP5Zue5aSNPC9zcGFuPjxzdHJvbmc+JHtcbiAgICBlc2NhcGVIdG1sKGZvcm1hdENvdW50KHJlcGx5Q291bnQpKVxuICB9PC9zdHJvbmc+PC9kaXY+XG4gICAgPC9kaXY+XG4gICAgJHtyZW5kZXJGZWVkKGJ1bmRsZXMsIGN1cnJlbnRQYXRoKHJlcXVlc3QpLCAn6L+Z5Liq5Yy/5ZCN6Lqr5Lu96L+Y5rKh5pyJ5Y+R6L+H5YaF5a6544CCJyl9XG4gIGA7XG5cbiAgcmV0dXJuIHJlbmRlckxheW91dChyZXF1ZXN0LCBjZW50ZXIsICcnLCB0cmVuZHMsIGFjdGl2ZUF1dGhvcnMpO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZW5kZXJTZWFyY2gocmVxdWVzdDogUmVxdWVzdCk6IFByb21pc2U8UmVzcG9uc2U+IHtcbiAgY29uc3QgdXJsID0gbmV3IFVSTChyZXF1ZXN0LnVybCk7XG4gIGNvbnN0IHF1ZXJ5ID0gKHVybC5zZWFyY2hQYXJhbXMuZ2V0KCdxJykgPz8gJycpLnRyaW0oKTtcbiAgY29uc3Qgdmlld2VySWQgPSB2aWV3ZXJJZEZyb21SZXF1ZXN0KHJlcXVlc3QpO1xuICBjb25zdCBbcmVzdWx0cywgdHJlbmRzLCBhY3RpdmVBdXRob3JzXSA9IGF3YWl0IFByb21pc2UuYWxsKFtcbiAgICBxdWVyeSA/IHNlYXJjaFRpbWVsaW5lKHF1ZXJ5LCA2MCkgOiBsaXN0VGltZWxpbmUoWyd0aW1lbGluZSddLCA0MCksXG4gICAgY29sbGVjdFRyZW5kcygpLFxuICAgIGxpc3RUaW1lbGluZShbJ3RpbWVsaW5lJ10sIDYpLFxuICBdKTtcbiAgY29uc3QgYnVuZGxlcyA9IGF3YWl0IGh5ZHJhdGVUd2VldHMocmVzdWx0cywgdmlld2VySWQpO1xuXG4gIGNvbnN0IGNlbnRlciA9IGBcbiAgICAke1xuICAgIHJlbmRlckhlYWRlcihcbiAgICAgIHF1ZXJ5ID8gYOaQnOe0ou+8miR7cXVlcnl9YCA6ICfmjqLntKInLFxuICAgICAgcXVlcnkgPyAn5Yy56YWN5Yiw55qE5o6o5paH5ZKM6ZO+5p2hJyA6ICfnnIvnnIvmnIDov5HnmoTng63ngrnkuI7mtLvot4PorqjorronLFxuICAgIClcbiAgfVxuICAgICR7XG4gICAgcmVuZGVyRmVlZChcbiAgICAgIGJ1bmRsZXMsXG4gICAgICBjdXJyZW50UGF0aChyZXF1ZXN0KSxcbiAgICAgIHF1ZXJ5XG4gICAgICAgID8gJ+ayoeacieaQnOWIsOe7k+aenOOAguivleivleS9nOiAheWQjeOAgeWFs+mUruivjeaIliAj6K+d6aKY44CCJ1xuICAgICAgICA6ICfov5jmsqHmnInlj6/mjqLntKLnmoTlhoXlrrnjgIInLFxuICAgIClcbiAgfVxuICBgO1xuXG4gIHJldHVybiByZW5kZXJMYXlvdXQocmVxdWVzdCwgY2VudGVyLCBxdWVyeSwgdHJlbmRzLCBhY3RpdmVBdXRob3JzKTtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVuZGVyQm9va21hcmtzKHJlcXVlc3Q6IFJlcXVlc3QpOiBQcm9taXNlPFJlc3BvbnNlPiB7XG4gIGNvbnN0IHZpZXdlcklkID0gdmlld2VySWRGcm9tUmVxdWVzdChyZXF1ZXN0KTtcbiAgY29uc3QgW3RyZW5kcywgYWN0aXZlQXV0aG9yc10gPSBhd2FpdCBQcm9taXNlLmFsbChbXG4gICAgY29sbGVjdFRyZW5kcygpLFxuICAgIGxpc3RUaW1lbGluZShbJ3RpbWVsaW5lJ10sIDYpLFxuICBdKTtcblxuICBpZiAoIXZpZXdlcklkKSB7XG4gICAgY29uc3QgY2VudGVyID0gYFxuICAgICAgJHtyZW5kZXJIZWFkZXIoJ+S5puetvicsICfkvaDov5jmsqHmnInmlLbol4/ku7vkvZXlhoXlrrknKX1cbiAgICAgIDxkaXYgY2xhc3M9XCJlbXB0eS1zdGF0ZVwiPuWFiOWOu+S4u+mhteaIlue6v+eoi+mHjOeCueS4gOS4i+aUtuiXj++8jOWGjeWbnuadpei/memHjOeci+OAgjwvZGl2PlxuICAgIGA7XG4gICAgcmV0dXJuIHJlbmRlckxheW91dChyZXF1ZXN0LCBjZW50ZXIsICcnLCB0cmVuZHMsIGFjdGl2ZUF1dGhvcnMpO1xuICB9XG5cbiAgY29uc3QgYnVuZGxlcyA9IGF3YWl0IGh5ZHJhdGVUd2VldHMoXG4gICAgYXdhaXQgbGlzdEJvb2ttYXJrZWRUd2VldHModmlld2VySWQsIDYwKSxcbiAgICB2aWV3ZXJJZCxcbiAgKTtcbiAgY29uc3QgY2VudGVyID0gYFxuICAgICR7cmVuZGVySGVhZGVyKCfkuabnrb4nLCAn5oyJ5L2g6Ieq5bex55qE5rWP6KeI5Zmo57u05bqm5L+d5a2YJyl9XG4gICAgJHtyZW5kZXJGZWVkKGJ1bmRsZXMsIGN1cnJlbnRQYXRoKHJlcXVlc3QpLCAn6L+Y5rKh5pyJ5pS26JeP55qE5o6o5paH44CCJyl9XG4gIGA7XG5cbiAgcmV0dXJuIHJlbmRlckxheW91dChyZXF1ZXN0LCBjZW50ZXIsICcnLCB0cmVuZHMsIGFjdGl2ZUF1dGhvcnMpO1xufVxuXG5hc3luYyBmdW5jdGlvbiBoYW5kbGVDcmVhdGVUd2VldChcbiAgcmVxdWVzdDogUmVxdWVzdCxcbiAgcGFyZW50SWQ6IHN0cmluZyB8IG51bGwsXG4pOiBQcm9taXNlPFJlc3BvbnNlPiB7XG4gIGNvbnN0IGZvcm1EYXRhID0gYXdhaXQgcmVxdWVzdC5mb3JtRGF0YSgpO1xuICBjb25zdCBhdXRob3IgPSB0b0F1dGhvcihmb3JtRGF0YS5nZXQoJ2F1dGhvcicpKTtcbiAgY29uc3QgY29udGVudCA9IHRvQ29udGVudChmb3JtRGF0YS5nZXQoJ2NvbnRlbnQnKSk7XG4gIGNvbnN0IHJlZGlyZWN0VG8gPSBTdHJpbmcoZm9ybURhdGEuZ2V0KCdyZWRpcmVjdFRvJykgPz8gJy8nKTtcbiAgY29uc3Qgdmlld2VyU3RhdGUgPSBlbnN1cmVWaWV3ZXJJZChyZXF1ZXN0KTtcblxuICBpZiAoIWNvbnRlbnQpIHJldHVybiBuZXcgUmVzcG9uc2UoJ+WGheWuueS4jeiDveS4uuepuicsIHsgc3RhdHVzOiA0MDAgfSk7XG5cbiAgaWYgKHBhcmVudElkICYmICFhd2FpdCBnZXRUd2VldChwYXJlbnRJZCkpIHtcbiAgICByZXR1cm4gbmV3IFJlc3BvbnNlKCfniLbmjqjmlofkuI3lrZjlnKgnLCB7IHN0YXR1czogNDA0IH0pO1xuICB9XG5cbiAgY29uc3QgdHdlZXQgPSBhd2FpdCBjcmVhdGVUd2VldChhdXRob3IsIGNvbnRlbnQsIHBhcmVudElkKTtcbiAgY29uc3QgY29va2llcyA9IFtzZXRDb29raWUoJ2NoYWluYmlyZF9hdXRob3InLCBhdXRob3IpXTtcbiAgaWYgKHZpZXdlclN0YXRlLmNvb2tpZSkgY29va2llcy5wdXNoKHZpZXdlclN0YXRlLmNvb2tpZSk7XG5cbiAgcmV0dXJuIHJlZGlyZWN0KHBhcmVudElkID8gYC90LyR7dHdlZXQuaWR9YCA6IHJlZGlyZWN0VG8sIGNvb2tpZXMpO1xufVxuXG5hc3luYyBmdW5jdGlvbiBoYW5kbGVUb2dnbGVFbmdhZ2VtZW50KFxuICByZXF1ZXN0OiBSZXF1ZXN0LFxuICB0d2VldElkOiBzdHJpbmcsXG4gIGVuZ2FnZW1lbnQ6IEVuZ2FnZW1lbnROYW1lLFxuKTogUHJvbWlzZTxSZXNwb25zZT4ge1xuICBjb25zdCBmb3JtRGF0YSA9IGF3YWl0IHJlcXVlc3QuZm9ybURhdGEoKTtcbiAgY29uc3QgcmVkaXJlY3RUbyA9IFN0cmluZyhmb3JtRGF0YS5nZXQoJ3JlZGlyZWN0VG8nKSA/PyAnLycpO1xuICBpZiAoIWF3YWl0IGdldFR3ZWV0KHR3ZWV0SWQpKSB7XG4gICAgcmV0dXJuIG5ldyBSZXNwb25zZSgn5o6o5paH5LiN5a2Y5ZyoJywgeyBzdGF0dXM6IDQwNCB9KTtcbiAgfVxuXG4gIGNvbnN0IHZpZXdlclN0YXRlID0gZW5zdXJlVmlld2VySWQocmVxdWVzdCk7XG4gIGF3YWl0IHRvZ2dsZUVuZ2FnZW1lbnQodHdlZXRJZCwgZW5nYWdlbWVudCwgdmlld2VyU3RhdGUudmlld2VySWQpO1xuXG4gIHJldHVybiByZWRpcmVjdChcbiAgICByZWRpcmVjdFRvLFxuICAgIHZpZXdlclN0YXRlLmNvb2tpZSA/IFt2aWV3ZXJTdGF0ZS5jb29raWVdIDogW10sXG4gICk7XG59XG5cbmZ1bmN0aW9uIHJvdXRlTWF0Y2gocGF0aG5hbWU6IHN0cmluZywgcGF0dGVybjogUmVnRXhwKTogc3RyaW5nIHwgbnVsbCB7XG4gIGNvbnN0IG1hdGNoID0gcGF0aG5hbWUubWF0Y2gocGF0dGVybik7XG4gIHJldHVybiBtYXRjaD8uWzFdID8/IG51bGw7XG59XG5cbmNvbnN0IGt2ID0gYXdhaXQgb3Blbkt2Rm9yUnVudGltZSgpO1xuY29uc3QgcG9ydCA9IE51bWJlcihEZW5vLmVudi5nZXQoJ1BPUlQnKSA/PyAnODAwMCcpO1xuXG5EZW5vLnNlcnZlKHsgcG9ydCB9LCBhc3luYyAocmVxdWVzdCkgPT4ge1xuICBjb25zdCB1cmwgPSBuZXcgVVJMKHJlcXVlc3QudXJsKTtcbiAgY29uc3QgcGF0aG5hbWUgPSB1cmwucGF0aG5hbWU7XG5cbiAgaWYgKHJlcXVlc3QubWV0aG9kID09PSAnR0VUJyAmJiBwYXRobmFtZSA9PT0gJy8nKSB7XG4gICAgcmV0dXJuIGF3YWl0IHJlbmRlckhvbWUocmVxdWVzdCk7XG4gIH1cbiAgaWYgKHJlcXVlc3QubWV0aG9kID09PSAnR0VUJyAmJiBwYXRobmFtZSA9PT0gJy9leHBsb3JlJykge1xuICAgIHJldHVybiBhd2FpdCByZW5kZXJTZWFyY2gocmVxdWVzdCk7XG4gIH1cbiAgaWYgKHJlcXVlc3QubWV0aG9kID09PSAnR0VUJyAmJiBwYXRobmFtZSA9PT0gJy9zZWFyY2gnKSB7XG4gICAgcmV0dXJuIGF3YWl0IHJlbmRlclNlYXJjaChyZXF1ZXN0KTtcbiAgfVxuICBpZiAocmVxdWVzdC5tZXRob2QgPT09ICdHRVQnICYmIHBhdGhuYW1lID09PSAnL2Jvb2ttYXJrcycpIHtcbiAgICByZXR1cm4gYXdhaXQgcmVuZGVyQm9va21hcmtzKHJlcXVlc3QpO1xuICB9XG5cbiAgaWYgKHJlcXVlc3QubWV0aG9kID09PSAnR0VUJyAmJiBwYXRobmFtZSA9PT0gJy9hcGkvdGltZWxpbmUnKSB7XG4gICAgY29uc3Qgdmlld2VySWQgPSB2aWV3ZXJJZEZyb21SZXF1ZXN0KHJlcXVlc3QpO1xuICAgIGNvbnN0IGJ1bmRsZXMgPSBhd2FpdCBoeWRyYXRlVHdlZXRzKFxuICAgICAgYXdhaXQgbGlzdFRpbWVsaW5lKFsndGltZWxpbmUnXSwgNDApLFxuICAgICAgdmlld2VySWQsXG4gICAgKTtcbiAgICByZXR1cm4ganNvbihidW5kbGVzKTtcbiAgfVxuXG4gIGNvbnN0IHRocmVhZElkID0gcm91dGVNYXRjaChwYXRobmFtZSwgL15cXC90XFwvKFthLWYwLTktXSspJC9pKTtcbiAgaWYgKHJlcXVlc3QubWV0aG9kID09PSAnR0VUJyAmJiB0aHJlYWRJZCkge1xuICAgIHJldHVybiBhd2FpdCByZW5kZXJUaHJlYWQocmVxdWVzdCwgdGhyZWFkSWQpO1xuICB9XG5cbiAgY29uc3QgcHJvZmlsZVNsdWcgPSByb3V0ZU1hdGNoKHBhdGhuYW1lLCAvXlxcL3VcXC8oW14vXSspJC9pKTtcbiAgaWYgKHJlcXVlc3QubWV0aG9kID09PSAnR0VUJyAmJiBwcm9maWxlU2x1Zykge1xuICAgIHJldHVybiBhd2FpdCByZW5kZXJQcm9maWxlKHJlcXVlc3QsIGRlY29kZVVSSUNvbXBvbmVudChwcm9maWxlU2x1ZykpO1xuICB9XG5cbiAgaWYgKHJlcXVlc3QubWV0aG9kID09PSAnUE9TVCcgJiYgcGF0aG5hbWUgPT09ICcvdHdlZXRzJykge1xuICAgIHJldHVybiBhd2FpdCBoYW5kbGVDcmVhdGVUd2VldChyZXF1ZXN0LCBudWxsKTtcbiAgfVxuXG4gIGNvbnN0IHJlcGx5SWQgPSByb3V0ZU1hdGNoKHBhdGhuYW1lLCAvXlxcL3JlcGx5XFwvKFthLWYwLTktXSspJC9pKTtcbiAgaWYgKHJlcXVlc3QubWV0aG9kID09PSAnUE9TVCcgJiYgcmVwbHlJZCkge1xuICAgIHJldHVybiBhd2FpdCBoYW5kbGVDcmVhdGVUd2VldChyZXF1ZXN0LCByZXBseUlkKTtcbiAgfVxuXG4gIGNvbnN0IGFjdGlvbk1hdGNoID0gcGF0aG5hbWUubWF0Y2goXG4gICAgL15cXC90d2VldFxcLyhbYS1mMC05LV0rKVxcLyhsaWtlfHJlcG9zdHxib29rbWFyaykkL2ksXG4gICk7XG4gIGlmIChyZXF1ZXN0Lm1ldGhvZCA9PT0gJ1BPU1QnICYmIGFjdGlvbk1hdGNoKSB7XG4gICAgcmV0dXJuIGF3YWl0IGhhbmRsZVRvZ2dsZUVuZ2FnZW1lbnQoXG4gICAgICByZXF1ZXN0LFxuICAgICAgYWN0aW9uTWF0Y2hbMV0sXG4gICAgICBhY3Rpb25NYXRjaFsyXS50b0xvd2VyQ2FzZSgpIGFzIEVuZ2FnZW1lbnROYW1lLFxuICAgICk7XG4gIH1cblxuICByZXR1cm4gbmV3IFJlc3BvbnNlKCdOb3QgRm91bmQnLCB7IHN0YXR1czogNDA0IH0pO1xufSk7XG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBOEJBLE1BQU0sV0FBVztBQUNqQixNQUFNLGlCQUNKO0FBQ0YsTUFBTSxjQUE0QjtFQUFDO0VBQVc7RUFBUztFQUFXO0NBQVk7QUFDOUUsTUFBTSxrQkFBb0M7RUFBQztFQUFRO0VBQVU7Q0FBVztBQUV4RSxNQUFNLE1BQU0sQ0FBQzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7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