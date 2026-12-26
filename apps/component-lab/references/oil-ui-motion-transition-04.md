# Toast

在不打断当前操作的前提下交代后台结果。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-transition-04

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　电商

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-transition-04.html?effect=15

## 复现提示词

为【目标界面】实现「Toast」。在不打断当前操作的前提下交代后台结果。

从停靠边往内滑入 12px、从 scale: 0.96; opacity: 0 到 1。新消息进来时，旧消息用 translate 往上或往下让出位置。自动消失或点关闭时向屏幕边缘退回 8px 并淡出。

动效节奏按以下参数控制。滑入用 glide；滑出用 150ms --ease-exit。
用户启用减少动态效果时，在停靠位置直接淡入淡出，不做位移和缩放。
