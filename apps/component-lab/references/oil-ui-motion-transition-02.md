# 模态弹窗

把焦点收拢到当前决策，关闭时干脆交还页面。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-transition-02

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-transition-02.html?effect=13

## 复现提示词

为【目标界面】实现「模态弹窗」。把焦点收拢到当前决策，关闭时干脆交还页面。

遮罩层只做透明度变化；弹窗面板从 scale: 0.96; translate: 0 8px; opacity: 0 到 1。现代浏览器可配 @starting-style 给原生 <dialog> 赋初值；通用写法保留类名或 data-open 过渡，关闭时等 160ms 动画走完再隐藏。

动效节奏按以下参数控制。打开用 glide（或 240ms --ease-out）；关闭用 160ms --ease-exit。
用户启用减少动态效果时，去掉面板缩放与上浮，只保留遮罩与面板 150ms 淡入淡出。
