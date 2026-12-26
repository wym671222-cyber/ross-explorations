# 明暗切换

让整页换色有清晰切换，同时不因为几百个节点各自过渡而掉帧。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-transition-08

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-transition-08.html?effect=19

## 复现提示词

为【目标界面】实现「明暗切换」。让整页换色有清晰切换，同时不因为几百个节点各自过渡而掉帧。

切换主题时，不要给全页所有元素长期挂着 transition: background-color, color。只在点击切换的那 200ms 给容器加一个 .theme-switching 类，或者用 View Transitions API 做一次快照过渡；按钮里的太阳与月亮图标做短促的上下接力位移（translate: 0 10px 与 0 -10px）。

动效节奏按以下参数控制。图标切换用 snap；底色与文字色统一用 180ms --ease-out。
用户启用减少动态效果时，颜色与图标直接切换，不做滑入滑出。
