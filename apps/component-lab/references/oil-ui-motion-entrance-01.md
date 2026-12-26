# 首屏编排

主角先定调，第一层操作紧跟其后，不让十几个区块排长队。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-entrance-01

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　官网

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-entrance-01.html?effect=21

## 复现提示词

为【目标界面】实现「首屏编排」。主角先定调，第一层操作紧跟其后，不让十几个区块排长队。

首屏最多分成三拍：主角（0ms）、副文（60ms）、主按钮（120ms），总时长控制在 600ms 以内（上限 800ms）。位移只取 8–12px，配 0 → 1 透明度。用 sessionStorage 或状态位记录，客户端路由往返和重渲染时不重播。

动效节奏按以下参数控制。主标题与主视觉用 flow（或 420ms --ease-out）；次级操作晚 60ms 跟上。
用户启用减少动态效果时，首屏直接静态呈现，不播位移与淡入。
