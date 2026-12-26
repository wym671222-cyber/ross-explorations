// Public browse labels describe what an entry demonstrates and where it is used.
// The source series and its original vocabulary stay on the entry for attribution.
const LAB_TAXONOMY = (() => {
  const categories = ['网页动效', '网页风格', '移动交互', '应用界面', '交互组件', '数据可视化', '演示组件', '图像提示词'];
  const scenes = ['官网', 'App', '工作台', '交互', '电商', '演示汇报', '图像创作'];
  const webMotion = { category: '网页动效', scene: '官网' };
  const feedback = { category: '网页动效', scene: '交互' };
  const webStyle = { category: '网页风格', scene: '官网' };
  const shopStyle = { category: '网页风格', scene: '电商' };
  const app = { category: '应用界面', scene: 'App' };
  const workspace = { category: '应用界面', scene: '工作台' };
  const mobile = { category: '移动交互', scene: 'App' };
  const control = { category: '交互组件', scene: '交互' };
  const workControl = { category: '交互组件', scene: '工作台' };
  const shopControl = { category: '交互组件', scene: '电商' };
  const data = { category: '数据可视化', scene: '工作台' };
  const slides = { category: '演示组件', scene: '演示汇报' };
  const slideData = { category: '数据可视化', scene: '演示汇报' };
  const imagePrompt = { category: '图像提示词', scene: '图像创作' };

  const defaultBySeries = new Map([
    ['web-styles', webStyle], ['web-motion', webMotion], ['mobile-interactions', mobile],
    ['mouse-interactions', feedback], ['oil-ui-styles', webStyle], ['gpt-image-2-examples', imagePrompt]
  ]);
  const galleryByFormat = new Map([
    ['网站与落地页', webStyle], ['艺术官网', webStyle], ['桌面工作台', workspace],
    ['App 与设备界面', app], ['交互模块', control]
  ]);
  const motionByTopic = new Map([
    ['基础控件', control], ['操作反馈', feedback], ['状态切换', control],
    ['内容出场', webMotion], ['滚动与指针', webMotion], ['滚动叙事', webMotion],
    ['页面转场', feedback], ['数字与图表', data], ['卡片交互', feedback],
    ['一镜到底', feedback], ['高光时刻', feedback], ['AI 与对话', workControl],
    ['导航与工作区', workControl], ['触控手势', mobile], ['文字与排版', webMotion],
    ['氛围背景', webMotion], ['媒体播放器', control], ['表单与引导', control],
    ['游戏化激励', mobile]
  ]);

  const byId = new Map();
  function assign(classification, prefix, ids) {
    for (const id of ids) byId.set(prefix + id, classification);
  }

  // A source may use the same page format for a marketing site, a store, or a tool.
  assign(shopStyle, 'oil-ui-gallery-', [
    'scent', 'teashop', 'sneaker', 'stay', 'studio', 'terrabrew', 'roast', 'silver'
  ]);
  assign(shopControl, 'oil-ui-gallery-', ['keeb', 'knot', 'checkout']);
  assign(control, 'oil-ui-gallery-', ['chess', 'neuron', 'circuit', 'herbarium']);
  assign(workspace, 'oil-ui-gallery-', ['skills', 'apidocs']);
  assign(webStyle, 'oil-ui-gallery-method-', ['dusk', 'journal', 'mist', 'workshop', 'responsive']);
  assign(workspace, 'oil-ui-gallery-method-', ['crm', 'ledger']);
  assign(data, 'oil-ui-gallery-method-', ['assets']);
  assign(workControl, 'oil-ui-gallery-method-', ['drawer']);
  assign(workControl, '', ['oil-ui-style-explorer']);
  assign(workspace, '', ['oil-ui-commonshelf-comparison']);

  assign(feedback, 'web-', ['ease-out', 'spring']);
  assign(webMotion, 'mouse-', ['pointer-rotation', 'reactive-dots', 'hover-reveal']);
  assign(control, 'mouse-', [
    'dropdown-menu', 'term-tooltip', 'faq-accordion', 'detail-modal', 'input-error', 'loading-skeleton'
  ]);
  assign(shopControl, 'mouse-', [
    'product-carousel', 'detail-tabs', 'cart-toast', 'cart-drawer', 'success-feedback'
  ]);
  assign(data, 'mouse-', ['rolling-numbers']);

  assign(feedback, 'oil-ui-motion-', [
    'scroll-06', 'scroll-07', 'scroll-08', 'scroll-09', 'scroll-12', 'transition-07',
    'text-06', 'showcase-12', 'showcase-13'
  ]);
  assign(control, 'oil-ui-motion-', [
    'feedback-07', 'entrance-04', 'entrance-05', 'navigation-04', 'navigation-05',
    'navigation-06', 'one-take-01', 'showcase-05', 'showcase-06', 'showcase-11'
  ]);
  assign(shopControl, 'oil-ui-motion-', ['transition-04', 'one-take-03', 'delight-07']);
  assign(data, 'oil-ui-motion-', ['text-04', 'showcase-02']);
  assign(mobile, 'oil-ui-motion-', [
    'feedback-09', 'navigation-01', 'navigation-08', 'ambient-04', 'card-01',
    'form-02', 'form-03', 'showcase-01', 'showcase-07', 'showcase-08', 'showcase-10'
  ]);
  assign(workControl, 'oil-ui-motion-', [
    'gesture-07', 'one-take-02', 'showcase-04', 'showcase-09'
  ]);
  assign(control, 'oil-ui-motion-', ['showcase-03']);

  // Original slide components are identified by their stable numeric permalinks.
  assign(slides, '', ['1', '2', '7', '8', '9', '10', '11', '15', '16', '17', '19', '20', '21', '22']);
  assign(slideData, '', ['3', '4', '5', '6', '13', '14', '18']);
  assign(workControl, '', ['12']);
  assign(webMotion, '', ['aurora-atlas', 'particle-lettering']);
  assign(control, '', ['comparison-slider']);

  function classify(entry) {
    const specific = byId.get(entry.id);
    if (specific) return specific;
    if (entry.series === 'oil-ui-gallery') return galleryByFormat.get(entry.seriesScene) || webStyle;
    if (entry.series === 'oil-ui-motion') return motionByTopic.get(entry.seriesScene) || feedback;
    const seriesDefault = defaultBySeries.get(entry.series);
    if (seriesDefault) return seriesDefault;
    // Browser-only entries use the same facets as published items.
    if (categories.includes(entry.category) && scenes.includes(entry.scene)) return { category: entry.category, scene: entry.scene };
    if (entry.browseScene === '演示汇报' || entry.category === '叙事') return slides;
    if (entry.browseScene === '数据决策' || entry.category === '数据') return data;
    if (entry.browseScene === '网页风格') return webStyle;
    if (entry.browseScene === '封面与开场') return webMotion;
    return control;
  }

  const legacySeries = {
    'mouse-interactions': { scene: '交互' },
    'web-motion': { category: '网页动效' },
    'web-styles': { category: '网页风格' },
    'mobile-interactions': { category: '移动交互' },
    'oil-ui-gallery': {},
    'oil-ui-styles': { category: '网页风格' },
    'oil-ui-motion': { category: '网页动效' }
  };
  return { categories, scenes, classify, legacySeries };
})();
