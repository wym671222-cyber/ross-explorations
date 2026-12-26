import { element, link } from './elements.js';
import { entryVariants, mergePersonalEntries, readPersonalLibrary, savePersonalLibrary } from './personal-library.js';
import { categories, isAudiovisual, isVisualComponent, matchesCategory, originLabels, scenarios } from './taxonomy.js';
import { renderBrowse, renderEntry } from './views.js';

const main = document.querySelector('main');
const filters = document.querySelector('.filter-navigation');
const input = document.querySelector('#search-input');
const form = document.querySelector('.search');
const labUrl = document.querySelector('.lab-link').href;
const movedToLab = new Set(['aurora-atlas', 'comparison-slider', 'one-page-brief']);
const splitVideoCollections = new Map([
  ['video-camera-movements', 'camera-movement'],
  ['video-shot-sizes', 'shot-size'],
  ['zhouluobo-video-camera-basics', 'camera-basics'],
  ['zhouluobo-video-product-shots', 'product-showcase'],
  ['zhouluobo-video-hooks-transitions', 'opening-transitions'],
  ['zhouluobo-video-atmosphere', 'people-and-b-roll'],
  ['zhouluobo-video-cinematic-scenes', 'cinematic-scenes'],
]);
const switchLibrary = document.querySelector('#switch-library');
const brand = document.querySelector('.brand');
const live = document.querySelector('#announce');
const personalCollectionId = 'personal-prompt-collection';
const personalTrigger = document.querySelector('#personal-trigger');
const personalDialog = document.querySelector('#personal-dialog');
const personalFile = document.querySelector('#personal-file');
const personalStatus = document.querySelector('#personal-status');
const personalOpen = document.querySelector('#personal-open');

function fromUrl() {
  const params = new URLSearchParams(location.search);
  const category = params.get('category');
  const scenario = params.get('scenario');
  return {
    query: params.get('q') ?? '',
    category: Object.hasOwn(categories, category) ? category : '',
    scenario: Object.hasOwn(scenarios, scenario) ? scenario : '',
    entry: params.get('entry') ?? '',
    collection: params.get('collection') ?? '',
    view: params.get('view') === 'av' ? 'av' : 'browse',
  };
}

function toUrl(state) {
  const params = new URLSearchParams();
  if (state.query.trim()) params.set('q', state.query.trim());
  if (state.category) params.set('category', state.category);
  if (state.scenario) params.set('scenario', state.scenario);
  if (state.view === 'av') params.set('view', 'av');
  if (state.entry) params.set('entry', state.entry);
  if (state.entry && state.collection) params.set('collection', state.collection);
  return params.size ? `?${params}` : './';
}

function matchTerms(entry, terms) {
  if (!terms.length) return true;
  const index = [entry.title, entry.summary, entry.usage,
    categories[entry.category], originLabels[entry.origin],
    ...entryVariants(entry).flatMap((variant) => [variant.title, variant.text]),
    ...entry.scenarios.map((id) => scenarios[id]), ...entry.tags].join(' ').normalize('NFKC').toLowerCase();
  return terms.every((term) => index.includes(term));
}

function browseState(state, patch = {}) {
  return { ...state, entry: '', collection: '', ...patch };
}

function entryLibrary(entry) {
  if (movedToLab.has(entry.id)) return 'lab';
  if (isAudiovisual(entry)) return 'av';
  if (isVisualComponent(entry)) return 'lab';
  return 'browse';
}

// Keep the catalog immutable. A collection may promote a public version, never a local one.
function collectionEntry(entry, collection) {
  if (!entry || !Object.hasOwn(collection?.selections ?? {}, entry.id)) return entry;
  const { label, title, summary, usage } = collection.selections[entry.id];
  const display = { ...entry, title, summary, usage };
  if (label === entry.primaryTitle) return display;
  const chosen = entry.variants?.find((version) => version.title === label);
  if (!chosen) return entry;
  const [original] = entryVariants({ ...entry, personalVariants: [] });
  return {
    ...display, primaryTitle: label, prompt: chosen.text,
    variants: [original, ...entry.variants.filter((version) => version !== chosen)],
  };
}

function announce(value) {
  live.textContent = value;
}

function createNavLink(label, patch, active, count) {
  const anchor = link(label, toUrl({ query: '', category: '', scenario: '', ...patch }), 'nav-item');
  anchor.append(element('span', 'facet-count', String(count)));
  anchor.setAttribute('aria-label', `${label}，${count} 条提示词`);
  anchor.dataset.view = 'browse';
  if (active) anchor.setAttribute('aria-current', 'page');
  return anchor;
}

function createNavGroup(title, key, options, state, entries) {
  const inBrowse = !state.entry;
  const current = state[key];
  const group = element('div', 'nav-group');
  const links = element('div', 'nav-options');
  if (key === 'category') {
    const showAll = inBrowse && !state.category && !state.scenario && !state.query.trim();
    links.append(createNavLink('全部', { view: state.view }, showAll, entries.length));
  }
  for (const [id, label] of Object.entries(options)) {
    const count = entries.filter((entry) => key === 'category' ? matchesCategory(entry, id) : entry.scenarios.includes(id)).length;
    if (count) links.append(createNavLink(label, { view: state.view, [key]: id }, inBrowse && current === id, count));
  }
  group.append(element('h2', '', title), links);
  return group;
}

function renderNav(state, entries) {
  filters.replaceChildren(
    createNavGroup('类别', 'category', categories, state, entries),
    createNavGroup('场景', 'scenario', scenarios, state, entries),
  );
}

async function start() {
  const response = await fetch(new URL('../catalog.json', import.meta.url), { cache: 'no-cache' });
  if (!response.ok) throw new Error(`Catalog returned ${response.status}`);
  const publicEntries = await response.json();
  const order = new Intl.Collator('zh-CN', { numeric: true });
  let state = fromUrl();
  let entries, byId, personalIds;
  let initialLibrary = [];
  let initialError = '';
  try {
    initialLibrary = readPersonalLibrary();
  } catch (error) {
    initialError = error.message;
  }

  function syncPersonal(library) {
    const records = mergePersonalEntries(publicEntries, library);
    byId = new Map(records.map((entry) => [entry.id, entry]));
    entries = records.filter((entry) => entry.prompt || entry.code || entry.personalVariants?.length);
    entries.sort((a, b) => Number(!!b.featured) - Number(!!a.featured)
      || b.date.localeCompare(a.date) || Number(!!b.preview) - Number(!!a.preview) || order.compare(a.title, b.title));
    personalIds = library.map((entry) => entry.id);
    if (library.length) personalStatus.textContent = `当前页面已收录 ${library.length} 个条目。`;
  }

  syncPersonal(initialLibrary);
  if (initialError) personalStatus.textContent = initialError;

  function render({ updateInput = true } = {}) {
    const splitCategory = splitVideoCollections.get(state.entry);
    if (splitCategory && !byId.has(state.entry)) {
      state = { view: 'av', category: splitCategory, query: '', scenario: '', entry: '' };
      history.replaceState(null, '', toUrl(state));
    }
    const record = byId.get(state.entry);
    const scope = record ? entryLibrary(record) : entryLibrary({ category: state.category, scenarios: [state.scenario] });
    if (movedToLab.has(state.entry) || scope === 'lab' || new URLSearchParams(location.search).get('view') === 'lab') {
      const hash = state.entry && (record || movedToLab.has(state.entry)) ? '#' + encodeURIComponent(state.entry) : '';
      location.replace(labUrl + hash);
      return;
    }
    const av = scope === 'av' || (!record && state.view === 'av');
    const view = av ? 'av' : 'browse';
    if (view !== state.view) {
      state = { ...state, view };
      history.replaceState(null, '', toUrl(state));
    }
    const libraryName = av ? '声音与影像' : '提示词百科';
    const libraryHome = av ? '?view=av' : './';
    brand.href = libraryHome;
    brand.setAttribute('aria-label', libraryName + '首页');
    document.querySelector('#library-name').textContent = 'Ross 的' + libraryName;
    switchLibrary.href = av ? './' : '?view=av';
    switchLibrary.textContent = av ? '提示词百科' : '声音与影像';
    switchLibrary.dataset.view = av ? 'browse' : 'av';
    input.placeholder = av ? '搜索配乐、音效、运镜、景别或视频风格' : '搜索提示词、场景或关键词';
    document.querySelector('meta[name="description"]').content = av
      ? '浏览、试听并复制配乐、音效和视频创作提示词。'
      : '按类别和场景浏览 Ross 收集的文字提示词，一键复制完整 Markdown 正文。';
    const scopedEntries = entries.filter((entry) => entryLibrary(entry) === view);
    const localIds = personalIds.filter((id) => entryLibrary(byId.get(id)) === view);
    const personalCollection = localIds.length ? {
      id: personalCollectionId, title: '本机提示词合集', summary: `本分区共 ${localIds.length} 个本机条目。`,
      origin: 'personal', scenarios: [], tags: [], related: localIds,
    } : null;
    personalOpen.hidden = !personalCollection;
    if (updateInput && input.value !== state.query) input.value = state.query;
    renderNav(state, scopedEntries);
    const backHref = toUrl(browseState(state));
    if (state.entry) {
      const requested = byId.get(state.collection);
      const collection = [requested, personalCollection, ...publicEntries]
        .find((item) => item?.related?.includes(state.entry) && entryLibrary(item) === view
          && (item === requested || !Object.hasOwn(item.selections ?? {}, state.entry)));
      const entry = state.entry === personalCollectionId ? personalCollection
        : collectionEntry(record, collection === requested ? requested : null);
      document.title = entry ? `${entry.title} · ${libraryName}` : libraryName;
      renderEntry(main, entry, backHref, announce, {
        related: entry?.related?.map((id) => collectionEntry(byId.get(id), entry))
          .filter((item) => item && entryLibrary(item) === view),
        collection,
        getEntryHref: (id) => toUrl({
          ...state,
          entry: id,
          collection: entry?.related?.includes(id) ? entry.id : '',
        }),
      });
    } else {
      const terms = state.query.trim().normalize('NFKC').toLowerCase().split(/\s+/).filter(Boolean);
      const filtered = scopedEntries.filter((entry) => (!state.category || matchesCategory(entry, state.category))
        && (!state.scenario || entry.scenarios.includes(state.scenario)) && matchTerms(entry, terms));
      document.title = libraryName + ' · Ross Wang';
      renderBrowse(main, {
        filtered, state, announce, browseTitle: av ? libraryName : '全部条目',
        getEntryHref: (entry) => toUrl({ ...state, entry: entry.id }),
        resetHref: libraryHome,
      });
      if (terms.length || state.category || state.scenario) announce(`找到 ${filtered.length} 条记录`);
    }
  }

  function navigate(href) {
    const target = new URL(href, location.href);
    if (target.href !== location.href) history.pushState(null, '', target);
    state = fromUrl();
    render();
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  }

  personalTrigger.hidden = false;
  personalTrigger.addEventListener('click', () => personalDialog.showModal());
  personalFile.addEventListener('change', async () => {
    const [file] = personalFile.files;
    if (!file) return;
    personalFile.disabled = true;
    try {
      const library = savePersonalLibrary(JSON.parse(await file.text()));
      syncPersonal(library);
      render();
    } catch (error) {
      personalStatus.textContent = error instanceof SyntaxError ? '请选择有效的提示词合集 JSON 文件。' : error.message;
    } finally {
      personalFile.disabled = false;
      personalFile.value = '';
    }
  });
  personalOpen.addEventListener('click', () => {
    personalDialog.close();
    navigate(toUrl(browseState(state, { entry: personalCollectionId })));
  });

  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    const anchor = event.target.closest('a[data-view], a[data-entry], a[data-reset], .brand');
    if (!anchor) return;
    event.preventDefault();
    navigate(anchor.href);
  });
  input.addEventListener('input', () => {
    const fromOtherView = !!state.entry;
    state = browseState(state, { query: input.value });
    if (fromOtherView) history.pushState(null, '', toUrl(state));
    else history.replaceState(null, '', toUrl(state));
    render({ updateInput: false });
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    navigate(toUrl(browseState(state, { query: input.value })));
  });
  document.addEventListener('keydown', (event) => {
    const editable = event.target.closest?.('input, textarea, select, [contenteditable]');
    if (event.key === '/' && !editable && !event.metaKey && !event.ctrlKey && !event.altKey) {
      event.preventDefault();
      input.focus();
    }
  });
  window.addEventListener('popstate', () => {
    state = fromUrl();
    render();
  });
  input.disabled = false;
  render();
}

start().catch((error) => {
  console.error(error);
  main.replaceChildren(element('p', 'load-state', '暂时无法加载提示词。请刷新页面重试。'));
});
