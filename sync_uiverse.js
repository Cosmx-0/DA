/**
 * UIForge Multi-Source Official Open-Source Synchronizer
 *
 * Syncs ONLY from official MIT-licensed GitHub repositories via GitHub API:
 * 1. uiverse-io/galaxy  (Pure CSS & Tailwind community components)
 * 2. markmead/hyperui   (Actively updated 2026 Tailwind HTML components, Zero-JS)
 *
 * Safety & Efficiency Features:
 * - Ultra-economical SHA check (only 2 GitHub API calls/day if unchanged).
 * - Double Deduplication: ID/Key check + SHA-256 Content Hash of normalized HTML+CSS.
 * - Zero-JS Safety Filter before ingesting any component.
 * - Automatically updates data/<category>.js, data/manifest.js, data/initial_components.js,
 *   and data/sync_state.json.
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');

const WORKSPACE_DIR = __dirname;
const DATA_DIR = path.join(WORKSPACE_DIR, 'data');
const SYNC_STATE_FILE = path.join(DATA_DIR, 'sync_state.json');

const GALAXY_API = 'https://api.github.com/repos/uiverse-io/galaxy';
const GALAXY_RAW = 'https://raw.githubusercontent.com/uiverse-io/galaxy/main';

const HYPERUI_API = 'https://api.github.com/repos/markmead/hyperui';
const HYPERUI_RAW = 'https://raw.githubusercontent.com/markmead/hyperui/main';

const CONCURRENCY = 10;

const CATEGORY_MAP = {
  'Buttons':         { name: 'Buttons',        file: 'buttons.js' },
  'Cards':           { name: 'Cards',          file: 'cards.js' },
  'Checkboxes':      { name: 'Checkboxes',     file: 'checkboxes.js' },
  'Forms':           { name: 'Forms',          file: 'forms.js' },
  'Inputs':          { name: 'Inputs',         file: 'inputs.js' },
  'Notifications':   { name: 'Notifications',  file: 'notifications.js' },
  'Patterns':        { name: 'Patterns',       file: 'patterns.js' },
  'Radio-buttons':   { name: 'Radio Buttons',  file: 'radio_buttons.js' },
  'Toggle-switches': { name: 'Toggles',        file: 'toggles.js' },
  'Tooltips':        { name: 'Tooltips',       file: 'tooltips.js' },
  'loaders':         { name: 'Loaders',        file: 'loaders.js' },
};

// Maps HyperUI `public/examples/<group>/<folder>` -> UIForge category metadata
const HYPERUI_CATEGORY_MAP = {
  'marketing/buttons':          CATEGORY_MAP['Buttons'],
  'neobrutalism/buttons':       CATEGORY_MAP['Buttons'],
  'application/button-groups':  CATEGORY_MAP['Buttons'],
  'marketing/cards':            CATEGORY_MAP['Cards'],
  'marketing/blog-cards':       CATEGORY_MAP['Cards'],
  'marketing/product-cards':    CATEGORY_MAP['Cards'],
  'neobrutalism/cards':         CATEGORY_MAP['Cards'],
  'application/checkboxes':     CATEGORY_MAP['Checkboxes'],
  'neobrutalism/checkboxes':    CATEGORY_MAP['Checkboxes'],
  'application/inputs':         CATEGORY_MAP['Inputs'],
  'neobrutalism/inputs':        CATEGORY_MAP['Inputs'],
  'application/selects':        CATEGORY_MAP['Inputs'],
  'neobrutalism/selects':       CATEGORY_MAP['Inputs'],
  'application/toggles':        CATEGORY_MAP['Toggle-switches'],
  'application/loaders':        CATEGORY_MAP['loaders'],
  'application/progress-bars':  CATEGORY_MAP['loaders'],
  'neobrutalism/progress-bars': CATEGORY_MAP['loaders'],
  'application/radio-groups':   CATEGORY_MAP['Radio-buttons'],
  'application/form-layouts':   CATEGORY_MAP['Forms'],
  'marketing/contact-forms':    CATEGORY_MAP['Forms'],
  'marketing/newsletter-signup':CATEGORY_MAP['Forms'],
  'application/toasts':         CATEGORY_MAP['Notifications'],
  'neobrutalism/alerts':        CATEGORY_MAP['Notifications'],
  'marketing/announcements':    CATEGORY_MAP['Notifications'],
};

async function fetchUpstream(url, asJson = false) {
  const headers = { 'User-Agent': 'uiforge-synchronizer/2.1' };
  if (process.env.GITHUB_TOKEN) {
    headers['Authorization'] = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} from ${url}`);
  }
  return asJson ? res.json() : res.text();
}

function loadSyncState() {
  if (fs.existsSync(SYNC_STATE_FILE)) {
    try {
      return JSON.parse(fs.readFileSync(SYNC_STATE_FILE, 'utf8'));
    } catch (e) {}
  }
  return { lastCommitSha: null, hyperuiCommitSha: null, lastSync: null, totalSynced: 0 };
}

function saveSyncState(state) {
  fs.writeFileSync(SYNC_STATE_FILE, JSON.stringify(state, null, 2), 'utf8');
}

function computeContentHash(html, css) {
  const norm = (String(html || '') + '\n' + String(css || ''))
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
  return crypto.createHash('sha256').update(norm).digest('hex');
}

function isSafeHtmlCss(html, css) {
  const h = String(html || '');
  const c = String(css || '');
  if (!h.trim()) return false;
  if (/<script\b|javascript:/i.test(h)) return false;
  if (/\son[a-z]+\s*=/i.test(h)) return false;
  if (/<(iframe|object|embed)\b/i.test(h)) return false;
  if (/<\/style/i.test(c)) return false;
  return true;
}

function loadCategoryItems(filename, categoryName) {
  const filePath = path.join(DATA_DIR, filename);
  if (!fs.existsSync(filePath)) return [];
  try {
    const code = fs.readFileSync(filePath, 'utf8');
    const sandbox = { window: {} };
    vm.createContext(sandbox);
    vm.runInContext(code, sandbox);
    if (sandbox.window.UIVERSE_DATA && Array.isArray(sandbox.window.UIVERSE_DATA[categoryName])) {
      return sandbox.window.UIVERSE_DATA[categoryName];
    }
  } catch (err) {
    console.warn(`[Sync] Warning parsing ${filename} via VM:`, err.message);
  }
  return [];
}

function saveCategoryItems(filename, categoryName, items) {
  const filePath = path.join(DATA_DIR, filename);
  const content = `/**
 * UIForge Synced Data (Uiverse.io + HyperUI) - ${categoryName}
 * Updated: ${new Date().toISOString()}
 * Total: ${items.length}
 */

window.UIVERSE_DATA = window.UIVERSE_DATA || {};
window.UIVERSE_DATA['${categoryName}'] = ${JSON.stringify(items, null, 2)};
`;
  fs.writeFileSync(filePath, content, 'utf8');
}

function updateManifest(categoryCaches) {
  const manifestPath = path.join(DATA_DIR, 'manifest.js');
  const categories = {};
  let total = 0;

  for (const meta of Object.values(CATEGORY_MAP)) {
    const items = categoryCaches[meta.name] || loadCategoryItems(meta.file, meta.name);
    if (items.length > 0) {
      categories[meta.name] = { count: items.length, file: meta.file };
      total += items.length;
    }
  }

  const manifest = {
    total,
    updatedAt: new Date().toISOString(),
    sources: ['uiverse-io/galaxy', 'markmead/hyperui'],
    categories,
  };
  const fileContent = `/**
 * UIForge Components Manifest Metadata
 * Sources: uiverse-io/galaxy + markmead/hyperui (MIT)
 * Updated: ${manifest.updatedAt}
 * Total Components: ${total.toLocaleString()}
 */
window.UIVERSE_MANIFEST = ${JSON.stringify(manifest, null, 2)};
`;
  fs.writeFileSync(manifestPath, fileContent, 'utf8');
  console.log(`📄 [Manifest] Updated data/manifest.js (${total.toLocaleString()} components / ${Object.keys(categories).length} categories)`);
  return total;
}

function updateInitialComponents(categoryCaches, newlySyncedItems = []) {
  const initPath = path.join(DATA_DIR, 'initial_components.js');
  const TARGET_COUNT = 36;
  const picked = [];
  const seen = new Set();

  const tryAdd = (item) => {
    if (!item || !item.id || seen.has(item.id)) return false;
    seen.add(item.id);
    picked.push(item);
    return true;
  };

  // Interleave newly synced items across categories first
  const freshByCat = {};
  for (const item of newlySyncedItems) {
    const cat = item.category || 'Buttons';
    if (!freshByCat[cat]) freshByCat[cat] = [];
    freshByCat[cat].push(item);
  }
  const freshCats = Object.keys(freshByCat);
  let fIdx = 0;
  while (picked.length < 18 && freshCats.length > 0) {
    let added = false;
    for (const cat of freshCats) {
      const candidate = freshByCat[cat][fIdx];
      if (candidate && tryAdd(candidate)) {
        added = true;
        if (picked.length >= 18) break;
      }
    }
    if (!added) break;
    fIdx++;
  }

  // Round-robin fill across all 11 categories
  const catOrder = [
    'Buttons', 'Cards', 'Toggles', 'Inputs', 'Checkboxes',
    'Loaders', 'Forms', 'Radio Buttons', 'Tooltips', 'Patterns', 'Notifications',
  ];
  let round = 0;
  while (picked.length < TARGET_COUNT && round < 12) {
    let added = false;
    for (const cat of catOrder) {
      const list = categoryCaches[cat] || [];
      const candidate = list[round];
      if (candidate && tryAdd(candidate)) {
        added = true;
        if (picked.length >= TARGET_COUNT) break;
      }
    }
    if (!added) break;
    round++;
  }

  const content = `/**
 * UIForge Initial Components Seed (Mixed Categories: Uiverse + HyperUI)
 * Updated: ${new Date().toISOString()}
 * Total: ${picked.length}
 */
window.INITIAL_COMPONENTS = ${JSON.stringify(picked, null, 2)};
`;
  fs.writeFileSync(initPath, content, 'utf8');
  console.log(`⚡ [Initial Seed] Updated data/initial_components.js with ${picked.length} mixed-category components.`);
}

function parseGalaxyFile(rawText, filePath, categoryName) {
  const filename = path.basename(filePath, '.html');
  const parts = filename.split('_');
  const author = parts[0] || 'uiverse';
  const friendlyId = parts.slice(1).join('_') || filename;

  const styleMatch = rawText.match(/<style[^>]*>([\s\S]*?)<\/style>/i);
  const css = styleMatch ? styleMatch[1].trim() : '';
  const html = rawText.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '').trim();
  if (!isSafeHtmlCss(html, css)) return null;

  const tagMatch = css.match(/Tags:\s*([^\*\/]+)/i);
  const tags = tagMatch ? tagMatch[1].split(',').map((t) => t.trim().toLowerCase()) : [];
  const title = friendlyId.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());

  return {
    id: `uiv-${Math.floor(100000 + Math.random() * 900000)}`,
    friendlyId,
    title,
    author,
    category: categoryName,
    likes: 0,
    views: 0,
    liked: false,
    createdAt: new Date().toISOString(),
    html,
    css,
    tags,
    source: 'uiverse-galaxy',
  };
}

function parseHyperUIFile(rawText, filePath, categoryName) {
  const titleMatch = rawText.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  let title = '';
  if (titleMatch) {
    // e.g. "Solid and bordered - Buttons - HyperUI" -> "Solid and bordered"
    title = titleMatch[1].split(' - ')[0].trim();
  }
  const parts = filePath.split('/');
  const group = parts[2] || 'ui';
  const folder = parts[3] || 'component';
  const num = path.basename(filePath, '.html');
  const slug = `hyperui-${group}-${folder}-${num}`.toLowerCase();

  if (!title) {
    title = `${folder.replace(/-/g, ' ')} #${num}`.replace(/\b\w/g, (l) => l.toUpperCase());
  }

  const bodyMatch = rawText.match(/<body([^>]*)>([\s\S]*?)<\/body>/i);
  if (!bodyMatch) return null;

  const bodyAttrs = bodyMatch[1] || '';
  let bodyInner = bodyMatch[2].trim();
  // Strip any script tags just in case before safety check
  bodyInner = bodyInner.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '').trim();

  // Preserve body layout classes (e.g. flex gap-4) inside a clean wrapper div
  const clsMatch = bodyAttrs.match(/class\s*=\s*["']([^"']+)["']/i);
  const html = clsMatch
    ? `<div class="${clsMatch[1]}">\n${bodyInner}\n</div>`
    : bodyInner;

  const css = '';
  if (!isSafeHtmlCss(html, css)) return null;

  return {
    id: `hui-${slug}`,
    friendlyId: slug,
    title: `${title} (HyperUI)`,
    author: 'hyperui',
    category: categoryName,
    likes: 0,
    views: 0,
    liked: false,
    createdAt: new Date().toISOString(),
    html,
    css,
    tags: ['tailwind', 'hyperui', group, folder],
    source: 'markmead/hyperui',
  };
}

async function syncGalaxy(categoryCaches, existingKeys, contentHashes, dirtyCategories, syncState) {
  console.log('\n📦 [1/2 GitHub: uiverse-io/galaxy] Checking latest commit...');
  let latestSha = null;
  try {
    const commits = await fetchUpstream(`${GALAXY_API}/commits?per_page=1`, true);
    if (commits && commits.length > 0) {
      latestSha = commits[0].sha;
      console.log(`📌 [Galaxy] Latest commit: ${latestSha.slice(0, 7)}`);
    }
  } catch (err) {
    console.warn(`[Galaxy] Skipped (${err.message})`);
    return { added: [], latestSha: null };
  }

  if (latestSha && syncState.lastCommitSha === latestSha && !process.argv.includes('--force')) {
    console.log('✅ [Galaxy] Commit SHA unchanged (1 API call used).');
    return { added: [], latestSha };
  }

  const added = [];
  const treeData = await fetchUpstream(`${GALAXY_API}/git/trees/main?recursive=1`, true);
  const htmlEntries = (treeData.tree || []).filter((t) => t.path.endsWith('.html'));
  const missingByCat = {};

  for (const entry of htmlEntries) {
    const parts = entry.path.split('/');
    if (parts.length !== 2) continue;
    const [folder, filename] = parts;
    const catMeta = CATEGORY_MAP[folder];
    if (!catMeta) continue;

    const base = filename.slice(0, -5);
    const fParts = base.split('_');
    const author = (fParts[0] || '').trim().toLowerCase();
    const friendlyId = (fParts.slice(1).join('_') || base).trim().toLowerCase();
    const titleClean = friendlyId.replace(/-/g, ' ');

    if (!existingKeys.has(`${author}_${friendlyId}`) && !existingKeys.has(`${author}_${titleClean}`) && !existingKeys.has(friendlyId)) {
      if (!missingByCat[catMeta.name]) missingByCat[catMeta.name] = [];
      missingByCat[catMeta.name].push({ path: entry.path, meta: catMeta });
    }
  }

  for (const [catName, fileList] of Object.entries(missingByCat)) {
    const targetItems = categoryCaches[catName];
    for (let i = 0; i < fileList.length; i += CONCURRENCY) {
      const chunk = fileList.slice(i, i + CONCURRENCY);
      const results = await Promise.all(
        chunk.map(async (item) => {
          try {
            const rawUrl = `${GALAXY_RAW}/${encodeURIComponent(item.path).replace(/%2F/g, '/')}`;
            const text = await fetchUpstream(rawUrl, false);
            return parseGalaxyFile(text, item.path, catName);
          } catch (e) {
            return null;
          }
        })
      );
      results.forEach((parsed) => {
        if (!parsed) return;
        const hash = computeContentHash(parsed.html, parsed.css);
        if (contentHashes.has(hash)) return;
        contentHashes.add(hash);
        existingKeys.add(parsed.id.toLowerCase());
        targetItems.unshift(parsed);
        added.push(parsed);
        dirtyCategories.add(catName);
      });
    }
  }

  return { added, latestSha };
}

async function syncHyperUI(categoryCaches, existingKeys, contentHashes, dirtyCategories, syncState) {
  console.log('\n⚡ [2/2 GitHub: markmead/hyperui] Checking latest commit...');
  let latestSha = null;
  try {
    const commits = await fetchUpstream(`${HYPERUI_API}/commits?per_page=1`, true);
    if (commits && commits.length > 0) {
      latestSha = commits[0].sha;
      console.log(`📌 [HyperUI] Latest commit: ${latestSha.slice(0, 7)} (${commits[0].commit.committer.date.slice(0, 10)})`);
    }
  } catch (err) {
    console.warn(`[HyperUI] Skipped (${err.message})`);
    return { added: [], latestSha: null };
  }

  if (latestSha && syncState.hyperuiCommitSha === latestSha && !process.argv.includes('--force')) {
    console.log('✅ [HyperUI] Commit SHA unchanged (1 API call used).');
    return { added: [], latestSha };
  }

  const added = [];
  const treeData = await fetchUpstream(`${HYPERUI_API}/git/trees/HEAD?recursive=1`, true);
  const entries = (treeData.tree || []).filter(
    (t) => t.path.startsWith('public/examples/') && t.path.endsWith('.html') && !t.path.endsWith('-dark.html')
  );

  const missingByCat = {};
  for (const entry of entries) {
    const parts = entry.path.split('/');
    if (parts.length !== 5) continue; // public/examples/<group>/<folder>/<num>.html
    const key = `${parts[2]}/${parts[3]}`;
    const catMeta = HYPERUI_CATEGORY_MAP[key];
    if (!catMeta) continue;

    const num = path.basename(entry.path, '.html');
    const id = `hui-hyperui-${parts[2]}-${parts[3]}-${num}`.toLowerCase();
    if (existingKeys.has(id)) continue;

    if (!missingByCat[catMeta.name]) missingByCat[catMeta.name] = [];
    missingByCat[catMeta.name].push({ path: entry.path, meta: catMeta });
  }

  let dupSkipped = 0;
  for (const [catName, fileList] of Object.entries(missingByCat)) {
    const targetItems = categoryCaches[catName];
    for (let i = 0; i < fileList.length; i += CONCURRENCY) {
      const chunk = fileList.slice(i, i + CONCURRENCY);
      const results = await Promise.all(
        chunk.map(async (item) => {
          try {
            const rawUrl = `${HYPERUI_RAW}/${item.path}`;
            const text = await fetchUpstream(rawUrl, false);
            return parseHyperUIFile(text, item.path, catName);
          } catch (e) {
            return null;
          }
        })
      );
      results.forEach((parsed) => {
        if (!parsed) return;
        const hash = computeContentHash(parsed.html, parsed.css);
        if (contentHashes.has(hash)) {
          dupSkipped++;
          return;
        }
        contentHashes.add(hash);
        existingKeys.add(parsed.id.toLowerCase());
        targetItems.unshift(parsed);
        added.push(parsed);
        dirtyCategories.add(catName);
      });
    }
  }

  console.log(`✨ [HyperUI] Added ${added.length} new Tailwind components (SHA-256 duplicates skipped: ${dupSkipped}).`);
  return { added, latestSha };
}

async function runSync() {
  console.log('================================================================');
  console.log('🚀 [UIForge Sync v2.1] Multi-Source Open-Source Synchronizer');
  console.log('================================================================');

  const syncState = loadSyncState();
  const categoryCaches = {};
  const existingKeys = new Set();
  const contentHashes = new Set();
  const dirtyCategories = new Set();

  for (const meta of Object.values(CATEGORY_MAP)) {
    const items = loadCategoryItems(meta.file, meta.name);
    categoryCaches[meta.name] = items;
    for (const c of items) {
      if (c.id) existingKeys.add(String(c.id).toLowerCase());
      if (c.friendlyId) existingKeys.add(String(c.friendlyId).toLowerCase());
      const a = (c.author || '').trim().toLowerCase();
      const t = (c.title || '').trim().toLowerCase();
      if (t) {
        existingKeys.add(`${a}_${t}`);
        existingKeys.add(t);
      }
      contentHashes.add(computeContentHash(c.html, c.css));
    }
  }
  console.log(`🔍 Indexed ${contentHashes.size.toLocaleString()} unique SHA-256 component hashes.`);

  const gRes = await syncGalaxy(categoryCaches, existingKeys, contentHashes, dirtyCategories, syncState);
  const hRes = await syncHyperUI(categoryCaches, existingKeys, contentHashes, dirtyCategories, syncState);
  const allAdded = [...hRes.added, ...gRes.added];

  for (const catName of dirtyCategories) {
    const meta = Object.values(CATEGORY_MAP).find((m) => m.name === catName);
    if (meta) {
      saveCategoryItems(meta.file, catName, categoryCaches[catName]);
      console.log(`💾 Saved data/${meta.file} (Total: ${categoryCaches[catName].length})`);
    }
  }

  const grandTotal = updateManifest(categoryCaches);
  if (allAdded.length > 0 || process.argv.includes('--refresh-seed')) {
    updateInitialComponents(categoryCaches, allAdded);
  }

  syncState.lastSync = new Date().toISOString();
  if (gRes.latestSha) syncState.lastCommitSha = gRes.latestSha;
  if (hRes.latestSha) syncState.hyperuiCommitSha = hRes.latestSha;
  syncState.totalSynced = grandTotal;
  saveSyncState(syncState);

  console.log('================================================================');
  console.log(`🎉 [Sync Complete] +${allAdded.length} new (${hRes.added.length} HyperUI, ${gRes.added.length} Galaxy). Total: ${grandTotal.toLocaleString()}`);
  console.log('================================================================');
}

if (process.argv.includes('--watch')) {
  runSync().then(() => {
    setInterval(() => runSync().catch(console.error), 6 * 60 * 60 * 1000);
  }).catch(console.error);
} else {
  runSync().catch((err) => {
    console.error('[Sync Fatal]', err);
    process.exit(1);
  });
}
