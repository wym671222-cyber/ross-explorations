# 关键词轮换

在首屏固定句式里只让一个核心词位按垂直遮罩槽翻牌切换，外框宽度平滑过渡包裹新词，前后缀纹丝不动。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-text-06

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-text-06.html?effect=105

## 复现提示词

为【目标界面】实现「关键词轮换」。在首屏固定句式里只让一个核心词位按垂直遮罩槽翻牌切换，外框宽度平滑过渡包裹新词，前后缀纹丝不动。

词槽 .rot-slot 设 overflow: hidden; display: inline-flex，外层标题补充完整 aria-label 避免读屏软件在切词时反复打断朗读。

动效节奏按以下参数控制。旧词向上滑出 translate: 0 -100%; opacity: 0（140ms --ease-exit），新词从下方 translate: 0 70%; opacity: 0 升入原位（snap 或 240ms --ease-out），词槽宽度用 measure() + flip()（或 width 过渡 snap）同步自适应。
用户启用减少动态效果时，flip() 与 enter() 自动去掉垂直位移与缩放，直接替换词面。
