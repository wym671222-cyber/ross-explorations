# 同页视图过渡

在单页里切换标签、筛选或布局模式时，看清前后两个状态是同一个工作区。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-page-01

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-page-01.html?effect=44

## 复现提示词

为【目标界面】实现「同页视图过渡」。在单页里切换标签、筛选或布局模式时，看清前后两个状态是同一个工作区。

优先调用 document.startViewTransition()，给前后同一对象赋唯一的 view-transition-name；不支持 View Transitions 的浏览器直接走类名过渡退路：旧视图朝切换方向偏移 -10px 淡出，新视图从 10px 滑入（--spring-flow）。整套切换不超过 450ms。

动效节奏按以下参数控制。共享容器变形用 flow（或 320ms --ease-out）；旧视图退场 160ms --ease-exit。
用户启用减少动态效果时，直接替换视图或只留 120ms 透明度过渡。
