# 底部标签栏切换

底部指示块滑向新标签标明横向方位，新选中的图标轻轻弹一下确认落位。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-navigation-01

项目说明　https://aiross.wang/projects/component-lab

类别　移动交互

场景　App

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-navigation-01.html?effect=84

## 复现提示词

为【目标界面】实现「底部标签栏切换」。底部指示块滑向新标签标明横向方位，新选中的图标轻轻弹一下确认落位。

指示块 .tabbar-pill 是独立的一层，切换时用 translate: calc(var(--idx) * 100%) 0 滑过去；被点中的图标从 scale: 0.92 弹到 1.08 再落回 1，旧标签图标只降透明度不反向弹跳。

动效节奏按以下参数控制。指示块横移用 snap；选中图标轻弹用 pop（幅度控制在 1.12 倍以内）。
用户启用减少动态效果时，指示块直接跳到目标槽位，图标不做放大与上移。
