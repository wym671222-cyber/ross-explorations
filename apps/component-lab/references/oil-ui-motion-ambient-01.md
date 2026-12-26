# 克制的流体渐变背景

在首屏底图上用两团低饱和色块做极慢速的错位漫游，像画布底层的湿水彩自然交融，不抢前景文字。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-ambient-01

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　官网

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-ambient-01.html?effect=106

## 复现提示词

为【目标界面】实现「克制的流体渐变背景」。在首屏底图上用两团低饱和色块做极慢速的错位漫游，像画布底层的湿水彩自然交融，不抢前景文字。

用两层大圆角径向渐变色块叠在深色或暖纸底上，只动 translate3d 和微幅 scale(1 → 1.06)，绝不在动画里每帧改 filter: blur() 半径（模糊在静态层一次合成好）。性能上限：同屏最多一个流体背景；用 IntersectionObserver 在离开视口时暂停 requestAnimationFrame；navigator.hardwareConcurrency <= 4 等低端设备直接回退为静态双色 radial-gradient。

动效节奏按以下参数控制。单周期 14–20s 慢速正弦漫游（或交互唤醒时用 flow 推向新色温），位移幅度不超过容器的 12%。
用户启用减少动态效果时，流体色块完全静止在初始构图位置，不执行位移与缩放。
