export const categories = {
  web: '网页与代码',
  writing: '写作与表达',
  research: '学习与研究',
  reasoning: '思考与决策',
  growth: '个人成长',
  interaction: '提示词与对话',
  image: '图像与设计',
  audio: '音效设计',
  scoring: '影视配乐',
  video: '视频与动效',
  'camera-basics': '基础运镜',
  'camera-movement': '运镜',
  'product-showcase': '产品展示',
  'opening-transitions': '开场与转场',
  'people-and-b-roll': '人物与空镜',
  'cinematic-scenes': '电影大场景',
  'shot-size': '景别',
  agent: 'Agent 与工作流',
};

export const scenarios = {
  prototype: '网页原型',
  presentation: '演示汇报',
  content: '内容创作',
  'sound-design': '设计音效',
  'music-scoring': '制作配乐',
  'video-style': '视频风格',
  'camera-movement': '设计运镜',
  'product-showcase': '展示商品',
  'opening-transitions': '制作开场与转场',
  'people-and-b-roll': '拍人物与空镜',
  'cinematic-scenes': '制作大场景',
  'shot-size': '分镜景别',
  clarification: '问清问题',
  prompting: '优化提示词',
  learning: '学习探索',
  'problem-solving': '解决问题',
  analysis: '分析与决策',
  review: '审查与校验',
  'self-discovery': '认识自己',
  automation: '流程自动化',
};

export const originLabels = {
  original: '原创示例',
  adapted: '参考改写',
  quoted: '来源原文',
  source: '来源索引',
  personal: '本机收录',
};

const videoTopics = new Set(['camera-movement', 'shot-size']);
const videoCategories = new Set([
  ...videoTopics, 'camera-basics', 'product-showcase', 'opening-transitions', 'people-and-b-roll', 'cinematic-scenes',
]);

export function isVideoTopic(id) {
  return videoTopics.has(id);
}

export function matchesCategory(entry, category) {
  return entry.category === category || (category === 'video' && videoCategories.has(entry.category));
}

export function isAudiovisual(entry) {
  return entry.category === 'audio' || entry.category === 'scoring' || matchesCategory(entry, 'video')
    || entry.preview?.type === 'audio' || entry.preview?.type === 'video'
    || (entry.scenarios?.some((scenario) => ['sound-design', 'music-scoring', 'video-style'].includes(scenario)
      || videoCategories.has(scenario)) ?? false);
}

export function isVisualComponent(entry) {
  if (isAudiovisual(entry)) return false;
  return Boolean(entry.preview) || entry.category === 'web' || entry.category === 'image'
    || entry.scenarios.some((scenario) => scenario === 'prototype' || scenario === 'presentation');
}
