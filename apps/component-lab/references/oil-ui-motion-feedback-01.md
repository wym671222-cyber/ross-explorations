# 按下

让用户立刻知道触点已经接住操作。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-feedback-01

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-feedback-01.html?effect=3

## 复现提示词

为【目标界面】实现「按下」。让用户立刻知道触点已经接住操作。

按下瞬间缩到 0.97（大卡片取 0.985，小图标按钮取 0.95），不加延迟。松开时用 --spring-snap 弹回 1。悬停只改亮度或上浮 2px，不能代替按下反馈。

动效节奏按以下参数控制。按下用 --ease-out 100ms；松开弹回用 snap。
用户启用减少动态效果时，去掉缩放和位移，只保留按下时背景色加深。
