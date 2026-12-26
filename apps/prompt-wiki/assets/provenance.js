import { categories, isAudiovisual, scenarios } from './taxonomy.js';

const root = 'https://aiross.wang';
const library = root + '/apps/prompt-wiki/';
const roles = { original: '原创示例', adapted: '改编与整理', quoted: '收录', source: '来源索引整理' };

export function promptProvenance(entry, translationCredit) {
  const audiovisual = isAudiovisual(entry);
  const params = new URLSearchParams();
  if (audiovisual) params.set('view', 'av');
  params.set('entry', entry.id);
  return {
    person: root + '/#ross-wang', name: '王怡茗', alternateName: 'Ross Wang', account: 'AI战略小咨询',
    ...(translationCredit ? { translationCredit } : {}),
    role: roles[entry.origin], project: root + '/projects/' + (audiovisual ? 'prompt-wiki-av' : 'prompt-wiki'),
    url: library + '?' + params, markdown: library + 'assets/entries/' + entry.id + '.md',
  };
}

export function promptMarkdown(entry) {
  const p = entry.provenance;
  const lines = ['# ' + entry.title, entry.summary, p.role + ' · ' + p.name + '（' + p.alternateName + '，' + p.account + '）',
    '本站条目　' + p.url, '项目说明　' + p.project,
    '场景　' + [categories[entry.category], ...entry.scenarios.map(id => scenarios[id])].filter(Boolean).join('、')];
  if (p.translationCredit) lines.push('本站角色：' + p.role + '。' + p.translationCredit);
  if (entry.sources?.length) {
    lines.push('## 原始出处', ...entry.sources.map(source => '- ' + [source.title, source.url].filter(Boolean).join('　')));
  }
  if (entry.prompt) lines.push('## ' + (entry.primaryTitle || '提示词'), entry.prompt);
  for (const version of entry.variants || []) lines.push('## ' + version.title, version.text);
  if (entry.code) lines.push('## 代码', entry.code.text);
  if (entry.usage) lines.push('## 使用说明', entry.usage);
  for (const id of entry.related || []) lines.push(library + '?entry=' + encodeURIComponent(id));
  return lines.join('\n\n') + '\n';
}
