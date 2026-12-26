import { promptMarkdown } from './provenance.js';
import { action, element, externalLink, link } from './elements.js';
import { entryVariants } from './personal-library.js';
import { renderPreview, startCardPreviews } from './preview.js';
import { categories, originLabels, scenarios } from './taxonomy.js';

const previewLabels = { html: '打开演示', image: '查看图片', audio: '试听' };

function heading(title, summary) {
  const head = element('header', 'page-heading');
  head.append(element('h1', '', title), element('p', '', summary));
  return head;
}

function pillList(labels, className = 'tags') {
  const tags = element('ul', className);
  for (const label of labels) tags.append(element('li', '', label));
  return tags;
}

function renderCard(entry, href, announce, audiovisual = false) {
  const inlineVideo = entry.preview?.type === 'video';
  const article = element('article', inlineVideo ? 'entry-card video-card' : 'entry-card');
  const titleId = `entry-${entry.id}`;
  article.setAttribute('aria-labelledby', titleId);

  const variants = entryVariants(entry);
  const isCodeOnly = !variants.length && entry.code;
  const body = element('div', 'card-body');
  const title = element('h2');
  title.id = titleId;
  const titleLink = link(entry.title, href, 'card-title');
  titleLink.dataset.entry = entry.id;
  titleLink.title = entry.title;
  const arrow = element('span', 'card-arrow', '↗');
  arrow.setAttribute('aria-hidden', 'true');
  titleLink.append(arrow);
  title.append(titleLink);
  if (inlineVideo) {
    body.append(title, renderPreview(entry, 'card'));
  } else {
    const labels = element('div', 'card-labels');
    labels.append(element('span', 'card-category', categories[entry.category]));
    if (entry.preview) {
      const preview = link(previewLabels[entry.preview.type], href, 'media-detail-link');
      preview.dataset.entry = entry.id;
      preview.setAttribute('aria-describedby', titleId);
      labels.append(preview);
    }
    body.append(...(audiovisual ? [title, labels] : [labels, title]));
  }
  body.append(element('p', 'card-summary', entry.summary), pillList(entry.scenarios.map((id) => scenarios[id])));

  let chosen = variants[0];
  if (isCodeOnly) chosen = { title: '代码', text: entry.code.text };
  if (chosen) {
    const controls = element('div', 'card-actions');
    const block = element('pre', isCodeOnly ? 'card-text card-code' : 'card-text');
    const contents = element('code');
    block.append(contents);
    block.tabIndex = 0;
    function showChoice() {
      contents.textContent = chosen.text;
      block.setAttribute('aria-label', `${entry.title} · ${chosen.title}`);
      block.scrollTop = 0;
    }
    showChoice();
    const buttonText = isCodeOnly ? '复制代码' : '复制提示词';
    const button = copyAction(buttonText, () => chosen, () => {
      block.focus();
      revealCopyFallback(contents);
    }, announce, 'card-copy');
    button.setAttribute('aria-describedby', titleId);

    if (variants.length > 1) {
      const select = element('select', 'card-variant');
      select.setAttribute('aria-label', '提示词版本');
      select.setAttribute('aria-describedby', titleId);
      variants.forEach((variant, index) => {
        const option = element('option', '', variant.title);
        option.value = String(index);
        select.append(option);
      });
      select.addEventListener('change', () => {
        chosen = variants[select.selectedIndex];
        showChoice();
        button.textContent = buttonText;
      });
      controls.append(select);
    }
    controls.append(button);
    body.append(...(inlineVideo || audiovisual ? [block, controls] : [controls, block]));
  }

  article.append(body);
  return article;
}

export function renderBrowse(main, { filtered, state, getEntryHref, resetHref, announce, browseTitle = '全部条目' }) {
  const active = !!(state.query.trim() || state.category || state.scenario);
  const resultsHead = element('div', 'results-heading');
  const scope = [categories[state.category], scenarios[state.scenario]].filter(Boolean).join(' · ');
  const label = state.query.trim() ? '搜索结果' : scope || browseTitle;
  const resultTitle = element('h1', '', label);
  const count = element('span', 'result-count', `${filtered.length} 条`);
  resultsHead.append(resultTitle, count);
  if (state.query.trim() && scope) resultsHead.append(element('span', 'result-count', scope));
  if (active) {
    const reset = link('清除筛选', resetHref, 'reset-link');
    reset.dataset.reset = '';
    resultsHead.append(reset);
  }
  main.replaceChildren(resultsHead);
  if (filtered.length) {
    const audiovisual = state.view === 'av';
    const grid = element('div', audiovisual ? 'entry-grid av-grid' : 'entry-grid');
    grid.append(...filtered.map((entry) => renderCard(entry, getEntryHref(entry), announce, audiovisual)));
    main.append(grid);
  } else {
    const empty = element('div', 'empty-state');
    empty.append(element('h2', '', '没有符合条件的条目'), element('p', '', '可以换个关键词，或减少筛选条件。'));
    main.append(empty);
  }
  startCardPreviews(main);
}

async function copyText(value) {
  if (navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      // Fallback also works when a browser denies clipboard access on HTTP.
    }
  }
  const field = element('textarea', 'copy-field');
  field.value = value;
  document.body.append(field);
  field.select();
  let copied;
  try {
    copied = document.execCommand('copy');
  } catch {
    copied = false;
  } finally {
    field.remove();
  }
  return copied;
}

function revealCopyFallback(block) {
  const selection = window.getSelection();
  if (selection) {
    const range = document.createRange();
    range.selectNodeContents(block);
    selection.removeAllRanges();
    selection.addRange(range);
  }
}

function copyAction(buttonText, getSelection, showFallback, announce, className = '') {
  const button = action(buttonText, `copy-button ${className}`.trim());
  let feedback;
  button.addEventListener('click', async () => {
    const { title, text } = getSelection();
    const copied = await copyText(text);
    if (!copied) showFallback();
    else button.focus({ preventScroll: true });
    button.textContent = copied ? '已复制' : '请手动复制';
    announce(copied ? `${title}已复制` : `${title}已选中，请手动复制`);
    clearTimeout(feedback);
    feedback = setTimeout(() => { button.textContent = buttonText; }, 2300);
  });
  return button;
}

function copySection(title, buttonText, value, language, announce) {
  const section = element('section', 'detail-section copy-section');
  const header = element('div', 'copy-heading');
  const block = element('pre', language ? 'code-block' : 'prompt-block');
  const contents = element('code', '', value);
  block.tabIndex = 0;
  block.setAttribute('aria-label', title);
  block.append(contents);
  const button = copyAction(buttonText, () => ({ title, text: value }), () => {
    block.focus();
    revealCopyFallback(contents);
  }, announce);
  header.append(element('h2', '', title));
  if (language) header.append(element('span', 'code-language', language));
  header.append(button);
  section.append(header, block);
  return section;
}

function renderPromptVersions(main, variants, announce) {
  const [primary, ...alternates] = variants;
  main.append(copySection(primary.title, '复制提示词', primary.text, '', announce));
  if (alternates.length) {
    const list = element('details', 'prompt-versions');
    list.append(element('summary', '', `其他版本（${alternates.length}）`));
    for (const variant of alternates) {
      list.append(copySection(variant.title, '复制此版本', variant.text, '', announce));
    }
    main.append(list);
  }
}

function breadcrumbs(href) {
  const back = link('← 返回条目列表', href, 'breadcrumb');
  back.dataset.view = 'browse';
  return back;
}

function entryLink(entry, href, className) {
  const anchor = link(entry.title, href(entry.id), className);
  anchor.dataset.entry = entry.id;
  return anchor;
}

function renderRelated(related, href, announce) {
  const section = element('section', 'detail-section');
  const grid = element('div', 'entry-grid');
  grid.append(...related.map((entry) => renderCard(entry, href(entry.id), announce)));
  section.append(element('h2', '', '收录条目'), grid);
  return section;
}

function renderSources(sources) {
  const section = element('section', 'detail-section');
  const list = element('ul', 'sources');
  for (const source of sources) {
    const item = element('li');
    if (source.url) item.append(externalLink(source.title + ' ↗', source.url));
    else item.textContent = source.title;
    list.append(item);
  }
  section.append(element('h2', '', '来源'), list);
  return section;
}

export function renderEntry(main, entry, backHref, announce, { related, collection, getEntryHref }) {
  if (!entry) {
    main.replaceChildren(breadcrumbs(backHref), heading('找不到这个条目', '可以返回列表继续浏览。'));
    startCardPreviews(main);
    return;
  }
  const intro = heading(entry.title, entry.summary);
  intro.classList.add('detail-heading');
  const meta = element('p', 'detail-meta');
  if (entry.category) meta.append(element('span', '', categories[entry.category]));
  meta.append(element('span', '', related ? '提示词合集' : originLabels[entry.origin]));
  if (entry.date) {
    const date = element('time', '', entry.date);
    date.dateTime = entry.date;
    meta.append(date);
  }
  intro.prepend(meta);
  intro.append(pillList([...entry.scenarios.map((id) => scenarios[id]), ...entry.tags]));
  const navigation = element('nav', 'entry-navigation');
  navigation.setAttribute('aria-label', '条目导航');
  navigation.append(breadcrumbs(backHref));
  if (collection) navigation.append(entryLink(collection, getEntryHref, 'breadcrumb collection-link'));
  main.replaceChildren(navigation, intro);
  if (entry.preview) {
    const section = element('section', 'effect-section');
    section.append(element('h2', 'screen-reader-only', '效果预览'), renderPreview(entry));
    main.append(section);
  }
  if (related) main.append(renderRelated(related, getEntryHref, announce));
  const variants = entryVariants(entry);
  if (variants.length) renderPromptVersions(main, variants, announce);
  if (entry.code) main.append(copySection('代码', '复制代码', entry.code.text, entry.code.language, announce));
  if (entry.usage) {
    const section = element('section', 'detail-section');
    section.append(element('h2', '', '使用说明'), element('p', 'usage-text', entry.usage));
    main.append(section);
  }
  if (entry.sources?.length) main.append(renderSources(entry.sources));
  if (entry.provenance) {
    const attribution = element('section', 'detail-section');
    const p = entry.provenance;
    attribution.append(element('p', '', p.role + ' · AI战略小咨询（王怡茗，Ross Wang）'));
    const ref = link('查看带来源 Markdown', './assets/entries/' + encodeURIComponent(entry.id) + '.md');
    const markdown = promptMarkdown(entry);
    const copy = action('复制带来源的公开条目', 'copy-button');
    copy.addEventListener('click', async () => {
      const ok = await copyText(markdown);
      announce(ok ? '已复制公开条目和出处' : '可打开 Markdown 文件手动复制');
      if (!ok) ref.focus();
    });
    attribution.append(copy, document.createTextNode('　'), ref);
    main.append(attribution);
  }
  startCardPreviews(main);
}

