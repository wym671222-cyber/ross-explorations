# 播放器控件

播放三角形与暂停双竖线在同一个按钮内接力变形，拖动或悬停进度条时轨道微微加粗、圆钮浮出并在松手时干脆吸附到位。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-media-01

项目说明　https://aiross.wang/projects/component-lab

类别　交互组件

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-media-01.html?effect=110

## 复现提示词

为【目标界面】实现「播放器控件」。播放三角形与暂停双竖线在同一个按钮内接力变形，拖动或悬停进度条时轨道微微加粗、圆钮浮出并在松手时干脆吸附到位。

播放与暂停图标放在同一个 28×28 按钮内，点击时旧态缩至 0.84 并顺时针微转 12deg 淡出，新态从 -12deg 转正放大到 1（--spring-snap）。进度条轨道平时高 4px、圆钮缩在 scale: 0.7; opacity: 0；按下或悬停拖动时轨道升至 6px，圆钮用 snap 弹至 scale: 1，填充层用 scaleX(var(--p))（transform-origin: left center）推进，时间读数锁定 tabular-nums。

动效节奏按以下参数控制。播放/暂停图标切换与进度条加粗用 snap；拖拽进度时 transition: none 零延迟跟手。
用户启用减少动态效果时，播放/暂停图标与进度位置直接切换，不做旋转变形与圆钮缩放。
