# 图表首次绘制

把主趋势线或柱子按时间轴顺序亮出来，带视线读懂走向。

组件实验室整理与展示 · AI战略小咨询（王怡茗，Ross Wang）

本站条目　https://aiross.wang/apps/component-lab/#oil-ui-motion-data-02

项目说明　https://aiross.wang/projects/component-lab

类别　数据可视化

场景　工作台

可运行演示　https://aiross.wang/apps/component-lab/demos/oil-ui-motion-data-02.html?effect=50

## 复现提示词

为【目标界面】实现「图表首次绘制」。把主趋势线或柱子按时间轴顺序亮出来，带视线读懂走向。

折线图用 pathLength="100" 配 stroke-dasharray: 100、stroke-dashoffset: 100 → 0 从左到右一笔画出；柱状图设 transform-origin: bottom，从 scaleY(0.15) 加上 opacity: 0 长到 1（不从 scale(0) 全零挤压），总时长 500ms 以内。已经画过一次的图表在切换筛选时走「数据更新插值」，不重头清零再画。

动效节奏按以下参数控制。折线描边用 500ms --ease-out；柱状图生长用 glide。
用户启用减少动态效果时，图表直接静态渲染完成态。
