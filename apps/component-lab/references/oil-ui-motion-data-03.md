# 数据更新插值

切换周期（日/周/月）时，让每根柱子或节点从当前值直接过渡到新值，一眼看出涨跌。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-data-03

项目说明　https://aiross.wang/projects/component-lab

类别　数据可视化

场景　工作台

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-data-03.html?effect=51

## 复现提示词

为【目标界面】实现「数据更新插值」。切换周期（日/周/月）时，让每根柱子或节点从当前值直接过渡到新值，一眼看出涨跌。

不销毁重建图表 DOM。保留同一组柱子，只改每根柱子的 scaleY(var(--v))（transform-origin: bottom），让高的降下去、低的升上来。坐标轴刻度与顶部数值用 tabular-nums 同步切换。

动效节奏按以下参数控制。glide（或 280ms --ease-out）。
用户启用减少动态效果时，各列直接跳到新高度。
