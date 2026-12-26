# 数字滚动

让金额、票数或配额的增减看得出是往上涨还是往下落。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-data-01

项目说明　https://aiross.wang/projects/component-lab

类别　数据可视化

场景　工作台

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-data-01.html?effect=49

## 复现提示词

为【目标界面】实现「数字滚动」。让金额、票数或配额的增减看得出是往上涨还是往下落。

必须加 font-variant-numeric: tabular-nums 锁住等宽字身，防止数字变化时左右抖动。小幅加一减一用上下滚轮槽（上涨时旧值往上 -100%、新值从下 100% 升起；下跌反之）。几千几万的大跨度变化只对最后两三位或整体做 400ms 减速插值，绝不从 0 慢吞吞滚 2000ms。

动效节奏按以下参数控制。单槽翻滚用 snap（或 glide）；大幅跳数总长控制在 350–450ms。
用户启用减少动态效果时，直接更新为新数字，不做滚轮位移。
