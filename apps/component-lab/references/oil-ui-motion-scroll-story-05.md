# 视差层次

首屏满版品牌字标随滚动沿路径缩进顶栏成为导航标志，同时前景卡片与背景纹理以克制的速度差拉开景深，让出首屏舞台。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-scroll-story-05

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　官网

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-scroll-story-05.html?effect=42

## 复现提示词

为【目标界面】实现「视差层次」。首屏满版品牌字标随滚动沿路径缩进顶栏成为导航标志，同时前景卡片与背景纹理以克制的速度差拉开景深，让出首屏舞台。

顶栏不再放第二个重复标志；用 scrub() 同步插值字标的 translate/scale 与前后景的 translate，字标落入顶栏槽位的同时正文卡片刚好升入视口。

动效节奏按以下参数控制。滚动行程 60–120vh；字标用同一个节点从 scale(1) 缩到顶栏标志尺寸 scale(0.38)（只动 transform，不动画 font-size），前景层上移 -24px、中景层 -12px、背景层 -4px。
用户启用减少动态效果时，字标直接固定在顶栏标志尺寸，三层内容取消视差位移直接对齐。
