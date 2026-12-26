# 图片揭开

避免大图未解码时闪一下白底，让画面从框内稳稳落定。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-entrance-03

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　官网

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-entrance-03.html?effect=23

## 复现提示词

为【目标界面】实现「图片揭开」。避免大图未解码时闪一下白底，让画面从框内稳稳落定。

容器定好宽高比（aspect-ratio）占住位置，绝不让图片加载后把下方文字顶跳。等图片解码完成（img.decode() 或 complete）后再把 data-ready 设为 true：图片从 scale: 1.03; opacity: 0 落回 scale: 1; opacity: 1，外框 overflow: hidden 裁齐边缘。

动效节奏按以下参数控制。外框遮罩或透明度用 420ms --ease-out；内图微缩用 flow。
用户启用减少动态效果时，不做 1.03 → 1 的缩放，只保留柔和淡入。
