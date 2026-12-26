# 极光光带

在深色首屏或发布页顶栏掠过一条柔和的弧形光带，把视线轻轻引向核心标题。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-ambient-03

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　官网

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-ambient-03.html?effect=108

## 复现提示词

为【目标界面】实现「极光光带」。在深色首屏或发布页顶栏掠过一条柔和的弧形光带，把视线轻轻引向核心标题。

用一层斜向椭圆形渐变光带（scaleY: 0.45，配合旋转 -12deg），只在首次进入或用户切换主题章节时做一次缓慢的横向舒展与倾角微调（translate: -14px 0 → 14px -4px）。性能上限：同屏最多一条极光光带；离开视口时通过 IntersectionObserver 暂停动画并释放 will-change；低端设备（hardwareConcurrency <= 4）直接退化为静态斜向渐变，不跑连续变换。

动效节奏按以下参数控制。光带舒展与角度微调使用 flow。
用户启用减少动态效果时，光带固定在 -10deg 静止位置，不发生倾角与平移变化。
