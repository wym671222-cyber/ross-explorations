# 液体灌满

物理感受：颜色不是瞬间填上的，而是像带波纹的温热液体从底部晃着往上涨满，灌满那一刻器壁轻轻弹一下，外围荡开一圈极淡的光晕，旁边数字顺势向上翻滚。适合场景：作品点赞心形、收藏容器、习惯打卡水杯、蓄力徽章。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-delight-03

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-delight-03.html?effect=69

## 复现提示词

为【目标界面】实现「液体灌满」。物理感受：颜色不是瞬间填上的，而是像带波纹的温热液体从底部晃着往上涨满，灌满那一刻器壁轻轻弹一下，外围荡开一圈极淡的光晕，旁边数字顺势向上翻滚。适合场景：作品点赞心形、收藏容器、习惯打卡水杯、蓄力徽章。

用 SVG <clipPath> 裁出心形内部，里面放一条宽于容器的波浪路径 .wave。未点亮时液面 .liquid 设 translateY(20px) 沉在底外；点亮时液面升到 translateY(-2px)，同时 .wave 横移 translateX(-22px) 让液面边晃边涨；300ms 时外框描边换成同色 #d0625a；420ms 灌满瞬间，整颗心做一次 1 → 1.22 → 0.95 → 1 轻弹，外圈 .halo 从 scale(0.5); opacity: 0.9 扩到 scale(1.5); opacity: 0。

动效节奏按以下参数控制。液面上升用 420ms cubic-bezier(.3, .7, .2, 1)，波浪横移用 420ms；灌满后器壁轻弹用 pop（或 440ms cubic-bezier(.3, .7, .3, 1)）；数字翻滚用 snap。
用户启用减少动态效果时，心形直接填满红色、数字直接切到 1,204，不播液面上升与光晕。
