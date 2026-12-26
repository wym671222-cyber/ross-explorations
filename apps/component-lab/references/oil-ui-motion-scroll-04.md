# 克制的视差

用极小的速度差拉开前景与背景的空间层次。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-scroll-04

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　官网

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-scroll-04.html?effect=29

## 复现提示词

为【目标界面】实现「克制的视差」。用极小的速度差拉开前景与背景的空间层次。

只给首屏一张主视觉配图或背景层加 0.05–0.1 的速度差，整页位移上限锁在 16px 以内。什么时候不该用：文字段落、表单、数据表格、密集卡片区绝不用视差，否则阅读时行距忽大忽小。触屏设备若帧率不稳直接关掉视差，保持静态对齐。

动效节奏按以下参数控制。随滚动直连，或用 flow 平滑过渡，最大相对位移不超过 12–16px。
用户启用减少动态效果时，前后景全部锁定 translate: 0 0，随页面正常刚性滚动。
