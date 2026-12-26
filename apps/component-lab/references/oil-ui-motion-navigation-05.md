# 提示气泡

首次悬停延迟出现，避免鼠标掠过一排图标时沿路闪出一串气泡；一旦已经进入提示态，移到相邻按钮时立即切过去并滑移位置，不重复等延迟。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-navigation-05

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-navigation-05.html?effect=88

## 复现提示词

为【目标界面】实现「提示气泡」。首次悬停延迟出现，避免鼠标掠过一排图标时沿路闪出一串气泡；一旦已经进入提示态，移到相邻按钮时立即切过去并滑移位置，不重复等延迟。

同一组工具栏共用一个 .tip-floating 和一个冷却状态 warm。首次移入等 380ms（演示按钮点击时立即触发并切换到相邻项）才打开；warm 期间切到隔壁按钮时延时为 0ms，气泡直接用 translate: var(--tx) 0 滑到新按钮上方。

动效节奏按以下参数控制。首次出现用 --ease-out 150ms；相邻按钮之间横移用 snap；离开冷却 300ms 后收起用 --ease-exit 110ms。
用户启用减少动态效果时，气泡在目标按钮上方直接淡入淡出，不做横向滑移。
