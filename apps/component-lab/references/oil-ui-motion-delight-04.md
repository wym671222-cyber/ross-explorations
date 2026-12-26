# 挤压与拉伸

物理感受：软胶圆钮或水滴滑块在快速横移时，顺着运动方向被拉长、垂直方向微微收窄，撞到终点停下时收圆落定，同时轨道颜色像液体一样从圆钮一侧流满。适合场景：核心开关（如开启自动备份）、日周月分段滑块的液滴拉移。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-delight-04

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-delight-04.html?effect=70

## 复现提示词

为【目标界面】实现「挤压与拉伸」。物理感受：软胶圆钮或水滴滑块在快速横移时，顺着运动方向被拉长、垂直方向微微收窄，撞到终点停下时收圆落定，同时轨道颜色像液体一样从圆钮一侧流满。适合场景：核心开关（如开启自动备份）、日周月分段滑块的液滴拉移。

保持体积感近似守恒（横向拉宽到 1.28 倍时，纵向收到 0.88 倍）。圆钮从左向右滑过 22px 的途中，用 Web Animations 叠加一段 scale(1, 1) → scale(1.28, 0.88) → scale(0.95, 1.04) → scale(1, 1)；轨道内层的有色填充层以左侧为原点（transform-origin: left center）从 scaleX(0) 流满到 scaleX(1)。

动效节奏按以下参数控制。位置横移用 snap；拉伸形变与轨道流满在 280ms 内完成；联动展开的子项用 glide。
用户启用减少动态效果时，圆钮与轨道底色直接切到位，不做中途拉长与回缩。
