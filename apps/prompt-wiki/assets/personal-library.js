import { categories, scenarios } from './taxonomy.js';

const format = 'prompt-wiki-personal-v1';
const storageKey = format;
const pageOnly = new Map();
const localPreview = { getItem: k => pageOnly.get(k) ?? null, setItem: (k,v) => pageOnly.set(k,v) };
const entryId = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const isRecord = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const isText = (value) => typeof value === 'string' && value.trim().length > 0;
const isOption = (options, value) => typeof value === 'string' && Object.hasOwn(options, value);

function isWebUrl(value) {
  if (typeof value !== 'string') return false;
  try {
    const url = new URL(value);
    return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password;
  } catch {
    return false;
  }
}

function validateLibrary(data) {
  if (!isRecord(data) || data.format !== format || !Array.isArray(data.entries)) {
    throw new Error('请选择提示词百科个人词库 JSON 文件。');
  }
  const seen = new Set();
  return data.entries.map((entry, index) => {
    const requireField = (valid, message) => {
      if (!valid) throw new Error(`第 ${index + 1} 条${message}`);
    };
    requireField(isRecord(entry), '需要是一个条目对象。');
    const { id, title, summary, category, tags, usage, variants, sources } = entry;
    requireField(typeof id === 'string' && entryId.test(id) && !seen.has(id), '需要使用不重复的英文小写短横线 ID。');
    seen.add(id);
    requireField(isText(title) && isText(summary), '需要填写标题和摘要。');
    requireField(isOption(categories, category), '的类别不在百科现有类别中。');
    requireField(Array.isArray(entry.scenarios) && entry.scenarios.length > 0
      && entry.scenarios.every((item) => isOption(scenarios, item))
      && new Set(entry.scenarios).size === entry.scenarios.length, '需要至少一个有效场景，场景不能重复。');
    requireField(Array.isArray(tags) && tags.every(isText), '的标签需要是字符串数组。');
    requireField(usage === undefined || isText(usage), '的使用说明需要是非空文本。');
    requireField(Array.isArray(variants) && variants.length > 0 && variants.every((variant) => (
      isRecord(variant) && isText(variant.title) && isText(variant.text)
    )), '需要至少一个有标题和正文的提示词版本。');
    requireField(sources === undefined || (Array.isArray(sources) && sources.every((source) => (
      isRecord(source) && isText(source.title) && isWebUrl(source.url)
    ))), '的来源需要有效的 HTTP 或 HTTPS 地址和标题。');

    return {
      id, title, summary, category, scenarios: [...entry.scenarios], tags: [...tags], usage,
      variants: variants.map(({ title: label, text }) => ({ title: label, text })),
      sources: sources?.map(({ title: label, url }) => ({ title: label, url })),
    };
  });
}

export function readPersonalLibrary(storage) {
  let saved;
  try {
    saved = (storage ?? localPreview).getItem(storageKey);
  } catch (error) {
    throw new Error('浏览器无法读取本机词库。', { cause: error });
  }
  if (saved === null) return [];
  try {
    return validateLibrary(JSON.parse(saved));
  } catch (error) {
    throw new Error('浏览器中的个人词库格式无效。', { cause: error });
  }
}

export function savePersonalLibrary(data, storage) {
  const batch = validateLibrary(data);
  const entriesById = new Map(readPersonalLibrary(storage).map((entry) => [entry.id, entry]));
  for (const entry of batch) entriesById.set(entry.id, entry);
  const entries = Array.from(entriesById.values());
  try {
    (storage ?? localPreview).setItem(storageKey, JSON.stringify({ format, entries }));
  } catch (error) {
    throw new Error('无法保存本机词库，请确认浏览器允许本地存储且有足够空间。', { cause: error });
  }
  return entries;
}

export function mergePersonalEntries(publicEntries, personalEntries) {
  const entriesById = new Map(publicEntries.map((entry) => [entry.id, entry]));
  for (const { variants, ...entry } of personalEntries) {
    const publicEntry = entriesById.get(entry.id);
    entriesById.set(entry.id, publicEntry
      ? { ...publicEntry, personalVariants: variants }
      : { ...entry, origin: 'personal', date: '', personalVariants: variants });
  }
  return Array.from(entriesById.values());
}

export function entryVariants(entry) {
  const publicVersions = entry.prompt
    ? [{ title: entry.primaryTitle || (entry.origin === 'adapted' ? '改写版提示词' : '提示词'), text: entry.prompt }, ...(entry.variants ?? [])]
    : [];
  const versions = new Map();
  for (const version of [...publicVersions, ...(entry.personalVariants ?? [])]) {
    if (!versions.has(version.text)) versions.set(version.text, version);
  }
  return Array.from(versions.values());
}
