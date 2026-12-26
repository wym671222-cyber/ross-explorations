# 进度环

直观反映配额占用或任务完成度，并在满格时给一次干净确认。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-data-04

项目说明　https://aiross.wang/projects/component-lab

类别　数据可视化

场景　工作台

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-data-04.html?effect=52

## 复现提示词

为【目标界面】实现「进度环」。直观反映配额占用或任务完成度，并在满格时给一次干净确认。

SVG <circle pathLength="100"> 配合 stroke-dasharray: 100 和 stroke-dashoffset: calc(100 - var(--pct, 65))，整体逆时针转 -90deg 从正上方 12 点钟方向起画。只在真实百分比变化时过渡弧长，绝不把明确百分比的进度环做成一直旋转的加载圈。

动效节奏按以下参数控制。弧线推进用 glide；达标满格时中心勾号或数字用 snap。
用户启用减少动态效果时，圆弧与百分比直接跳到新状态。
