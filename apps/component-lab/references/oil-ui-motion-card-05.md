# 滚动叠放

往下滚时，读完的卡片在顶部粘住并微缩退后，下一张卡片从下方滑上来盖住它。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-card-05

项目说明　https://aiross.wang/projects/component-lab

类别　网页动效

场景　交互

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-card-05.html?effect=58

## 复现提示词

为【目标界面】实现「滚动叠放」。往下滚时，读完的卡片在顶部粘住并微缩退后，下一张卡片从下方滑上来盖住它。

容器内每张卡 position: sticky; top: 8px。当第 k + 1 张卡向上滑并盖住第 k 张卡时，被盖住的旧卡缩到 0.94（再早一张缩到 0.89）、往上留出 10px 顶边、透明度降到 0.78，形成清楚的前后景深。无论是真滚动还是点击步进，往回滚时上层卡退下、底层卡原路恢复 scale: 1。

动效节奏按以下参数控制。随容器滚动直连，或按步推进时用 glide。
用户启用减少动态效果时，切换章节时卡片直接到位，不播滑上与后退缩放过渡。
