# 勾选

用笔顺方向画出勾号，确认该项已完成。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-feedback-03

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-feedback-03.html?effect=5

## 复现提示词

为【目标界面】实现「勾选」。用笔顺方向画出勾号，确认该项已完成。

点中瞬间外框缩到 0.94 再弹回 1，底色在 150ms 内填满；SVG 勾号用 stroke-dasharray 和 stroke-dashoffset 从左到右一次画出，晚 40ms 起笔。取消勾选时直接 120ms 淡出，不倒着擦除笔画。

动效节奏按以下参数控制。外框缩放用 snap；勾号笔画用 --ease-out 180ms。
用户启用减少动态效果时，底色与勾号直接切换，不做描边动画。
