type MetricName = 'replies' | 'likes' | 'reposts' | 'bookmarks';
type EngagementName = 'like' | 'repost' | 'bookmark';

type TweetRecord = {
  id: string;
  author: string;
  authorSlug: string;
  content: string;
  parentId: string | null;
  createdAt: number;
};

type TweetBundle = {
  tweet: TweetRecord;
  metrics: Record<MetricName, number>;
  viewer: Record<EngagementName, boolean>;
  parent: TweetRecord | null;
};

type ThreadNode = {
  bundle: TweetBundle;
  children: ThreadNode[];
};

type TrendItem = {
  label: string;
  count: number;
  href: string;
};

const appTitle = 'ChainBird';
const appDescription =
  '匿名发帖，像 Twitter 一样滚动信息流，但把每条回复都真正串成可追溯的链。';
const metricOrder: MetricName[] = ['replies', 'likes', 'reposts', 'bookmarks'];
const engagementOrder: EngagementName[] = ['like', 'repost', 'bookmark'];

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

function escapeHtml(value: string): string {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function authorToSlug(author: string): string {
  return author.trim().toLowerCase().replaceAll(/\s+/g, '-').slice(0, 40) ||
    'anonymous';
}

function normalizeTweet(raw: TweetRecord | null): TweetRecord | null {
  if (!raw) return null;

  return {
    ...raw,
    author: raw.author || '匿名飞友',
    authorSlug: raw.authorSlug || authorToSlug(raw.author || '匿名飞友'),
  };
}

function pageTemplate(title: string, body: string): Response {
  return new Response(
    `<!DOCTYPE html>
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
</html>`,
    { headers: { 'content-type': 'text/html; charset=utf-8' } },
  );
}

function redirect(location: string, cookies: string[] = []): Response {
  const headers = new Headers({ location });
  for (const cookie of cookies) {
    headers.append('set-cookie', cookie);
  }

  return new Response(null, { status: 303, headers });
}

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' },
  });
}

function getCookie(request: Request, name: string): string | null {
  const raw = request.headers.get('cookie');
  if (!raw) return null;

  for (const part of raw.split(';')) {
    const [key, ...rest] = part.trim().split('=');
    if (key === name) return decodeURIComponent(rest.join('='));
  }

  return null;
}

function setCookie(name: string, value: string): string {
  return `${name}=${
    encodeURIComponent(value)
  }; Path=/; HttpOnly; SameSite=Lax; Max-Age=31536000`;
}

async function openKvForRuntime() {
  const deploymentId = Deno.env.get('DENO_DEPLOYMENT_ID');
  const kvPath = Deno.env.get('DENO_KV_PATH') ?? './data/chainbird.sqlite3';

  if (deploymentId) return await Deno.openKv();

  await Deno.mkdir('./data', { recursive: true });
  return await Deno.openKv(kvPath);
}

function toAuthor(value: FormDataEntryValue | null): string {
  const clean = String(value ?? '').trim().slice(0, 24);
  return clean || '匿名飞友';
}

function toContent(value: FormDataEntryValue | null): string {
  return String(value ?? '').trim().replaceAll('\r\n', '\n').slice(0, 280);
}

function viewerIdFromRequest(request: Request): string | null {
  return getCookie(request, 'chainbird_viewer');
}

function ensureViewerId(
  request: Request,
): { viewerId: string; cookie?: string } {
  const existing = viewerIdFromRequest(request);
  if (existing) return { viewerId: existing };

  const viewerId = crypto.randomUUID();
  return { viewerId, cookie: setCookie('chainbird_viewer', viewerId) };
}

function formatTime(timestamp: number): string {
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
    timeZone: 'Asia/Shanghai',
  }).format(new Date(timestamp));
}

function formatFullDate(timestamp: number): string {
  return new Intl.DateTimeFormat('zh-CN', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Shanghai',
  }).format(new Date(timestamp));
}

function formatCount(value: number): string {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 10_000) return `${(value / 10_000).toFixed(1)}万`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}K`;
  return String(value);
}

function hashtagMatches(content: string): string[] {
  return Array.from(content.matchAll(/#[\p{L}\p{N}_]+/gu)).map((match) =>
    match[0]
  );
}

function renderText(content: string): string {
  const matches = Array.from(content.matchAll(/#[\p{L}\p{N}_]+/gu));
  let html = '';
  let cursor = 0;

  for (const match of matches) {
    const start = match.index ?? 0;
    const tag = match[0];
    html += escapeHtml(content.slice(cursor, start)).replaceAll('\n', '<br />');
    html += `<a href="/search?q=${encodeURIComponent(tag)}">${
      escapeHtml(tag)
    }</a>`;
    cursor = start + tag.length;
  }

  html += escapeHtml(content.slice(cursor)).replaceAll('\n', '<br />');
  return html;
}

function initials(author: string): string {
  return Array.from(author.trim()).slice(0, 2).join('').toUpperCase() || 'CB';
}

async function createTweet(
  author: string,
  content: string,
  parentId: string | null,
): Promise<TweetRecord> {
  const id = crypto.randomUUID();
  const createdAt = Date.now();
  const authorSlug = authorToSlug(author);
  const tweet: TweetRecord = {
    id,
    author,
    authorSlug,
    content,
    parentId,
    createdAt,
  };

  const commit = await kv.atomic()
    .set(['tweets', id], tweet)
    .set(['timeline', createdAt, id], id)
    .set(['author_timeline', authorSlug, createdAt, id], id)
    .set(
      parentId
        ? ['reply_timeline', createdAt, id]
        : ['root_timeline', createdAt, id],
      id,
    )
    .commit();

  if (!commit.ok) throw new Error('Failed to store tweet');

  if (parentId) {
    await kv.set(['children', parentId, createdAt, id], id);
    await updateMetric('replies', parentId, 1);
  }

  return tweet;
}

async function getTweet(id: string): Promise<TweetRecord | null> {
  const result = await kv.get<TweetRecord>(['tweets', id]);
  return normalizeTweet(result.value);
}

async function listTimeline(
  prefix: Deno.KvKey,
  limit: number,
): Promise<TweetRecord[]> {
  const ids: string[] = [];
  for await (
    const entry of kv.list<string>({ prefix }, { reverse: true, limit })
  ) {
    ids.push(entry.value);
  }

  if (!ids.length) return [];

  const entries = await Promise.all(
    ids.map((id) => kv.get<TweetRecord>(['tweets', id])),
  );
  return entries.flatMap((entry) =>
    normalizeTweet(entry.value) ? [normalizeTweet(entry.value)!] : []
  );
}

async function listChildren(parentId: string): Promise<TweetRecord[]> {
  const ids: string[] = [];
  for await (
    const entry of kv.list<string>({ prefix: ['children', parentId] })
  ) {
    ids.push(entry.value);
  }

  if (!ids.length) return [];
  const entries = await Promise.all(
    ids.map((id) => kv.get<TweetRecord>(['tweets', id])),
  );
  return entries.flatMap((entry) =>
    normalizeTweet(entry.value) ? [normalizeTweet(entry.value)!] : []
  );
}

async function listAuthorTweets(
  authorSlug: string,
  limit: number,
): Promise<TweetRecord[]> {
  return await listTimeline(['author_timeline', authorSlug], limit);
}

async function listBookmarkedTweets(
  viewerId: string,
  limit: number,
): Promise<TweetRecord[]> {
  const bookmarks: Array<{ id: string; ts: number }> = [];
  for await (
    const entry of kv.list<number>({ prefix: ['viewer_bookmarks', viewerId] })
  ) {
    const id = String(entry.key[2]);
    bookmarks.push({ id, ts: entry.value ?? 0 });
  }

  bookmarks.sort((a, b) => b.ts - a.ts);
  const ids = bookmarks.slice(0, limit).map((item) => item.id);
  if (!ids.length) return [];

  const entries = await Promise.all(
    ids.map((id) => kv.get<TweetRecord>(['tweets', id])),
  );
  return entries.flatMap((entry) =>
    normalizeTweet(entry.value) ? [normalizeTweet(entry.value)!] : []
  );
}

async function getAncestorChain(tweet: TweetRecord): Promise<TweetRecord[]> {
  const chain: TweetRecord[] = [];
  let current = tweet;

  while (current.parentId) {
    const parent = await getTweet(current.parentId);
    if (!parent) break;
    chain.unshift(parent);
    current = parent;
  }

  return chain;
}

async function buildThreadNode(
  tweet: TweetRecord,
  viewerId: string | null,
): Promise<ThreadNode> {
  const children = await listChildren(tweet.id);
  const childBundles = await hydrateTweets(children, viewerId);
  const nodes: ThreadNode[] = [];

  for (const bundle of childBundles) {
    nodes.push(await buildThreadNode(bundle.tweet, viewerId));
  }

  return {
    bundle: (await hydrateTweets([tweet], viewerId))[0],
    children: nodes,
  };
}

async function updateMetric(
  metric: MetricName,
  tweetId: string,
  delta: number,
): Promise<number> {
  const key = ['metrics', metric, tweetId] as const;

  while (true) {
    const current = await kv.get<number>(key);
    const next = Math.max(0, (current.value ?? 0) + delta);
    const commit = await kv.atomic().check(current).set(key, next).commit();
    if (commit.ok) return next;
  }
}

async function toggleEngagement(
  tweetId: string,
  engagement: EngagementName,
  viewerId: string,
): Promise<boolean> {
  const metric = engagement === 'like'
    ? 'likes'
    : engagement === 'repost'
    ? 'reposts'
    : 'bookmarks';
  const engagementKey = ['engagement', engagement, tweetId, viewerId] as const;
  const metricKey = ['metrics', metric, tweetId] as const;
  const bookmarkKey = ['viewer_bookmarks', viewerId, tweetId] as const;

  while (true) {
    const entries = await Promise.all([
      kv.get<number>(engagementKey),
      kv.get<number>(metricKey),
      kv.get<number>(bookmarkKey),
    ]);
    const [engagementEntry, metricEntry] = entries;
    const isActive = Boolean(engagementEntry.value);
    const nextCount = Math.max(
      0,
      (metricEntry.value ?? 0) + (isActive ? -1 : 1),
    );

    const atomic = kv.atomic()
      .check(engagementEntry)
      .check(metricEntry)
      .set(metricKey, nextCount);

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

async function hydrateTweets(
  tweets: TweetRecord[],
  viewerId: string | null,
): Promise<TweetBundle[]> {
  if (!tweets.length) return [];

  const parentIds = [
    ...new Set(
      tweets.flatMap((tweet) => tweet.parentId ? [tweet.parentId] : []),
    ),
  ];
  const parentEntries = parentIds.length
    ? await Promise.all(
      parentIds.map((id) => kv.get<TweetRecord>(['tweets', id])),
    )
    : [];
  const parentMap = new Map<string, TweetRecord>();
  parentEntries.forEach((entry, index) => {
    const parent = normalizeTweet(entry.value);
    if (parent) parentMap.set(parentIds[index], parent);
  });

  const metricKeys = tweets.flatMap((tweet) =>
    metricOrder.map((metric) => ['metrics', metric, tweet.id] as const)
  );
  const metricEntries = metricKeys.length
    ? await Promise.all(metricKeys.map((key) => kv.get<number>(key)))
    : [];

  const viewerKeys = viewerId
    ? tweets.flatMap((tweet) =>
      engagementOrder.map((engagement) =>
        ['engagement', engagement, tweet.id, viewerId] as const
      )
    )
    : [];
  const viewerEntries = viewerKeys.length
    ? await Promise.all(viewerKeys.map((key) => kv.get<number>(key)))
    : [];

  return tweets.map((tweet, index) => {
    const metrics = {
      replies: metricEntries[index * 4 + 0]?.value ?? 0,
      likes: metricEntries[index * 4 + 1]?.value ?? 0,
      reposts: metricEntries[index * 4 + 2]?.value ?? 0,
      bookmarks: metricEntries[index * 4 + 3]?.value ?? 0,
    };

    const viewerOffset = index * 3;
    const viewer = {
      like: viewerId ? Boolean(viewerEntries[viewerOffset + 0]?.value) : false,
      repost: viewerId
        ? Boolean(viewerEntries[viewerOffset + 1]?.value)
        : false,
      bookmark: viewerId
        ? Boolean(viewerEntries[viewerOffset + 2]?.value)
        : false,
    };

    return {
      tweet,
      metrics,
      viewer,
      parent: tweet.parentId ? parentMap.get(tweet.parentId) ?? null : null,
    };
  });
}

async function searchTimeline(
  query: string,
  limit: number,
): Promise<TweetRecord[]> {
  const feed = await listTimeline(['timeline'], 180);
  const lowered = query.trim().toLowerCase();

  return feed.filter((tweet) => {
    const haystack = `${tweet.author} ${tweet.content} #${
      hashtagMatches(tweet.content).join(' ')
    }`.toLowerCase();
    return haystack.includes(lowered);
  }).slice(0, limit);
}

async function collectTrends(): Promise<TrendItem[]> {
  const recent = await listTimeline(['timeline'], 120);
  const tagCounts = new Map<string, number>();
  const authorCounts = new Map<string, number>();

  for (const tweet of recent) {
    authorCounts.set(
      tweet.authorSlug,
      (authorCounts.get(tweet.authorSlug) ?? 0) + 1,
    );
    for (const tag of hashtagMatches(tweet.content)) {
      tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
    }
  }

  const tags = [...tagCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([label, count]) => ({
      label,
      count,
      href: `/search?q=${encodeURIComponent(label)}`,
    }));

  if (tags.length >= 3) return tags;

  const authors = recent.reduce<TrendItem[]>((items, tweet) => {
    if (items.find((item) => item.label === `@${tweet.author}`)) return items;
    items.push({
      label: `@${tweet.author}`,
      count: authorCounts.get(tweet.authorSlug) ?? 1,
      href: `/u/${encodeURIComponent(tweet.authorSlug)}`,
    });
    return items;
  }, []);

  return [...tags, ...authors].slice(0, 5);
}

function currentPath(request: Request): string {
  const url = new URL(request.url);
  return `${url.pathname}${url.search}`;
}

function renderNav(pathname: string, author: string): string {
  const items = [
    { href: '/', label: '主页', icon: '⌂', active: pathname === '/' },
    {
      href: '/explore',
      label: '探索',
      icon: '#',
      active: pathname === '/explore' || pathname === '/search',
    },
    {
      href: '/?tab=threads',
      label: '线程',
      icon: '⋮',
      active: pathname === '/',
    },
    {
      href: '/bookmarks',
      label: '书签',
      icon: '✦',
      active: pathname === '/bookmarks',
    },
  ];

  return `
    <aside class="left-rail">
      <div class="rail-sticky">
        <a href="/" class="brand" aria-label="${escapeHtml(appTitle)}">cb</a>
        <nav class="nav-list">
          ${
    items.map((item) => `
            <a class="nav-link ${
      item.active ? 'active' : ''
    }" href="${item.href}">
              <span class="nav-icon">${item.icon}</span>
              <span class="nav-label">${item.label}</span>
            </a>
          `).join('')
  }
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

function renderSearchBox(query: string): string {
  return `
    <form class="search-form" method="get" action="/search">
      <label class="search-shell">
        <span>⌕</span>
        <input name="q" value="${
    escapeHtml(query)
  }" placeholder="搜索推文、作者、话题" />
      </label>
    </form>
  `;
}

function renderRightRail(
  query: string,
  trends: TrendItem[],
  activeAuthors: TweetRecord[],
): string {
  const authorRows = activeAuthors.slice(0, 3).map((tweet) => `
    <a class="side-row" href="/u/${encodeURIComponent(tweet.authorSlug)}">
      <strong>@${escapeHtml(tweet.author)}</strong>
      <span class="tiny-label">最近还在接龙 · ${
    escapeHtml(formatTime(tweet.createdAt))
  }</span>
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
            ${
    trends.length
      ? trends.map((trend) => `
          <a class="side-row" href="${trend.href}">
            <span class="tiny-label">正在讨论</span>
            <strong>${escapeHtml(trend.label)}</strong>
            <span class="tiny-label">${
        escapeHtml(formatCount(trend.count))
      } 条相关内容</span>
          </a>
        `).join('')
      : `
          <div class="side-row">
            <strong>#chainbird</strong>
            <span class="tiny-label">发几条带话题的推文，这里就会开始滚动起来。</span>
          </div>
        `
  }
          </div>
        </section>
        <section class="side-card">
          <div class="side-card-header">
            <h3>值得串楼的人</h3>
          </div>
          <div class="side-card-body">${
    authorRows || `
            <div class="side-row">
              <strong>还没有活跃作者</strong>
              <span class="tiny-label">先从你的第一条链开始。</span>
            </div>
          `
  }</div>
        </section>
        <div class="footer-note">
          参考 Twitter/X 的三栏信息流结构重做，但保留匿名和链状回复作为核心玩法。
        </div>
      </div>
    </aside>
  `;
}

function renderHeader(
  title: string,
  subtitle: string,
  rightLabel = '',
): string {
  return `
    <header class="header-bar">
      <div class="header-title">
        <h1>${escapeHtml(title)}</h1>
        <span class="tiny-label">${escapeHtml(subtitle)}</span>
      </div>
      ${
    rightLabel
      ? `<span class="tiny-label">${escapeHtml(rightLabel)}</span>`
      : ''
  }
    </header>
  `;
}

function renderTabs(activeTab: string): string {
  const tabs = [
    { href: '/?tab=for-you', label: 'For you', key: 'for-you' },
    { href: '/?tab=threads', label: 'Threads', key: 'threads' },
    { href: '/?tab=replies', label: 'Replies', key: 'replies' },
  ];

  return `
    <div class="tabs">
      ${
    tabs.map((tab) => `
        <a class="tab ${
      activeTab === tab.key ? 'active' : ''
    }" href="${tab.href}">
          ${tab.label}
        </a>
      `).join('')
  }
    </div>
  `;
}

function renderComposer(options: {
  action: string;
  title: string;
  defaultAuthor: string;
  submitLabel: string;
  placeholder: string;
  redirectTo: string;
}) {
  return `
    <form id="composer" class="composer" method="post" action="${
    escapeHtml(options.action)
  }" data-composer>
      <div class="avatar">${
    escapeHtml(initials(options.defaultAuthor || '匿名'))
  }</div>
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
        <input type="hidden" name="redirectTo" value="${
    escapeHtml(options.redirectTo)
  }" />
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
            <button class="primary-button" type="submit">${
    escapeHtml(options.submitLabel)
  }</button>
          </div>
        </div>
      </div>
    </form>
  `;
}

function renderActionForm(
  tweetId: string,
  action: EngagementName,
  active: boolean,
  count: number,
  redirectTo: string,
): string {
  const labels = {
    like: { icon: '♡', activeIcon: '♥', className: 'active-like' },
    repost: { icon: '⟲', activeIcon: '⟲', className: 'active-repost' },
    bookmark: { icon: '⧉', activeIcon: '⧉', className: 'active-bookmark' },
  };
  const style = labels[action];

  return `
    <form class="action-form" method="post" action="/tweet/${tweetId}/${action}">
      <input type="hidden" name="redirectTo" value="${
    escapeHtml(redirectTo)
  }" />
      <button class="action-btn ${active ? style.className : ''}" type="submit">
        <span>${active ? style.activeIcon : style.icon}</span>
        <span class="metric">${escapeHtml(formatCount(count))}</span>
      </button>
    </form>
  `;
}

function renderTweet(bundle: TweetBundle, redirectTo: string): string {
  const { tweet, metrics, viewer, parent } = bundle;

  return `
    <article class="tweet">
      <a href="/u/${encodeURIComponent(tweet.authorSlug)}" class="avatar">
        ${escapeHtml(initials(tweet.author))}
      </a>
      <div class="tweet-body">
        ${
    parent
      ? `
          <div class="reply-context">
            回复给 <a href="/u/${encodeURIComponent(parent.authorSlug)}">@${
        escapeHtml(parent.author)
      }</a>
            · <a href="/t/${escapeHtml(parent.id)}">查看上条</a>
          </div>
        `
      : ''
  }
        <div class="tweet-head">
          <a class="profile-link" href="/u/${
    encodeURIComponent(tweet.authorSlug)
  }">${escapeHtml(tweet.author)}</a>
          <span class="tweet-meta">@${escapeHtml(tweet.authorSlug)}</span>
          <span class="tweet-meta">·</span>
          <a class="tweet-meta" href="/t/${escapeHtml(tweet.id)}" title="${
    escapeHtml(formatFullDate(tweet.createdAt))
  }">
            ${escapeHtml(formatTime(tweet.createdAt))}
          </a>
        </div>
        <div class="tweet-text">${renderText(tweet.content)}</div>
        <div class="chip-row">
          ${
    parent
      ? `<span class="chip">链式回复</span>`
      : '<span class="chip">原创线程</span>'
  }
          <a class="chip" href="/t/${escapeHtml(tweet.id)}">进入详情</a>
        </div>
        <div class="tweet-actions">
          <a class="reply-link" href="/t/${escapeHtml(tweet.id)}#composer">
            <span>↩</span>
            <span class="metric">${
    escapeHtml(formatCount(metrics.replies))
  }</span>
          </a>
          ${
    renderActionForm(tweet.id, 'like', viewer.like, metrics.likes, redirectTo)
  }
          ${
    renderActionForm(
      tweet.id,
      'repost',
      viewer.repost,
      metrics.reposts,
      redirectTo,
    )
  }
          ${
    renderActionForm(
      tweet.id,
      'bookmark',
      viewer.bookmark,
      metrics.bookmarks,
      redirectTo,
    )
  }
        </div>
      </div>
    </article>
  `;
}

function renderFeed(
  bundles: TweetBundle[],
  redirectTo: string,
  emptyText: string,
): string {
  if (!bundles.length) {
    return `<div class="empty-state">${escapeHtml(emptyText)}</div>`;
  }

  return `<div class="feed">${
    bundles.map((bundle) => renderTweet(bundle, redirectTo)).join('')
  }</div>`;
}

function renderThreadTree(node: ThreadNode, redirectTo: string): string {
  const children = node.children.length
    ? `<div class="thread-column">${
      node.children.map((child) => renderThreadTree(child, redirectTo)).join('')
    }</div>`
    : '';

  return `
    <div class="thread-section">
      ${renderTweet(node.bundle, redirectTo)}
      ${children}
    </div>
  `;
}

function renderLayout(
  request: Request,
  center: string,
  rightQuery: string,
  trends: TrendItem[],
  activeAuthors: TweetRecord[],
): Response {
  const pathname = new URL(request.url).pathname;
  const author = getCookie(request, 'chainbird_author') ?? '';

  return pageTemplate(
    `${appTitle} · 匿名链状推特`,
    `
      <main class="page-shell">
        ${renderNav(pathname, author)}
        <section class="center-column">${center}</section>
        ${renderRightRail(rightQuery, trends, activeAuthors)}
      </main>
    `,
  );
}

async function renderHome(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const tab = url.searchParams.get('tab') ?? 'for-you';
  const viewerId = viewerIdFromRequest(request);
  const author = getCookie(request, 'chainbird_author') ?? '';
  const redirectTo = currentPath(request);

  const tweets = tab === 'threads'
    ? await listTimeline(['root_timeline'], 40)
    : tab === 'replies'
    ? await listTimeline(['reply_timeline'], 40)
    : await listTimeline(['timeline'], 60);
  const [bundles, trends, activeAuthors] = await Promise.all([
    hydrateTweets(tweets, viewerId),
    collectTrends(),
    listTimeline(['timeline'], 6),
  ]);

  const center = `
    ${
    renderHeader(
      '主页',
      '像 Twitter 一样滚动，但每条讨论都能顺着链追下去',
      `${bundles.length} 条结果`,
    )
  }
    ${renderTabs(tab)}
    ${
    renderComposer({
      action: '/tweets',
      title: tab === 'replies' ? '发一条新回复' : '发一条新推文',
      defaultAuthor: author,
      submitLabel: 'Post',
      placeholder: '发生了什么？支持 #话题，点进详情页继续接成链。',
      redirectTo,
    })
  }
    ${
    renderFeed(
      bundles,
      redirectTo,
      '这里还没有内容。发第一条试试，把整条回复链拉起来。',
    )
  }
  `;

  return renderLayout(request, center, '', trends, activeAuthors);
}

async function renderThread(request: Request, id: string): Promise<Response> {
  const tweet = await getTweet(id);
  if (!tweet) {
    return pageTemplate(
      '推文不存在',
      `<main class="page-shell"><section class="center-column">${
        renderHeader('推文不存在', '你打开了一个无效链接')
      }<div class="empty-state"><a class="back-link" href="/">← 返回首页</a></div></section></main>`,
    );
  }

  const viewerId = viewerIdFromRequest(request);
  const author = getCookie(request, 'chainbird_author') ?? '';
  const redirectTo = currentPath(request);
  const [ancestors, children, currentBundle, trends, activeAuthors] =
    await Promise.all([
      getAncestorChain(tweet),
      listChildren(tweet.id),
      hydrateTweets([tweet], viewerId),
      collectTrends(),
      listTimeline(['timeline'], 6),
    ]);

  const ancestorBundles = await hydrateTweets(ancestors, viewerId);
  const childBundles = await hydrateTweets(children, viewerId);
  const childNodes = await Promise.all(
    childBundles.map((bundle) => buildThreadNode(bundle.tweet, viewerId)),
  );

  const center = `
    ${renderHeader('帖子', '链状详情', formatFullDate(tweet.createdAt))}
    <div class="feed">
      <div class="empty-state" style="padding-bottom: 10px;"><a class="back-link" href="/">← 返回主页</a></div>
      ${
    ancestorBundles.map((bundle) => renderTweet(bundle, redirectTo)).join('')
  }
      ${renderTweet(currentBundle[0], redirectTo)}
    </div>
    <div class="stats-grid">
      <div class="stat-box"><span class="tiny-label">回复</span><strong>${
    escapeHtml(formatCount(currentBundle[0].metrics.replies))
  }</strong></div>
      <div class="stat-box"><span class="tiny-label">点赞</span><strong>${
    escapeHtml(formatCount(currentBundle[0].metrics.likes))
  }</strong></div>
      <div class="stat-box"><span class="tiny-label">转发</span><strong>${
    escapeHtml(formatCount(currentBundle[0].metrics.reposts))
  }</strong></div>
    </div>
    ${
    renderComposer({
      action: `/reply/${tweet.id}`,
      title: `回复 @${tweet.author}`,
      defaultAuthor: author,
      submitLabel: 'Reply',
      placeholder: '继续往下接，让这个线程长出新的分支。',
      redirectTo,
    })
  }
    ${
    childNodes.length
      ? `<div class="feed">${
        childNodes.map((node) => renderThreadTree(node, redirectTo)).join('')
      }</div>`
      : '<div class="empty-state">还没有回复。你可以先接上第一层。</div>'
  }
  `;

  return renderLayout(request, center, '', trends, activeAuthors);
}

async function renderProfile(
  request: Request,
  authorSlug: string,
): Promise<Response> {
  const viewerId = viewerIdFromRequest(request);
  const tweets = await listAuthorTweets(authorSlug, 50);
  const bundles = await hydrateTweets(tweets, viewerId);
  const authorName = tweets[0]?.author ?? decodeURIComponent(authorSlug);
  const rootCount = tweets.filter((tweet) => !tweet.parentId).length;
  const replyCount = tweets.length - rootCount;
  const trends = await collectTrends();
  const activeAuthors = await listTimeline(['timeline'], 6);

  const center = `
    ${renderHeader(authorName, '匿名资料页')}
    <section class="profile-hero">
      <div class="avatar">${escapeHtml(initials(authorName))}</div>
      <h1>${escapeHtml(authorName)}</h1>
      <p>@${
    escapeHtml(authorSlug)
  } · 这个匿名身份发过 ${tweets.length} 条内容，其中 ${replyCount} 条是回复。</p>
    </section>
    <div class="stats-grid">
      <div class="stat-box"><span class="tiny-label">全部内容</span><strong>${
    escapeHtml(formatCount(tweets.length))
  }</strong></div>
      <div class="stat-box"><span class="tiny-label">原创线程</span><strong>${
    escapeHtml(formatCount(rootCount))
  }</strong></div>
      <div class="stat-box"><span class="tiny-label">链式回复</span><strong>${
    escapeHtml(formatCount(replyCount))
  }</strong></div>
    </div>
    ${renderFeed(bundles, currentPath(request), '这个匿名身份还没有发过内容。')}
  `;

  return renderLayout(request, center, '', trends, activeAuthors);
}

async function renderSearch(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const query = (url.searchParams.get('q') ?? '').trim();
  const viewerId = viewerIdFromRequest(request);
  const [results, trends, activeAuthors] = await Promise.all([
    query ? searchTimeline(query, 60) : listTimeline(['timeline'], 40),
    collectTrends(),
    listTimeline(['timeline'], 6),
  ]);
  const bundles = await hydrateTweets(results, viewerId);

  const center = `
    ${
    renderHeader(
      query ? `搜索：${query}` : '探索',
      query ? '匹配到的推文和链条' : '看看最近的热点与活跃讨论',
    )
  }
    ${
    renderFeed(
      bundles,
      currentPath(request),
      query
        ? '没有搜到结果。试试作者名、关键词或 #话题。'
        : '还没有可探索的内容。',
    )
  }
  `;

  return renderLayout(request, center, query, trends, activeAuthors);
}

async function renderBookmarks(request: Request): Promise<Response> {
  const viewerId = viewerIdFromRequest(request);
  const [trends, activeAuthors] = await Promise.all([
    collectTrends(),
    listTimeline(['timeline'], 6),
  ]);

  if (!viewerId) {
    const center = `
      ${renderHeader('书签', '你还没有收藏任何内容')}
      <div class="empty-state">先去主页或线程里点一下收藏，再回来这里看。</div>
    `;
    return renderLayout(request, center, '', trends, activeAuthors);
  }

  const bundles = await hydrateTweets(
    await listBookmarkedTweets(viewerId, 60),
    viewerId,
  );
  const center = `
    ${renderHeader('书签', '按你自己的浏览器维度保存')}
    ${renderFeed(bundles, currentPath(request), '还没有收藏的推文。')}
  `;

  return renderLayout(request, center, '', trends, activeAuthors);
}

async function handleCreateTweet(
  request: Request,
  parentId: string | null,
): Promise<Response> {
  const formData = await request.formData();
  const author = toAuthor(formData.get('author'));
  const content = toContent(formData.get('content'));
  const redirectTo = String(formData.get('redirectTo') ?? '/');
  const viewerState = ensureViewerId(request);

  if (!content) return new Response('内容不能为空', { status: 400 });

  if (parentId && !await getTweet(parentId)) {
    return new Response('父推文不存在', { status: 404 });
  }

  const tweet = await createTweet(author, content, parentId);
  const cookies = [setCookie('chainbird_author', author)];
  if (viewerState.cookie) cookies.push(viewerState.cookie);

  return redirect(parentId ? `/t/${tweet.id}` : redirectTo, cookies);
}

async function handleToggleEngagement(
  request: Request,
  tweetId: string,
  engagement: EngagementName,
): Promise<Response> {
  const formData = await request.formData();
  const redirectTo = String(formData.get('redirectTo') ?? '/');
  if (!await getTweet(tweetId)) {
    return new Response('推文不存在', { status: 404 });
  }

  const viewerState = ensureViewerId(request);
  await toggleEngagement(tweetId, engagement, viewerState.viewerId);

  return redirect(
    redirectTo,
    viewerState.cookie ? [viewerState.cookie] : [],
  );
}

function routeMatch(pathname: string, pattern: RegExp): string | null {
  const match = pathname.match(pattern);
  return match?.[1] ?? null;
}

const kv = await openKvForRuntime();
const port = Number(Deno.env.get('PORT') ?? '8000');

Deno.serve({ port }, async (request) => {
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
    const bundles = await hydrateTweets(
      await listTimeline(['timeline'], 40),
      viewerId,
    );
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

  const actionMatch = pathname.match(
    /^\/tweet\/([a-f0-9-]+)\/(like|repost|bookmark)$/i,
  );
  if (request.method === 'POST' && actionMatch) {
    return await handleToggleEngagement(
      request,
      actionMatch[1],
      actionMatch[2].toLowerCase() as EngagementName,
    );
  }

  return new Response('Not Found', { status: 404 });
});
