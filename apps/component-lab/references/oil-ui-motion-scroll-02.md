# 滚动驱动章节

在长叙事落地页的关键转折处，让一两处核心图表随滚动推进展开。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-scroll-02

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　官网

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-scroll-02.html?effect=27

## 复现提示词

为【目标界面】实现「滚动驱动章节」。在长叙事落地页的关键转折处，让一两处核心图表随滚动推进展开。

整页最多只给 1–2 个真正需要引导的核心章节做滚动展开，普通正文块、文档页、后台列表一律直接显示。现代浏览器用 animation-timeline: view() 并设 animation-range: entry 15% cover 35%；不支持时退回 IntersectionObserver 触发一次 translate: 0 12px → 0 0。往回滚时状态不卡死。

动效节奏按以下参数控制。进度直接绑定滚动位置，或进入视口时用 flow。
用户启用减少动态效果时，章节内容与图表直接以最终完整态显示，不随滚动移位。
