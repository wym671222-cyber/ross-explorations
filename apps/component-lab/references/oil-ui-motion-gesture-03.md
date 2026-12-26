# 双指缩放图片

以双指中心（或双击触点）为原点放大看清细节，松手越界时带着弹性回落到合法倍率范围 [1, 2.5]。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-gesture-03

项目说明　https://aiross.wang/projects/component-lab

类别　移动交互

场景　App

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-gesture-03.html?effect=95

## 复现提示词

为【目标界面】实现「双指缩放图片」。以双指中心（或双击触点）为原点放大看清细节，松手越界时带着弹性回落到合法倍率范围 [1, 2.5]。

根据触点设 transform-origin（或把触点偏移折算进 translate），支持双击在 1x 与 1.85x 之间切换；捏合小于 1x（如缩到 0.88x）松手时，用 --spring-glide 弹回 1x。

动效节奏按以下参数控制。跟手捏合时直驱 scale 与 translate；松手越界回弹或双击切换倍率用 glide。
用户启用减少动态效果时，图片直接切换到目标倍率与偏移位置，不做缩放过渡。
